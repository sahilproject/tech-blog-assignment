import "./globals.css";
export const metadata = {
  title: "Tech Blog",
  description: "Tech articles and insights",
  openGraph: {
    title: "Tech Blog",
    description: "Tech articles",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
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
