import { Archivo, Inter, Outfit, IBM_Plex_Mono } from 'next/font/google'

export const archivo = Archivo({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
})

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const fontClasses = `${archivo.variable} ${inter.variable}`

// GPP division — identité typographique indépendante
export const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-gpp',
  display: 'swap',
})

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-gpp-mono',
  display: 'swap',
})

export const gppFontClasses = `${outfit.variable} ${plexMono.variable}`
