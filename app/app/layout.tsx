
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Відчуй кохання 💜",
  description: "Наш маленький світ на двох",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
