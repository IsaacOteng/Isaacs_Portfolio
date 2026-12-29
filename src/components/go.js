import { createContext, useContext } from 'react'

// go(path, kind): run a page transition, then change route
export const GoContext = createContext(() => {})
export const useGo = () => useContext(GoContext)
