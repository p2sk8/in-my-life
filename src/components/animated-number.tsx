import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  format?: (v: number) => string
  className?: string
}

export function AnimatedNumber({
  value,
  format = String,
  className,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isFirstRender = useRef(true)
  const motionValue = useMotionValue(value)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      motionValue.set(value)
      return
    }
    const controls = animate(motionValue, value, {
      duration: 0.6,
      ease: 'easeOut',
    })
    return controls.stop
  }, [motionValue, value])

  const rounded = useTransform(motionValue, (v) => format(Math.round(v)))

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  )
}
