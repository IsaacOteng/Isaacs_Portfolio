import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Go } from './Transitions'
import { useGo } from './go'
import { body, isMobileWidth } from './engine'
import { site, socials, about, projects, stackOf } from '../data/site'
import { applyTheme, currentTheme, nextTheme } from './theme'

/*
  The fixed .ui bar (logo + info row), the about overlay and the curtain.
  Rendered once; pages only change body classes.
*/
// Small glyphs that say what a link does: opens a panel, changes page, jumps down, leaves the site
const Glyph = ({ type }) => {
    const paths = {
        plus: 'M5 0v10M0 5h10',
        right: 'M0 5h9M5.5 1.5 9 5 5.5 8.5',
        down: 'M5 0v9M1.5 5.5 5 9l3.5-3.5',
        out: 'M1 9 9 1M3 1h6v6',
        theme: 'M8.9 6.2A4.2 4.2 0 1 1 3.8 1.1a3.4 3.4 0 0 0 5.1 5.1z', // a moon
    }
    return (
        <svg className={`glyph glyph-${type}`} width='10' height='10' viewBox='0 0 10 10' aria-hidden='true'>
            <path d={paths[type]} fill='none' stroke='currentColor' strokeWidth='1.4' />
        </svg>
    )
}

const Shell = () => {
    const location = useLocation()
    const go = useGo()
    const aboutScroll = useRef(null)
    const uiRef = useRef(null)
    const [theme, setTheme] = useState(currentTheme)
    // the overlay holds either the about text or the project list
    const [panel, setPanel] = useState('about')

    // Three themes, cycled: light → dark → aurora. The choice is remembered.
    const upcoming = nextTheme(theme)
    const cycleTheme = () => {
        applyTheme(upcoming)
        setTheme(upcoming)
    }

    const closeAbout = () => {
        const ui = uiRef.current
        const onHome = body().contains('home-page')
        const atBottom = ui?.classList.contains('bottom')
        // on home the bar stays up while the sections below the stack are on screen
        if ((onHome && !body().contains('homeMore')) || (!onHome && !body().contains('journal-page') && atBottom)) body().remove('navTop')
        body().remove('aboutShow', 'panel-projects')
        if (isMobileWidth()) body().add('mobileNavOpen')
    }

    // Same tab again closes the overlay; the other tab swaps its contents
    const openPanel = (which) => {
        if (body().contains('aboutShow') && panel === which) return closeAbout()
        setPanel(which)
        body().toggle('panel-projects', which === 'projects')
        if (isMobileWidth()) body().remove('mobileNavOpen')
        if (aboutScroll.current) aboutScroll.current.scrollTop = 0
        body().add('navTop', 'aboutShow')
    }

    const openProject = (e, p) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        const path = `/work/${p.slug}`
        if (location.pathname === path) closeAbout()
        else go(path)
    }

    // Skills lives on the home page: scroll there, or travel home first
    const openSkills = () => {
        body().remove('mobileNavOpen')
        if (location.pathname === '/') window.dispatchEvent(new CustomEvent('home:goto', { detail: 'skills' }))
        else go('/#skills')
    }

    // Contact lives on the home page: scroll there, or travel home first
    const toContact = () => {
        if (location.pathname === '/') window.dispatchEvent(new CustomEvent('home:goto', { detail: 'contact' }))
        else go('/#contact')
    }

    // Logo: back to the top when already home, otherwise travel home
    const toHome = (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        if (location.pathname === '/') {
            body().remove('mobileNavOpen')
            window.dispatchEvent(new CustomEvent('home:goto', { detail: 'top' }))
        } else go('/')
    }

    // Mobile: give the fixed bar a backing once the page scrolls under it
    useEffect(() => {
        if (!isMobileWidth()) return
        const onScroll = () => uiRef.current?.classList.toggle('solid', window.scrollY > 10)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [location.pathname])

    useEffect(() => {
        if (isMobileWidth()) body().add('isMobile')
        const onKey = (e) => { if (e.key === 'Escape' && body().contains('aboutShow')) closeAbout() }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [])

    // The UI reports hover (shows the copyright line on desktop)
    const onEnter = () => {
        if (isMobileWidth()) return
        if (!uiRef.current?.classList.contains('outline')) body().add('uiHover')
    }
    const onLeave = () => body().remove('uiHover')

    return (
        <>
            <header className='ui' ref={uiRef} onMouseEnter={onEnter} onMouseLeave={onLeave}>
                <a className='logo druk' href='/' aria-label={`${site.who[0]}, home`} onClick={toHome}>
                    {site.logo.map(line => (
                        <span key={line} className='slideUp'><span>{line}</span> </span>
                    ))}
                </a>

                <a className='mobile-cv' href={site.resume} download={site.resumeName}>CV <Glyph type='down' /></a>
                <button className='mobile-theme' type='button' aria-label={`Switch to ${upcoming} theme`} onClick={cycleTheme}>
                    <Glyph type='theme' />
                </button>

                <button
                    className='mobile-nav'
                    type='button'
                    aria-label='Menu'
                    onClick={(e) => { e.preventDefault(); body().toggle('mobileNavOpen'); body().remove('uiHover') }}
                >
                    <span className='mobile-nav-box'><span className='mobile-nav-inner' /></span>
                </button>

                <div className='info'>
                    <div className='left'>
                        <div className='contact'>
                            <ul>
                                <li>{site.who[0]}</li>
                                <li>{site.who[1]}</li>
                            </ul>
                            <ul>
                                <li>{site.location}</li>
                                <li className='email'><a className='cue' href={`mailto:${site.email}`}><strong>{site.email}</strong> <Glyph type='out' /></a></li>
                            </ul>
                        </div>
                        <nav className='links'>
                            <ul>
                                <li className='about-li'>
                                    <button className='link cue' type='button' aria-label='Open about' onClick={() => openPanel('about')}>
                                        <span>01</span> <strong>about</strong> <Glyph type='plus' />
                                    </button>
                                </li>
                                <li className='projects-li'>
                                    <button className='link cue' type='button' aria-label='Open the project list' onClick={() => openPanel('projects')}>
                                        <span>02</span> <strong>projects</strong> <Glyph type='plus' />
                                    </button>
                                </li>
                                <li className='journal-li'>
                                    <Go className='cue' to='/journal'><span>03</span> <strong>journal</strong> <Glyph type='right' /></Go>
                                </li>
                                <li className='skills-li'>
                                    <button className='link cue' type='button' aria-label='Go to skills' onClick={openSkills}>
                                        <span>04</span> <strong>skills</strong> <Glyph type='down' />
                                    </button>
                                </li>
                                <li className='cv-li'>
                                    <a className='cue' href={site.resume} download={site.resumeName}><span>05</span> <strong>download cv</strong> <Glyph type='down' /></a>
                                </li>
                                <li className='theme-li'>
                                    <button className='link cue' type='button' aria-label={`Switch to ${upcoming} theme`} onClick={cycleTheme}>
                                        <span><Glyph type='theme' /></span> <strong>{upcoming} mode</strong>
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    <div className='right'>
                        <nav className='social'>
                            <ul>
                                {socials.map((s, i) => (
                                    <li key={s.label}>
                                        <a className='cue' href={s.url} target='_blank' rel='noopener noreferrer'>
                                            <span>0{i + 6}</span> <strong>{s.label}</strong> <Glyph type='out' />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                    <div className='copyright'>Copyright © {site.year} {site.who[0]}. All rights reserved.</div>
                </div>
            </header>

            {/* desktop: once the stack is behind you, the bar becomes one compact row at the top */}
            <nav className='topbar' aria-label='Sections'>
                <a className='tb-logo druk' href='/' onClick={toHome}>{site.logo.join(' ')}</a>
                <ul className='tb-links'>
                    <li className='tb-about'><button type='button' onClick={() => openPanel('about')}><span>01</span>about<Glyph type='plus' /></button></li>
                    <li className='tb-projects'><button type='button' onClick={() => openPanel('projects')}><span>02</span>projects<Glyph type='plus' /></button></li>
                    <li className='tb-journal'><Go to='/journal'><span>03</span>journal<Glyph type='right' /></Go></li>
                    <li><button type='button' onClick={openSkills}><span>04</span>skills<Glyph type='down' /></button></li>
                </ul>
                <div className='tb-end'>
                    <a className='tb-cv' href={site.resume} download={site.resumeName}>CV <Glyph type='down' /></a>
                    <button className='tb-theme' type='button' aria-label={`Switch to ${upcoming} theme`} title={`${upcoming[0].toUpperCase()}${upcoming.slice(1)} mode`} onClick={cycleTheme}>
                        <Glyph type='theme' />
                    </button>
                    <button className='tb-cta' type='button' onClick={toContact}>Start a project <Glyph type='right' /></button>
                </div>
            </nav>

            <div className='curtain' />

            <section className='about' aria-label={panel === 'projects' ? 'Projects' : 'About'}>
                <button className='btn-back' type='button' aria-label={`Close ${panel}`} onClick={closeAbout}>
                    <span className='btn-box'><span className='icon-close' /></span>
                </button>
                {panel === 'projects' ? (
                <div className='container pp' ref={aboutScroll}>
                    <div className='pp-head'>
                        <h2 className='heading'>Projects</h2>
                        <p>{projects.length} projects. Each one covers the brief, how it was built and what it does.</p>
                    </div>
                    <ol className='pp-list'>
                        {projects.map((p, i) => {
                            const num = String(i + 1).padStart(2, '0')
                            return (
                                <li key={p.slug}>
                                    <a className='pp-card' href={`/work/${p.slug}`} onClick={(e) => openProject(e, p)}>
                                        <span className='pp-thumb'><img src={p.card} alt='' loading='lazy' decoding='async' /></span>
                                        <span className='pp-body'>
                                            <span className='pp-top'>
                                                <span>{num} / {String(projects.length).padStart(2, '0')}</span>
                                                <span>{p.year}</span>
                                            </span>
                                            <strong className='pp-name druk'>{p.name}</strong>
                                            <span className='pp-role'>{p.client}</span>
                                            <span className='pp-lead'>{p.lead[0]}</span>
                                            <span className='pp-stack'>{stackOf(p).map(t => <span key={t}>{t}</span>)}</span>
                                            <span className='pp-go'>open project <Glyph type='right' /></span>
                                        </span>
                                    </a>
                                </li>
                            )
                        })}
                    </ol>
                </div>
                ) : (
                <div className='container' ref={aboutScroll}>
                    <div className='left'>
                        <h2 className='heading'>{about.heading}</h2>
                        {about.paragraphs.map(p => <p key={p}>{p}</p>)}
                    </div>
                    <div className='right'>
                        <div className='col-1'>
                            <div className='info'>
                                <h5 className='heading'>Availability</h5>
                                <h6 className='title'>{about.availability.title}</h6>
                                <p>{about.availability.body}</p>
                                <h5 className='heading'>Services</h5>
                                <h6 className='title'>{about.services.title}</h6>
                                <ul>{about.services.items.map(i => <li key={i}>{i}</li>)}</ul>
                            </div>
                        </div>
                        <div className='col-2'>
                            <h5 className='heading'>{about.columnTwo.heading}</h5>
                            {about.columnTwo.groups.map(g => (
                                <div key={g.title} className='info'>
                                    <h6 className='title'>{g.title}</h6>
                                    <ul><li>{g.lines.map((l, i) => <React.Fragment key={l}>{i > 0 && <br />}{l}</React.Fragment>)}</li></ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                )}
            </section>
        </>
    )
}

export default Shell
