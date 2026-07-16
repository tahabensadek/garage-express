import { Resend } from 'resend'
import twilio from 'twilio'
import { NextResponse } from 'next/server'

// Leads de la division GPP (planchers industriels). Mêmes canaux que le site
// principal : courriel interne + SMS + confirmation client + CRM GoHighLevel.
export async function POST(req: Request) {
  let data: Record<string, string>
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const { name, company, email, phone, city, area, building, timeline, message } = data
  if (!name || !phone) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const row = (k: string, v?: string) =>
    v
      ? `<tr><td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:bold;width:40%;">${k}</td><td style="padding:10px 0;border-bottom:1px solid #eee;">${v}</td></tr>`
      : ''

  const jobs: Promise<unknown>[] = []

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY)

    // Alerte interne
    jobs.push(
      resend.emails.send({
        from: 'GPP <info@garagexpress.ca>',
        to: 'tahabensadek@gmail.com',
        subject: `🏗️ Lead GPP INDUSTRIEL — ${company || name}${city ? ` (${city})` : ''}${area ? ` — ${area}` : ''}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:#2447C5;padding:24px;">
              <h1 style="color:#F5F5F1;margin:0;font-size:22px;">Nouveau lead — GPP Grands Projets de Planchers</h1>
            </div>
            <div style="background:#f9f9f9;padding:24px;border:1px solid #e5e5e5;">
              <table style="width:100%;border-collapse:collapse;">
                ${row('Nom', name)}
                ${row('Entreprise', company)}
                ${row('Téléphone', `<a href="tel:${phone}" style="color:#2447C5;font-weight:bold;font-size:18px;">${phone}</a>`)}
                ${row('Courriel', email ? `<a href="mailto:${email}" style="color:#2447C5;">${email}</a>` : '')}
                ${row('Ville', city)}
                ${row('Superficie', area)}
                ${row('Type de bâtiment', building)}
                ${row('Échéancier', timeline)}
                ${row('Notes', message)}
              </table>
              <div style="margin-top:24px;text-align:center;">
                <a href="tel:${phone}" style="background:#16191E;color:#F5F5F1;padding:14px 32px;text-decoration:none;font-weight:bold;font-size:16px;">📞 Appeler ${name}</a>
              </div>
            </div>
          </div>
        `,
      })
    )

    // Confirmation au client
    if (email) {
      jobs.push(
        resend.emails.send({
          from: 'GPP <info@garagexpress.ca>',
          replyTo: 'tahabensadek@gmail.com',
          to: email,
          subject: 'Demande reçue — Un chargé de projet vous rappelle sous 24 h ouvrables',
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
              <div style="background:#16191E;padding:24px;text-align:center;">
                <h1 style="color:#F5F5F1;margin:0;font-size:20px;letter-spacing:2px;">GPP · GRANDS PROJETS DE PLANCHERS</h1>
              </div>
              <div style="background:#F5F5F1;padding:32px;border:1px solid #e5e5e5;">
                <h2 style="color:#16191E;margin:0 0 16px;">Bonjour ${name},</h2>
                <p style="color:#3E434C;line-height:1.6;">Votre demande a bien été reçue. Un chargé de projet GPP vous rappelle en moins de <strong>24 heures ouvrables</strong> au <strong>${phone}</strong> pour préciser les besoins du chantier${area ? ` (${area})` : ''}.</p>
                <p style="color:#3E434C;line-height:1.6;">La soumission chiffrée, les fiches techniques et les échantillons suivent en 48 h.</p>
                <div style="text-align:center;margin-top:24px;">
                  <a href="tel:4508001570" style="background:#2447C5;color:#fff;padding:14px 32px;text-decoration:none;font-weight:bold;font-size:16px;">📞 450 800-1570</a>
                </div>
                <p style="color:#8E9088;font-size:12px;margin-top:32px;text-align:center;">GPP, division industrielle de Garage Express — Québec</p>
              </div>
            </div>
          `,
        })
      )
    }
  }

  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM) {
    const sms = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    const body = `🏗️ Lead GPP INDUSTRIEL\n${name}${company ? ` (${company})` : ''}${city ? ` — ${city}` : ''}${area ? ` — ${area}` : ''}\n📞 ${phone}`
    if (process.env.TWILIO_TO) {
      jobs.push(sms.messages.create({ from: process.env.TWILIO_FROM, to: process.env.TWILIO_TO, body }))
    }
    jobs.push(sms.messages.create({ from: process.env.TWILIO_FROM, to: '+14388831231', body }))
  }

  // CRM GoHighLevel : contact taggé division industrielle
  if (process.env.GHL_API_KEY && process.env.GHL_LOCATION_ID) {
    jobs.push(
      fetch('https://services.leadconnectorhq.com/contacts/', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.GHL_API_KEY}`,
          'Content-Type': 'application/json',
          Version: '2021-07-28',
        },
        body: JSON.stringify({
          locationId: process.env.GHL_LOCATION_ID,
          firstName: name.split(' ')[0],
          lastName: name.split(' ').slice(1).join(' ') || '',
          companyName: company || undefined,
          email: email || undefined,
          phone: `+1${phone.replace(/\D/g, '')}`,
          city: city || undefined,
          source: 'garagexpress.ca/gpp',
          tags: ['gpp-lead', 'industriel', 'fr'],
        }),
      })
    )
  }

  // Filet de sécurité : si aucun canal n'est configuré, le lead reste au
  // moins visible dans les logs du serveur.
  if (jobs.length === 0) {
    console.error('GPP lead received but no notification channel configured:', JSON.stringify(data))
  }

  const results = await Promise.allSettled(jobs)
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`GPP notification ${i} failed:`, r.reason)
  })

  return NextResponse.json({ ok: true })
}
