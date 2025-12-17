// app/layout.js
import './globals.css'

export const metadata = {
  title: 'The Ones – AI Career Coach | FYP Presentation',
  description: 'Interactive React presentation for FYP',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0a] font-sans antialiased text-white selection:bg-blue-500/30">
        {/* Removed the max-w-5xl to allow slides to be full-screen.
            Added overflow-hidden to ensure a clean presentation feel.
        */}
        <main className="min-h-screen w-full flex flex-col">
          {children}
        </main>
      </body>
    </html>
  )
}