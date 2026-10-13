import type { RefObject } from 'react'
import { Plus } from 'lucide-react'

import { Modal } from '../modal'
import { DEFAULT_SOURCES, getSourceColor, getSourceIcon } from './types'

interface SourcePickerModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  value: string
  sources: string[]
  onSelect: (value: string) => void
  onCustom: () => void
}

export function SourcePickerModal({
  dialogRef,
  value,
  sources,
  onSelect,
  onCustom,
}: SourcePickerModalProps) {
  const defaultSourceList = DEFAULT_SOURCES as readonly string[]
  const customSources = sources.filter((s) => !defaultSourceList.includes(s))

  function OptionButton({
    name,
  }: {
    name: string
  }) {
    const Icon = getSourceIcon(name)
    const color = getSourceColor(name)
    const isSelected = value === name
    return (
      <button
        onClick={() => onSelect(name)}
        className={`btn btn-sm justify-start gap-2 border text-left font-normal shadow-none ${
          isSelected
            ? 'border-primary bg-primary/10 text-primary'
            : 'border-base-300 bg-base-100 text-base-content'
        }`}
      >
        <Icon className="size-4 shrink-0" style={{ color }} />
        <span className="truncate">{name}</span>
      </button>
    )
  }

  return (
    <Modal dialogRef={dialogRef} boxClassName="shadow-none">
      <h3 className="text-lg font-semibold">Select source</h3>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          onClick={() => onSelect('')}
          className={`btn btn-sm justify-start gap-2 border text-left font-normal shadow-none ${
            value === ''
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-base-300 bg-base-100 text-base-content'
          }`}
        >
          None
        </button>
        {DEFAULT_SOURCES.map((name) => (
          <OptionButton key={name} name={name} />
        ))}
        {customSources.map((name) => (
          <OptionButton key={name} name={name} />
        ))}
      </div>
      <div className="mt-3">
        <button
          onClick={onCustom}
          className="btn btn-sm w-full gap-2 border border-base-300 bg-base-100 text-primary font-normal shadow-none"
        >
          <Plus className="size-4" />
          Custom source
        </button>
      </div>
    </Modal>
  )
}
