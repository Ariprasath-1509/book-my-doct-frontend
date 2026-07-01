import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Stethoscope } from 'lucide-react'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-(--color-border) bg-white shadow-lg md:grid-cols-2">
        <div className="hidden flex-col justify-center bg-(--color-primary) p-10 text-white md:flex">
          <Stethoscope className="mb-6 h-10 w-10" />
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="mt-3 text-(--color-primary-light)">{subtitle}</p>
        </div>
        <motion.div
          className="flex flex-col justify-center p-8 sm:p-10"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
