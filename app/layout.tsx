import "./globals.css"

export const metadata = {
  title: "Anushka Nim — Research, work and life",
  description: "Portfolio of Anushka Nim, IIT Kanpur undergraduate. Research, software and leadership.",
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