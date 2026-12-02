import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import { setLoginRedirect } from './router'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
beforeEach(() => { setLoginRedirect(null); localStorage.clear(); window.location.hash = '' })
afterEach(() => cleanup())
