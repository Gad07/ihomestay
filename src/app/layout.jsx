import './globals.css';

export const metadata = {
  title: 'iHomestay Canada — Homestay, Co-Living & Leasing in Toronto, Montreal & Vancouver',
  description:
    'Authentic and cultural accommodation experiences for international students in Canada. Homestay, Co-Living, Leasing Program, Agencies & Schools, and Host Families.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
