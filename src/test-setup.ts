import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach } from 'vitest'

// The default second is too short when the machine is busy, as in CI.
configure({ asyncUtilTimeout: 5000 })

afterEach(() => cleanup())
