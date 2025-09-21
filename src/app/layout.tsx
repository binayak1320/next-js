export const metadata = {
  title: "My App",
  description: "A simple Next.js app with multiple pages",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
