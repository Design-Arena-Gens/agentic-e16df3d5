export const metadata = {
  title: 'Aperture AI Marketing ? Amplify B2B Growth',
  description: 'Premium AI marketing automation for B2B teams. Minimal, cinematic, effective.',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
