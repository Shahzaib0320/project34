import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Portfolio Card Site',
  description: 'Card layout site in Next.js 15',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 text-gray-800">
        <header className="bg-white shadow-md p-4 flex justify-center gap-8 sticky top-0 z-50">
          <Link href="/" className="hover:text-blue-600 font-medium">Home</Link>
          <Link href="/about" className="hover:text-blue-600 font-medium">About</Link>
          <Link href="/contact" className="hover:text-blue-600 font-medium">Contact</Link>
        </header>
        <main className="p-6 flex justify-center items-center">{children}</main>
      </body>
    </html>
  )
}
