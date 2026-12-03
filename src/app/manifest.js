export default function manifest() {
  return {
    name: 'Vanguard Roadways & Tempo Logistics',
    short_name: 'Vanguard Logistics',
    description: 'Direct Fleet Commercial Goods Transport & Tempo Hire in Mumbai & All-India',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0f16',
    theme_color: '#f95700',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
