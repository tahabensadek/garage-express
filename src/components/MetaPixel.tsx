'use client'
import Script from 'next/script'

/**
 * Pixel Meta (Facebook/Instagram).
 *
 * Sans pixel, les campagnes Meta ne peuvent ni optimiser vers les vraies
 * soumissions, ni bâtir de retargeting, ni de lookalike — c'est LA raison
 * pour laquelle des ads Facebook coûtent cher.
 *
 * Mets ton ID dans la variable d'environnement NEXT_PUBLIC_META_PIXEL_ID
 * (Vercel → Settings → Environment Variables). Sans ID, ce composant
 * n'injecte rien : aucun risque à déployer avant d'avoir le pixel.
 *
 * Les conversions existantes (gtag) sont automatiquement dupliquées vers
 * Meta en interceptant dataLayer.push — aucun bouton à modifier, et tout
 * nouveau CTA est couvert d'office.
 */
export default function MetaPixel() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID
  if (!pixelId) return null

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
        t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${pixelId}');
        fbq('track', 'PageView');

        // ── Miroir des conversions Google Ads vers Meta ──────────────────
        // gtag() empile ses arguments dans dataLayer ; on intercepte pour
        // rejouer chaque conversion en événement Meta standard.
        (function(){
          window.dataLayer = window.dataLayer || [];
          var nativePush = window.dataLayer.push.bind(window.dataLayer);
          var FORM = 'P5y4CPb31YIcEJv41epC';   // soumission du formulaire
          var CALL = 'AoXGCLDrhI0cEJv41epC';   // clic téléphone / mini-form
          window.dataLayer.push = function(){
            try {
              var a = arguments[0];
              if (a && a[0] === 'event' && a[1] === 'conversion' && a[2] && a[2].send_to) {
                var to = String(a[2].send_to);
                if (to.indexOf(FORM) !== -1) {
                  fbq('track', 'Lead', { value: 1.0, currency: 'CAD' });
                } else if (to.indexOf(CALL) !== -1) {
                  fbq('track', 'Contact', { value: 1.0, currency: 'CAD' });
                }
              }
            } catch (e) { /* le tracking ne doit jamais casser la page */ }
            return nativePush.apply(null, arguments);
          };
        })();
      `}</Script>
      <noscript>
        <img
          height="1" width="1" style={{ display: 'none' }} alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  )
}
