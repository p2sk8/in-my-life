import { useRef, useState } from 'react'
import { Plus, Check, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { useClickOutside } from '#/hooks/use-click-outside'
import { useCategoryPickerMode } from './category-picker-provider'
import { DEFAULT_SOURCES, getSourceColor, getSourceIcon } from './types'
import { SourcePickerModal } from './source-picker-modal'

interface SourceFieldProps {
  value: string
  onChange: (value: string) => void
  sources: string[]
}

export function SourceField({ value, onChange, sources }: SourceFieldProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [customMode, setCustomMode] = useState(false)
  const [draft, setDraft] = useState('')
  const dropdownRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
  const modalRef = useRef<HTMLDialogElement>(null)
  const { mode } = useCategoryPickerMode()

  const defaultSourceList = DEFAULT_SOURCES as readonly string[]
  const customSources = sources.filter((s) => !defaultSourceList.includes(s))

  function startCustom() {
    setDraft(value)
    setCustomMode(true)
    setIsOpen(false)
    modalRef.current?.close()
  }

  function commitCustom() {
    const trimmed = draft.trim()
    if (trimmed) {
      onChange(trimmed)
      setDraft('')
    }
    setCustomMode(false)
  }

  const trigger = (
    <button
      type="button"
      onClick={() => {
        if (mode === 'modal') {
          modalRef.current?.showModal()
        } else {
          setIsOpen(!isOpen)
        }
      }}
      className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
    >
      <span className="flex items-center gap-1.5">
        {value ? (
          <>
            {(() => {
              const Icon = getSourceIcon(value)
              const color = getSourceColor(value)
              return <Icon className="size-3.5" style={{ color }} />
            })()}
            <span className="max-w-20 truncate">{value}</span>
          </>
        ) : (
          <span className="text-base-content/40">Source</span>
        )}
      </span>
      <ChevronDown className="size-4" />
    </button>
  )

  if (customMode) {
    return (
      <div className="relative">
        <div className="flex items-center gap-1">
          <input
            type="text"
            autoFocus
            placeholder="Custom source"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitCustom()
            }}
            onBlur={commitCustom}
            className="input input-bordered input-sm w-36 rounded-xl"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={commitCustom}
            className="btn btn-sm btn-ghost btn-square text-success"
            aria-label="Save source"
          >
            <Check className="size-4" />
          </button>
        </div>
      </div>
    )
  }

  if (mode === 'modal') {
    return (
      <div className="relative">
        {trigger}
        <SourcePickerModal
          dialogRef={modalRef}
          value={value}
          sources={sources}
          onSelect={(v) => {
            onChange(v)
            modalRef.current?.close()
          }}
          onCustom={startCustom}
        />
      </div>
    )
  }

  return (
    <div ref={dropdownRef} className="relative">
      {trigger}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 z-10 mt-1 w-48 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-64 overflow-y-auto origin-top-right"
          >
            <button
              type="button"
              onClick={() => {
                onChange('')
                setIsOpen(false)
              }}
              className={`btn btn-ghost btn-xs justify-start text-left ${!value ? 'bg-primary/10 text-primary' : ''}`}
            >
              <span className="text-base-content/40">None</span>
            </button>
            {DEFAULT_SOURCES.map((name) => {
              const DefIcon = getSourceIcon(name)
              const defColor = getSourceColor(name)
              return (
                <button
                  type="button"
                  key={name}
                  onClick={() => {
                    onChange(name)
                    setIsOpen(false)
                  }}
                  className={`btn btn-ghost btn-xs justify-start text-left gap-2 ${
                    value === name ? 'bg-primary/10 text-primary' : ''
                  }`}
                >
                  <DefIcon className="size-3.5 shrink-0" style={{ color: defColor }} />
                  <span>{name}</span>
                </button>
              )
            })}
            {customSources.length > 0 && (
              <>
                <div className="border-t border-base-300 my-1" />
                {customSources.map((name) => {
                  const CustomIcon = getSourceIcon(name)
                  const customColor = getSourceColor(name)
                  return (
                    <button
                      type="button"
                      key={name}
                      onClick={() => {
                        onChange(name)
                        setIsOpen(false)
                      }}
                      className={`btn btn-ghost btn-xs justify-start text-left gap-2 ${
                        value === name ? 'bg-primary/10 text-primary' : ''
                      }`}
                    >
                      <CustomIcon className="size-3.5 shrink-0" style={{ color: customColor }} />
                      <span className="truncate">{name}</span>
                    </button>
                  )
                })}
              </>
            )}
            <div className="border-t border-base-300 my-1" />
            <button
              type="button"
              onClick={startCustom}
              className="btn btn-ghost btn-xs justify-start text-left gap-2 text-primary"
            >
              <Plus className="size-3.5" />
              Custom&hellip;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
