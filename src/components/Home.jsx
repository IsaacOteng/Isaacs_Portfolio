import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useGo } from './go'
import { body, isMobileWidth, useBodyClass, useLerpScroll, useReveal } from './engine'
import { projects } from '../data/site'
import Story from './Story'
import HomeMore from './HomeMore'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
// sections that turn the story's page, in order (the stack itself is chapter 0)
const CHAPTER_MARKS = ['#hello', '#work', '#work .head-at', '#skills', '.more-words', '#contact']

/*
  The stage: every project name in a stack, each turned -45deg about its
  right edge. Scrolling eases the stage up a little (lerp 0.05) and a fixed
  perspective point bends the stack. Below it, the rest of the home page.

  Each row has its own perspective (origin kept on the shared vanishing
  point every frame), so a hovered row can never cut into its neighbours.
*/
const Home = () => {
    useBodyClass(['home-page', 'ultra-mode'])
    const go = useGo()
    const location = useLocation()
    const perspective = useRef(null)
    const container = useRef(null)
    const stage = useRef(null)
    const more = useRef(null)
    const [jumpTo] = useState(() => location.hash.slice(1))
    const [hovering, setHovering] = useState(-1)
    const [selected, setSelected] = useState(-1)
    const [shown, setShown] = useState(Boolean(jumpTo))
    const [chapter, setChapter] = useState(0)
    // phones skip the story: the names lead straight into the sections below
    const [phone] = useState(isMobileWidth)

    // Intro: stage drops in, rows swing in from -100deg one after another
    useEffect(() => {
        if (jumpTo) return
        body().add('intro')
        const a = setTimeout(() => setShown(true), 300)
        const b = setTimeout(() => body().remove('intro'), 2900)
        return () => { clearTimeout(a); clearTimeout(b); body().remove('intro') }
    }, [jumpTo])

    useLerpScroll({
        scroller: perspective,
        sizer: container,
        mover: stage,
        heightFrom: (el) => el.offsetHeight,
        extra: () => 0.075 * document.body.scrollWidth + 158,
        range: () => -0.075 * document.body.scrollWidth - 158,
    })
    useReveal(more, perspective)

    // Scroll to a section (or the top); desktop scrolls the stage, mobile the window
    const scrollToSection = useCallback((id, smooth = true) => {
        const behavior = smooth ? 'smooth' : 'auto'
        const sp = perspective.current
        const el = id === 'top' ? null : document.getElementById(id)
        if (id !== 'top' && !el) return
        if (isMobileWidth()) {
            const top = el ? el.getBoundingClientRect().top + window.scrollY - 70 : 0
            window.scrollTo({ top, behavior })
        } else {
            const top = el ? el.getBoundingClientRect().top - sp.getBoundingClientRect().top + sp.scrollTop - 130 : 0
            sp.scrollTo({ top, behavior })
        }
    }, [])

    useEffect(() => {
        const onGoto = (e) => scrollToSection(e.detail)
        window.addEventListener('home:goto', onGoto)
        let id
        if (jumpTo) id = setTimeout(() => scrollToSection(jumpTo, false), 60)
        return () => { window.removeEventListener('home:goto', onGoto); clearTimeout(id) }
    }, [jumpTo, scrollToSection])

    /*
      One frame loop for the stage:
      - keeps each row's perspective-origin on the shared vanishing point
        (desktop: viewport centre; mobile: travels 25% -> 85% down the stack)
      - once the sections below take over the screen, lifts the bar to the
        top (body.homeMore + navTop) so it does not sit on the content
    */
    useEffect(() => {
        const sp = perspective.current
        const cont = container.current
        const lis = [...sp.querySelectorAll('.projectsLi')]
        const mobile = isMobileWidth()
        const marks = CHAPTER_MARKS.map(q => sp.querySelector(q)).filter(Boolean)
        let raf, deep = null, page = 0
        const tick = () => {
            const vh = window.innerHeight
            const spr = sp.getBoundingClientRect()
            const ox = spr.left + spr.width / 2
            let oy
            if (mobile) {
                const cr = cont.getBoundingClientRect()
                oy = cr.top + cr.height * (0.25 + 0.6 * clamp01(-cr.top / Math.max(1, cr.height - vh)))
            } else {
                oy = spr.top + spr.height / 2
            }
            const rects = lis.map(li => li.getBoundingClientRect())
            lis.forEach((li, k) => { li.style.perspectiveOrigin = `${ox - rects[k].left}px ${oy - rects[k].top}px` })

            const m = more.current
            const isDeep = m ? m.getBoundingClientRect().top < vh * 0.5 : false
            if (isDeep !== deep) {
                deep = isDeep
                if (isDeep) body().add('homeMore', 'navTop')
                else {
                    body().remove('homeMore')
                    if (!body().contains('aboutShow')) body().remove('navTop')
                }
            }
            // story chapter: the last section whose top has passed 60% of the screen
            let next = 0
            marks.forEach((el, k) => { if (el.getBoundingClientRect().top < vh * 0.6) next = k + 1 })
            if (next !== page) { page = next; setChapter(next) }

            raf = requestAnimationFrame(tick)
        }
        tick()
        return () => {
            cancelAnimationFrame(raf)
            body().remove('homeMore', 'navTop')
        }
    }, [])

    /*
      The sections below run the full width, so the docked story (bottom right,
      280x236) only shows while that corner is empty: an observer whose root is
      shrunk to the panel's box watches every piece of content and card, and
      body.storyAside hides the panel while any of them is inside it.
    */
    useEffect(() => {
        const m = more.current
        if (!m || isMobileWidth()) return
        const CARDS = '.xp-row, .shot-frame, .group, .stats li, .edu'
        const hits = new Set()
        const sync = () => body().toggle('storyAside', hits.size > 0)
        const each = (node, fn) => {
            if (node.nodeType !== 1) return
            fn(node)
            node.querySelectorAll('*').forEach(fn)
        }
        let io
        // leaves, anything holding its own text (a heading with a <br>), and cards
        const counts = (el) => !el.children.length || el.matches(CARDS)
            || [...el.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())
        const watch = (el) => { if (counts(el)) io.observe(el) }
        const build = () => {
            io?.disconnect()
            hits.clear()
            const w = window.innerWidth, h = window.innerHeight, pad = 12
            io = new IntersectionObserver((entries) => {
                entries.forEach(en => (en.isIntersecting ? hits.add(en.target) : hits.delete(en.target)))
                sync()
            }, { rootMargin: `-${h - 272 - pad}px -${44 - pad}px -${36 - pad}px -${w - 324 - pad}px` })
            m.querySelectorAll('*').forEach(watch)
        }
        // content that mounts later (the rotating testimonial) is watched too,
        // and anything removed stops counting
        const mo = new MutationObserver((records) => {
            records.forEach(r => {
                r.removedNodes.forEach(nd => each(nd, el => { hits.delete(el); io.unobserve(el) }))
                r.addedNodes.forEach(nd => each(nd, watch))
            })
            sync()
        })
        build()
        mo.observe(m, { childList: true, subtree: true })
        window.addEventListener('resize', build)
        return () => {
            io?.disconnect()
            mo.disconnect()
            window.removeEventListener('resize', build)
            body().remove('storyAside')
        }
    }, [])

    const open = (i) => {
        if (selected !== -1) return
        setSelected(i)
        go(`/work/${projects[i].slug}`, 'home')
    }


    return (
        <>
            <div className='hud hud-frame' aria-hidden='true' />
            <p className='hud-copy' aria-hidden='true'>Ideas in.<br />Software out.<br />Accra — {new Date().getFullYear()}</p>
            {!phone && <Story chapter={chapter} project={hovering !== -1 && selected === -1 ? hovering : -1} />}
            <div className='stagePerspective parallaxPerspective' ref={perspective}>
                <div className='stageContainer' ref={container} style={{ opacity: shown ? 1 : 0 }}>
                    <main className='stage' ref={stage}>
                        <ul className={`projects ${hovering !== -1 ? 'isHovering' : ''}`}>
                            {projects.map((p, i) => (
                                <li
                                    key={p.slug}
                                    className={`projectsLi ${hovering === i ? 'isHovered' : ''} ${selected === i ? 'isSelected' : ''}`}
                                >
                                    <div className='projectContainer'>
                                        {/* only the name itself is live: the empty row around it does nothing */}
                                        <a
                                            className='druk'
                                            href={`/work/${p.slug}`}
                                            onMouseEnter={() => setHovering(i)}
                                            onMouseLeave={() => setHovering(-1)}
                                            onFocus={() => setHovering(i)}
                                            onBlur={() => setHovering(-1)}
                                            onClick={(e) => { e.preventDefault(); open(i) }}
                                        >
                                            {p.display.map((line, j) => (
                                                <React.Fragment key={line}>{j > 0 && <br />}{line}</React.Fragment>
                                            ))}
                                            {/* phones: a small arrow says the name opens something */}
                                            <span className='tap-hint' aria-hidden='true'>
                                                <svg viewBox='0 0 10 10'><path d='M2 8 8 2M3.5 2H8v4.5' fill='none' stroke='currentColor' strokeWidth='1.4' /></svg>
                                            </span>
                                        </a>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </main>
                </div>
                <HomeMore ref={more} onTop={() => scrollToSection('top')} />
            </div>
        </>
    )
}

export default Home
