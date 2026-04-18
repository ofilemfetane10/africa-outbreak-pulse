import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Outbreak Pulse Monitor | AU Health Intelligence',
  description: 'Real-time disease surveillance and IHR compliance monitoring across African Union member states. Africa CDC IDSR + WHO AFRO.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
