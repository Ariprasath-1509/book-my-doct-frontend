import { Outlet, Link } from 'react-router-dom'
import { Stethoscope } from 'lucide-react'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-(--color-background)">
      <header className="border-b border-(--color-border) bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-(--color-primary)">
            <Stethoscope className="h-6 w-6" />
            Book My Doctor
          </Link>
        </div>
      </header>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
