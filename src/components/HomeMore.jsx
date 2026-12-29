import React, { useEffect, useState } from 'react'
import { Go } from './Transitions'
import { intro, workedOn, experience, education, skillGroups, skillLevels, testimonials, contactBlock, socials, site } from '../data/site'

/*
  Everything below the project stack on the home page:
  hello (photo + statement + numbers), worked on (screenshot cards),
  experience (timeline) and education, skills, kind words, and a closing contact block.
*/

const Arrow = ({ dir = 'right' }) => {
    const d = {
        right: 'M0 6h15M10 1l5 5-5 5',
        left: 'M16 6H1M6 1 1 6l5 5',
        down: 'M6 0v15M1 10l5 5 5-5',
        up: 'M6 16V1M1 6l5-5 5 5',
        out: 'M1 13 13 1M4 1h9v9',
    }[dir]
    const box = dir === 'down' || dir === 'up' ? '0 0 12 16' : dir === 'out' ? '0 0 14 14' : '0 0 16 12'
    return (
        <svg className={`arrow arrow-${dir}`} viewBox={box} aria-hidden='true'>
            <path d={d} fill='none' stroke='currentColor' strokeWidth='1.6' />
        </svg>
    )
}

const Eyebrow = ({ n, children }) => (
    <p className='eyebrow'><span>({n})</span> {children}</p>
)

const Meter = ({ level }) => (
    <span className='meter' role='img' aria-label={skillLevels[level]}>
        {[1, 2, 3].map(k => <i key={k} className={k <= level ? 'on' : ''} />)}
    </span>
)

const Hello = () => (
    <section className='more-hello reveal' id='hello'>
        <figure className='photo'>
            <img src={intro.photo} alt={`${site.who[0]} in a pinstripe suit`} loading='lazy' />
            <figcaption>{intro.photoCredit}</figcaption>
        </figure>
        <div className='words'>
            <Eyebrow n='01'>Hello</Eyebrow>
            <h2 className='statement'>{intro.statement}</h2>
            <div className='body'>{intro.body.map(p => <p key={p}>{p}</p>)}</div>
            <ul className='stats'>
                {intro.stats.map(s => (
                    <li key={s.label}><strong className='druk'>{s.value}</strong><span>{s.label}</span></li>
                ))}
            </ul>
            <div className='ctas'>
                <a className='pill solid' href={intro.resume} download={intro.resumeName}>Download CV <Arrow dir='down' /></a>
                <a className='pill' href='#contact' onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('home:goto', { detail: 'contact' })) }}>
                    Start a project <Arrow />
                </a>
            </div>
        </div>
    </section>
)

const Wall = () => (
    <section className='more-wall reveal' id='work'>
        <div className='head'>
            <Eyebrow n='02'>Selected work</Eyebrow>
            <h2 className='druk'>Worked on</h2>
            <p className='lede'>Products I have designed, built and shipped. Open one to see the project.</p>
        </div>
        <ul className='shots'>
            {workedOn.map((w, i) => (
                <li key={w.name}>
                    <Go className='shot' to={w.to}>
                        <span className='shot-frame'>
                            <span className='shot-bar' aria-hidden='true'>
                                <span>{String(i + 1).padStart(2, '0')}</span>
                                <span>{w.where}</span>
                                <span>{w.year}</span>
                            </span>
                            <span className='shot-img'><img src={w.image} alt={`${w.name} screen`} loading='lazy' decoding='async' /></span>
                        </span>
                        <span className='shot-meta'>
                            <strong className='druk'>{w.name}</strong>
                            <span className='shot-role'>{w.note}</span>
                            <span className='shot-stack'>{w.stack.map(t => <span key={t}>{t}</span>)}</span>
                        </span>
                    </Go>
                </li>
            ))}
        </ul>

        <div className='head head-at' id='experience'>
            <h2 className='druk'>Experience</h2>
            <p className='lede'>Where I have worked, newest first.</p>
        </div>
        <ol className='xp'>
            {experience.map(x => (
                <li key={x.company} className='xp-row'>
                    <p className='xp-when'>{x.from} — {x.to}</p>
                    <div className='xp-logos'>
                        {x.logos.length
                            ? x.logos.map(l => (
                                <span key={l.alt} className={`xp-logo ${l.dark ? 'has-dark' : ''}`}>
                                    <img className='logo-light' src={l.src} alt={`${l.alt} logo`} loading='lazy' />
                                    {l.dark && <img className='logo-dark' src={l.dark} alt={`${l.alt} logo`} loading='lazy' />}
                                </span>
                            ))
                            : <span className='xp-badge'>Independent</span>}
                    </div>
                    <div className='xp-main'>
                        <h3>{x.company}</h3>
                        <p className='xp-role'>{x.role}</p>
                        <p className='xp-text'>{x.text}</p>
                    </div>
                    <ul className='xp-work'>
                        {x.work.map(w => (
                            <li key={w.name}>
                                {w.to ? <Go to={w.to}>{w.name} <Arrow /></Go> : <span>{w.name}</span>}
                            </li>
                        ))}
                    </ul>
                </li>
            ))}
        </ol>

        <div className='edu'>
            <h3 className='edu-title'>Education</h3>
            <ul>
                {education.map(e => (
                    <li key={e.what}>
                        <span className='edu-when'>{e.when}</span>
                        <strong>{e.what}</strong>
                        <span className='edu-where'>{e.where}</span>
                    </li>
                ))}
            </ul>
        </div>
    </section>
)

const Skills = () => (
    <section className='more-skills reveal' id='skills'>
        <div className='head'>
            <Eyebrow n='03'>Skills</Eyebrow>
            <h2 className='druk'>Skills<br />&amp; stack</h2>
            <ul className='legend'>
                {[3, 2, 1].map(l => <li key={l}><Meter level={l} /> {skillLevels[l]}</li>)}
            </ul>
        </div>
        <div className='groups'>
            {skillGroups.map((g, gi) => (
                <div key={g.group} className='group' style={{ '--d': `${gi * 0.15}s` }}>
                    <h3><span>0{gi + 1}</span> {g.group}</h3>
                    <p className='note'>{g.note}</p>
                    <ul>
                        {g.items.map(([name, level]) => (
                            <li key={name}><span>{name}</span><Meter level={level} /></li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </section>
)

const Words = () => {
    const [i, setI] = useState(0)
    const [paused, setPaused] = useState(false)
    const n = testimonials.length
    useEffect(() => {
        if (paused) return
        const id = setTimeout(() => setI(v => (v + 1) % n), 7000)
        return () => clearTimeout(id)
    }, [i, paused, n])
    const t = testimonials[i]
    return (
        <section className='more-words reveal' onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <Eyebrow n='04'>Kind words</Eyebrow>
            <blockquote key={i} className='quote'>
                <p>&ldquo;{t.content}&rdquo;</p>
                <footer><strong>{t.name}</strong> — {t.role}, {t.company}</footer>
            </blockquote>
            <div className='controls'>
                <button type='button' className='round' aria-label='Previous testimonial' onClick={() => setI((i - 1 + n) % n)}><Arrow dir='left' /></button>
                <div className='dots'>
                    {testimonials.map((x, k) => (
                        <button key={x.name} type='button' aria-label={`Testimonial ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
                    ))}
                </div>
                <button type='button' className='round' aria-label='Next testimonial' onClick={() => setI((i + 1) % n)}><Arrow /></button>
            </div>
        </section>
    )
}

const Contact = ({ onTop }) => (
    <section className='more-contact reveal' id='contact'>
        <Eyebrow n='05'>Contact</Eyebrow>
        <h2 className='druk'>Got an idea?<br />Let&rsquo;s build it.</h2>
        <a className='big-mail' href={`mailto:${contactBlock.email}`}>{contactBlock.email} <Arrow dir='out' /></a>
        <div className='ctas'>
            <a className='pill solid' href={contactBlock.whatsapp} target='_blank' rel='noopener noreferrer'>WhatsApp <Arrow dir='out' /></a>
            <a className='pill' href={contactBlock.phoneHref}>{contactBlock.phone}</a>
            <a className='pill' href={intro.resume} download={intro.resumeName}>CV <Arrow dir='down' /></a>
        </div>
        <footer className='more-foot'>
            <ul>
                {socials.map(s => <li key={s.label}><a href={s.url} target='_blank' rel='noopener noreferrer'>{s.label} <Arrow dir='out' /></a></li>)}
            </ul>
            <span>© {site.year} {site.who[0]} · {site.location}</span>
            <button type='button' className='to-top' onClick={onTop}>Back to top <Arrow dir='up' /></button>
        </footer>
    </section>
)

const HomeMore = React.forwardRef(({ onTop }, ref) => (
    <div className='home-more' ref={ref}>
        <Hello />
        <Wall />
        <Skills />
        <Words />
        <Contact onTop={onTop} />
    </div>
))
HomeMore.displayName = 'HomeMore'

export default HomeMore
