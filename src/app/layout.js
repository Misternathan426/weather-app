import './globals.css';

export const metadata = {
  title: 'Weather App',
  description: 'A simple weather app built with Next.js and Tailwind CSS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}