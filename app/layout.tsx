import "./globals.css"

export const metadata = {
  title: "Anushka Nim | Portfolio",
  description: "SDE and AI Portfolio",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}