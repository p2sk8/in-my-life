import { ListTodo } from 'lucide-react'
import { motion } from 'framer-motion'

export function TodoSkeleton() {
  return (
    <div className="space-y-2">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.08 }}
        >
          <div className="skeleton h-14 w-full rounded-lg animate-pulse" />
        </motion.div>
      ))}
    </div>
  )
}

export function TodoEmpty() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col items-center gap-2 py-12 text-center"
    >
      <ListTodo className="size-8 text-base-content/20" />
      <p className="text-sm text-base-content/50">
        No todos yet. Add your first task above.
      </p>
    </motion.div>
  )
}
