import { createFileRoute } from '@tanstack/react-router'

import { ConverterView } from '../components/unit-converter/converter-view'

export const Route = createFileRoute('/unit-converter')({
  component: ConverterView,
})
