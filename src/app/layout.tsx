import "./globals.css"
import { ReactNode } from "react"
import Navbar from "../components/Navbar"

export const metadata = {
  title: "Global Warming Awareness",
  description: "Learn about global warming, its effects, solutions, and policies.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}
