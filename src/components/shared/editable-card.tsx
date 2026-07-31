import { motion, AnimatePresence } from 'framer-motion'

interface EditableCardProps {
  isEditing: boolean
  view: React.ReactNode
  edit: React.ReactNode
}

export function EditableCard({ isEditing, view, edit }: EditableCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.12 } }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <AnimatePresence mode="wait">
        {isEditing ? (
          <motion.div
            key="edit"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {edit}
          </motion.div>
        ) : (
          <motion.div
            key="view"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {view}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
