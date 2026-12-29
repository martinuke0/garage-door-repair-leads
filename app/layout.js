import './globals.css';

export const metadata = {
  title: 'Garage Door Repair Fort Lauderdale | Same-Day Service',
  description: 'Fast local garage door repair in Fort Lauderdale. Broken spring, dead opener, off-track door — we get you fixed today.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
