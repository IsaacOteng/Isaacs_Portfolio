/*
  Motion engine, ported from the reference behaviour:
  - lerped scroll offsets written straight to the DOM in one rAF loop
  - "reveal" sections that get .reveal-show once they scroll into range
  - scroll-driven CSS properties (perspective origin, parallax translate)
*/
import { useEffect } from 'react'

export const body = () => document.body.classList
export const isMobileWidth = () => document.documentElement.clientWidth < 768
const lerp = (a, b, t) => (1 - t) * a + t * b
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const quadOut = (t) => t * (2 - t)

// Classes that belong to a page while it is mounted
export const useBodyClass = (classes) => {
    useEffect(() => {
        const list = classes.filter(Boolean)
        body().add(...list)
        return () => body().remove(...list)
    }, [classes.join(' ')]) // eslint-disable-line react-hooks/exhaustive-deps
}

// The tab title for a page; the default comes back when it closes
const DEFAULT_TITLE = 'Isaac Oteng | Software Engineer'
export const usePageTitle = (title) => {
    useEffect(() => {
        document.title = title ? `${title} | Isaac Oteng` : DEFAULT_TITLE
        return () => { document.title = DEFAULT_TITLE }
    }, [title])
}

/*
  Lerped stage/content offset. The scroll container scrolls natively; the
  moving element gets an extra translate of up to `range` px, eased at 0.05
  per frame. `onProgress` receives the raw 0-1 scroll progress.
*/
export const useLerpScroll = ({ scroller, sizer, mover, ...opts }) => {
    useEffect(() => {
        if (isMobileWidth()) return
        return startLerpScroll(scroller.current, sizer.current, mover.current, opts)
    }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

// Plain DOM loop behind useLerpScroll; returns its cleanup
function startLerpScroll(sc, sz, mv, { range, heightFrom, extra = () => 0, onProgress }) {
    if (!sc || !sz || !mv) return undefined
    let scrollHeight = 0, target = 0, pos = 0, raf
    const resize = () => {
        scrollHeight = heightFrom(mv) - extra()
        sz.style.height = `${scrollHeight}px`
    }
    const onScroll = () => {
        // clamped: on the home page more content follows the stage
        const pct = clamp01(sc.scrollTop / (scrollHeight - document.body.offsetHeight) || 0)
        onProgress?.(pct)
        target = pct * range()
    }
    const loop = () => {
        pos = Math.floor(lerp(pos, target, 0.05) * 1e4) / 1e4
        mv.style.transform = `translate3d(0, ${pos}px, 0)`
        raf = requestAnimationFrame(loop)
    }
    resize()
    // images change the content height as they load
    const ro = new ResizeObserver(resize)
    ro.observe(mv)
    window.addEventListener('resize', resize)
    sc.addEventListener('scroll', onScroll, { passive: true })
    loop()
    return () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        window.removeEventListener('resize', resize)
        sc.removeEventListener('scroll', onScroll)
    }
}

/*
  Adds .reveal-show to every .reveal inside `root` once the scroll position
  passes (its top - 85% of the viewport). Works for a scroll container on
  desktop and the window on mobile.
*/
export const useReveal = (root, scroller) => {
    useEffect(() => {
        const mobile = isMobileWidth()
        const sc = mobile ? window : scroller.current
        if (!root.current || !sc) return
        const items = [...root.current.querySelectorAll('.reveal')]
        const top = (el) => el.getBoundingClientRect().top + (mobile ? window.scrollY : sc.scrollTop) - (mobile ? 0 : sc.getBoundingClientRect().top)
        let ticking = false
        const update = () => {
            const y = mobile ? window.scrollY : sc.scrollTop
            const off = window.innerHeight * (mobile ? 1 : 0.85)
            items.forEach(el => { if (y > top(el) - off) el.classList.add('reveal-show') })
            ticking = false
        }
        const onScroll = () => { if (!ticking) { requestAnimationFrame(update); ticking = true } }
        update()
        sc.addEventListener('scroll', onScroll, { passive: true })
        return () => sc.removeEventListener('scroll', onScroll)
    }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

/*
  Scroll-driven parallax for [data-parallax] elements inside `root`.
  data-parallax="x|y", data-from / data-to in %, data-span="tb-bt" (element
  top hits viewport bottom -> element bottom hits viewport top) or "mm-bt"
  (element middle at viewport middle -> element bottom at viewport top).
  Writes translate via the --tx / --ty custom properties.
*/
export const useParallax = (root, scroller) => {
    useEffect(() => {
        const mobile = isMobileWidth()
        const sc = mobile ? window : scroller.current
        if (!root.current || !sc) return
        const items = [...root.current.querySelectorAll('[data-parallax]')]
        let raf
        const tick = () => {
            const vh = window.innerHeight
            items.forEach(el => {
                const r = el.getBoundingClientRect()
                const from = parseFloat(el.dataset.from), to = parseFloat(el.dataset.to)
                const span = el.dataset.span || 'tb-bt'
                const start = span === 'mm-bt' ? vh / 2 - r.height / 2 : vh
                const end = -r.height
                const t = quadOut(clamp01((start - r.top) / (start - end)))
                const v = `${from + (to - from) * t}%`
                el.style.setProperty(el.dataset.parallax === 'x' ? '--tx' : '--ty', v)
            })
            raf = requestAnimationFrame(tick)
        }
        tick()
        return () => cancelAnimationFrame(raf)
    }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

// Toggle .ui outline/bottom and body.navTop from a page's 0-1 scroll progress
export const uiProgress = (pct, { keepTop } = {}) => {
    const ui = document.querySelector('.ui')
    if (!ui) return
    if (pct > 0.07 && pct < 1) ui.classList.add('outline')
    else ui.classList.remove('outline')
    if (pct >= 1) {
        ui.classList.add('bottom')
        if (!keepTop) body().remove('navTop')
    } else if (ui.classList.contains('bottom')) {
        ui.classList.remove('bottom')
        body().add('navTop')
    }
}
