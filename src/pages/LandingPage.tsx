import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Stethoscope, UserRound, Search, CalendarCheck, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: Search,
    title: 'Find the right doctor',
    description: 'Search by specialty, city, or doctor name to find verified specialists near you.',
  },
  {
    icon: CalendarCheck,
    title: 'Book in seconds',
    description: 'Pick an available slot and confirm your appointment instantly.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified specialists',
    description: 'Every doctor profile is reviewed before appearing in search results.',
  },
]

export function LandingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="bg-gradient-to-b from-(--color-primary-light) to-(--color-background) px-6 py-20">
        <motion.div
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-(--color-primary) text-white shadow-lg">
            <Stethoscope className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-(--color-foreground) sm:text-5xl">
            Book My Doctor
          </h1>
          <p className="mt-4 max-w-xl text-lg text-(--color-muted)">
            The simplest way to find trusted doctors and book appointments online —
            for patients and doctors alike.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to="/patient/login">
              <Button size="lg" className="w-full sm:w-auto">
                <UserRound className="h-5 w-5" />
                I'm a Patient
              </Button>
            </Link>
            <Link to="/doctor/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Stethoscope className="h-5 w-5" />
                I'm a Doctor
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="flex flex-col items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-(--color-primary-light) text-(--color-primary)">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-(--color-foreground)">{feature.title}</h3>
                  <p className="text-sm text-(--color-muted)">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
