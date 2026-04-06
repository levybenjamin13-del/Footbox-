import "./globals.css";

export const metadata = {
  title: "Footbox",
  description: "La mémoire collective du football",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
