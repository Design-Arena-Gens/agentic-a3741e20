export const metadata = {
  title: 'Hello World',
  description: 'A simple hello world page',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
