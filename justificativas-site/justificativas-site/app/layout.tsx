import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  icons: { icon: [{ url: '/marca/simbolo.svg', type: 'image/svg+xml' }, { url: '/icons/192.png', type: 'image/png' }], apple: '/icons/180.png' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F5F55' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
