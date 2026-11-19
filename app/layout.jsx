import './globals.css';

export const metadata = {
  title: 'Tulasi Reddy Ramidi | Software Engineer',
  description: 'Tulasi Reddy Ramidi is a software engineer building practical web and AI applications.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
