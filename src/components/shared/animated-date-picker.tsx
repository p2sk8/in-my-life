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
          className={`absolute z-20 mt-1 ${align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'}`}
        >
          <DayPicker
            mode="single"
            selected={date}
            defaultMonth={date}
            onSelect={(d) => {
              if (d) onSelect(d)
              onClose()
            }}
            className="react-day-picker rounded-xl border border-base-300 bg-base-100 p-3 shadow-lg!"
            style={
              {
                '--rdp-accent-color': 'var(--color-primary)',
                // A little smaller on narrow phones, to stay on the screen.
                '--rdp-day-width': 'min(44px, 11vw)',
                '--rdp-day-height': 'min(44px, 11vw)',
                '--rdp-day_button-width': 'min(42px, 10.5vw)',
                '--rdp-day_button-height': 'min(42px, 10.5vw)',
                '--rdp-accent-background-color':
                  'color-mix(in oklab, var(--color-primary) 10%, transparent)',
              } as React.CSSProperties
            }
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
