import { href } from '../lib/site';

export const GET = ({ url }: { url: URL }) =>
  new Response(
    JSON.stringify({
      name: 'ת״ש חובה בח״א צריפין',
      short_name: 'ת״ש צריפין',
      lang: 'he',
      dir: 'rtl',
      id: href('/'),
      start_url: href('/'),
      scope: href('/'),
      display: 'standalone',
      description: 'זכויות, מדריכים ואנשי קשר בת״ש לחיילי חובה בחיל האוויר בצריפין',
      background_color: '#cde8fc',
      theme_color: '#cde8fc',
      // מאפשר לדפדפן באנדרואיד לדעת שהאתר כבר מותקן, ואז לא מציעים התקנה שוב
      related_applications: [{ platform: 'webapp', url: new URL(href('/manifest.webmanifest'), url).href }],
      icons: [
        { src: href('/icons/192.png'), sizes: '192x192', type: 'image/png' },
        { src: href('/icons/512.png'), sizes: '512x512', type: 'image/png' },
        { src: href('/icons/maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
