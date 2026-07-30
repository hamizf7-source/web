import "./globals.css";

export const metadata = {
  title: "Web — Ready to build",
  description: "A fresh Next.js project, ready for the next idea.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
