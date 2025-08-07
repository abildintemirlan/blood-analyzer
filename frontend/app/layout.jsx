export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="max-w-5xl mx-auto p-6">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Blood Test PDF Analyzer</h1>
            <nav className="space-x-3 text-sm">
              <a href="/" className="underline">Home</a>
              <a href="/dashboard" className="underline">Dashboard</a>
              <a href="/upload" className="underline">Upload</a>
              <a href="/settings" className="underline">Settings</a>
              <a href="/admin" className="underline">Admin</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
