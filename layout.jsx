import "./globals.css";

export const metadata = {
  title: "Luminar Logistics & Consulting",
  description:
    "Empowering businesses through Logistics, Operations, Building Design, Real Estate, and General Consulting excellence.",
  icons: {
    icon: "/assets/images/luminar-logo.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/images/luminar-logo.jpg" />
      </head>
      <body className="antialiased bg-gradient-to-br from-blue-950 via-emerald-900 to-indigo-900 text-white">
        {children}
      </body>
    </html>
  );
}