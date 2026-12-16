import { useRef, useState } from 'react'
import type { PointerEvent, RefObject } from 'react'

/** Drag across a chart to zoom into a range of days. */
export function useDragZoom(
  chartRef: RefObject<HTMLDivElement | null>,
  daysInMonth: number,
  margin: { left: number; right: number },
) {
  const isDragging = useRef(false)
  const [zoomDomain, setZoomDomain] = useState<[number, number] | null>(null)
  const [refArea, setRefArea] = useState<{ x1: number; x2: number } | null>(
    null,
  )

  function getDayFromClientX(clientX: number): number | null {
    const svg = chartRef.current?.querySelector('svg')
    if (!svg) return null
    const rect = svg.getBoundingClientRect()
    const plotWidth = rect.width - margin.left - margin.right
    if (plotWidth <= 0) return null

    const currentMin = zoomDomain ? zoomDomain[0] : 1
    const currentMax = zoomDomain ? zoomDomain[1] : daysInMonth

    const xInPlot = clientX - rect.left - margin.left
    const fraction = Math.max(0, Math.min(1, xInPlot / plotWidth))
    return Math.round(currentMin + fraction * (currentMax - currentMin))
  }

  function handlePointerDown(e: PointerEvent): void {
    const day = getDayFromClientX(e.clientX)
    if (day == null) return
    isDragging.current = true
    setRefArea({ x1: day, x2: day })
  }

  function handlePointerMove(e: PointerEvent) {
    if (!isDragging.current) return
    const day = getDayFromClientX(e.clientX)
    if (day == null) return
    setRefArea((prev) => (prev ? { ...prev, x2: day } : null))
  }

  function handlePointerUp() {
    if (!isDragging.current) return
    isDragging.current = false
    setRefArea((prev) => {
      if (prev) {
        const x1 = Math.min(prev.x1, prev.x2)
        const x2 = Math.max(prev.x1, prev.x2)
        if (x1 !== x2) {
          setZoomDomain([x1, x2])
        }
      }
      return null
    })
  }

  return {
    zoomDomain,
    refArea,
    resetZoom: () => setZoomDomain(null),
    pointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerLeave: handlePointerUp,
    },
  }
}
