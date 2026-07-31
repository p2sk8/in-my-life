import { DayPicker } from 'react-day-picker'
import { motion, AnimatePresence } from 'framer-motion'
import 'react-day-picker/style.css'

interface AnimatedDatePickerProps {
  date: Date
  isOpen: boolean
  onSelect: (date: Date) => void
  onClose: () => void
  align?: 'left' | 'right'
}

export function AnimatedDatePicker({
  date,
  isOpen,
  onSelect,
  onClose,
  align = 'left',
}: AnimatedDatePickerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -4 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className={`absolute z-20 mt-1 origin-top-${align} ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          <DayPicker
            mode="single"
            selected={date}
            onSelect={(d) => {
              if (d) onSelect(d)
              onClose()
            }}
            className="react-day-picker rounded-xl border border-base-300 bg-base-100 p-3 shadow-lg!"
            style={
              {
                '--rdp-accent-color': 'oklch(var(--p))',
                '--rdp-background-color': 'oklch(var(--pc) / 0.1)',
              } as React.CSSProperties
            }
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
