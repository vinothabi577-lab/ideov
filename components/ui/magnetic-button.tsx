"use client"

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost' | 'outline'
  href?: string
}

export function MagneticButton({
  children,
  className,
  onClick,
  variant = 'primary',
  href,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null)
  const [transform, setTransform] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const distX = (e.clientX - centerX) * 0.2
    const distY = (e.clientY - centerY) * 0.2
    setTransform({ x: distX, y: distY })
  }

  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 })
  }

  const baseStyles = cn(
    'relative inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium tracking-wider uppercase transition-all duration-300',
    variant === 'primary' && 'bg-gold text-white hover:bg-gold-dark shadow-lg hover:shadow-xl',
    variant === 'ghost' && 'bg-transparent text-foreground border border-border hover:border-gold hover:text-gold',
    variant === 'outline' && 'bg-transparent text-gold border-2 border-gold hover:bg-gold hover:text-white',
    className
  )

  const style = {
    transform: `translate(${transform.x}px, ${transform.y}px)`,
    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
  }

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={baseStyles}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={baseStyles}
      style={style}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  )
}
