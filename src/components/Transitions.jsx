/*
  Page transitions, following the reference sequence:
  - default: curtain fades in (body.loading), route changes, curtain lifts
  - home -> case study: rows swing away, the picked one flattens and
    shrinks (body.outro), the stage drifts up, then the route changes
*/
import React, { useCallback, useContext, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { body } from './engine'
import { GoContext } from './go'

const wait = (ms) => new Promise(r => setTimeout(r, ms))

export const TransitionProvider = ({ children }) => {
    const navigate = useNavigate()
    const location = useLocation()
    const busy = useRef(false)

    const go = useCallback(async (path, kind = 'fade') => {
        if (busy.current || path === location.pathname) return
        busy.current = true
        body().remove('uiHover', 'mobileNavOpen', 'aboutShow', 'panel-projects')
        // leaving an inner page: the bar stays at the top through the fade
        if (!body().contains('home-page')) body().add('navTop')

        if (kind === 'home') {
            body().add('outro')
            await wait(1650)
        }
        body().add('loading')
        await wait(kind === 'home' ? 500 : 1000)
        navigate(path)
        busy.current = false
    }, [navigate, location.pathname])

    // New route mounted behind the curtain: reset scroll, then lift it
    useEffect(() => {
        window.scrollTo(0, 0)
        const id = setTimeout(() => body().remove('loading', 'outro', 'first-load'), 120)
        return () => clearTimeout(id)
    }, [location.pathname])

    return <GoContext.Provider value={go}>{children}</GoContext.Provider>
}

// <a> that runs the transition instead of a hard navigation
export const Go = ({ to, kind, children, ...rest }) => {
    const go = useContext(GoContext)
    return (
        <a
            href={to}
            onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                e.preventDefault()
                go(to, kind)
            }}
            {...rest}
        >
            {children}
        </a>
    )
}
