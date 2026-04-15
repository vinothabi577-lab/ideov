"use client"

import { useCountUp } from '@/hooks/use-scroll-animation'

const stats = [
  { value: 150, suffix: '+', label: 'Brands Transformed' },
  { value: 500, suffix: '%', label: 'Average ROI Increase' },
  { value: 50, suffix: 'M+', label: 'Revenue Generated' },
]

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, count } = useCountUp(value)

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-6xl font-extrabold tracking-tight text-foreground md:text-7xl lg:text-8xl">
        {count}
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="mt-4 font-display text-sm tracking-widest text-muted-foreground uppercase">
        {label}
      </p>
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {stats.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
