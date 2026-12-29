import React, { useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Go } from './Transitions'
import { uiProgress, useBodyClass, useLerpScroll, usePageTitle, useParallax, useReveal } from './engine'
import { projects } from '../data/site'

const Arrow = ({ dir }) => (
    <svg width='17' height='10' viewBox='0 0 17 10' aria-hidden='true'>
        {dir === 'left'
            ? <path d='M5 1 1 5l4 4M1 5h16' fill='none' stroke='currentColor' strokeWidth='1.2' />
            : <path d='m12 1 4 4-4 4M16 5H0' fill='none' stroke='currentColor' strokeWidth='1.2' />}
    </svg>
)

const Lines = ({ lines }) => lines.map((l, i) => <React.Fragment key={l}>{i > 0 && <br />}{l}</React.Fragment>)

const ImageModule = ({ m }) => (
    <section className='module-image reveal'>
        <img className='media' src={m.src} alt={m.alt} loading='lazy' />
        {(m.title || m.description) && (
            <div className='info'>
                {m.title && <h6 className='title'>{m.title}</h6>}
                {m.description && <p className='description'>{m.description}</p>}
            </div>
        )}
    </section>
)

const CopyModule = ({ m }) => (
    <section className='module-copy reveal'>
        <div className='summary'>
            <div className='col-1'>{m.col1.map(t => <p key={t}>{t}</p>)}</div>
            {m.col2?.length > 0 && <div className='col-2'>{m.col2.map(t => <p key={t}>{t}</p>)}</div>}
        </div>
    </section>
)

const pad = (v) => String(v).padStart(2, '0')

// Screens slider: click the image to advance, numbered thumbnails
// underneath, arrows beside the count, arrow keys when focused
const GalleryModule = ({ m }) => {
    const [i, setI] = useState(0)
    const n = m.images.length
    const to = (k) => setI((k + n) % n)
    const onKey = (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); to(i + 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); to(i - 1) }
    }
    return (
        <section className='module-gallery reveal'>
            <div className='gallery-main'>
                <div
                    className='media gallery'
                    role='group'
                    aria-roledescription='carousel'
                    aria-label={`Screens, ${i + 1} of ${n}`}
                    tabIndex={0}
                    onKeyDown={onKey}
                    onClick={() => to(i + 1)}
                >
                    {/* first image sizes the box, the rest stack on top of it */}
                    <img className='sizer' src={m.images[0].src} alt='' aria-hidden='true' loading='lazy' />
                    {m.images.map((img, k) => (
                        <img key={img.src} src={img.src} alt={img.alt} loading='lazy' className={k === i ? 'is-selected' : ''} />
                    ))}
                </div>
                <div className='gal-thumbs'>
                    {m.images.map((img, k) => (
                        <button
                            key={img.src}
                            type='button'
                            className={k === i ? 'is-on' : ''}
                            aria-label={`Show screen ${k + 1}`}
                            aria-current={k === i}
                            onClick={() => to(k)}
                        >
                            <img src={img.src} alt='' loading='lazy' />
                            <span>{pad(k + 1)}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div className='info'>
                <div className='pagination'>
                    <button className='round btn-gallery-left' type='button' aria-label='Previous screen' onClick={() => to(i - 1)}><Arrow dir='left' /></button>
                    <span className='count druk'><span className='current'>{pad(i + 1)}</span><span className='total'>/{pad(n)}</span></span>
                    <button className='round btn-gallery-right' type='button' aria-label='Next screen' onClick={() => to(i + 1)}><Arrow dir='right' /></button>
                </div>
                {m.title && <h6 className='title'>{m.title}</h6>}
                {m.description && (
                    <div className='description'>
                        <p>{m.description.map((d, k) => (
                            <React.Fragment key={d}>{k > 0 && <br />}<button type='button' className={`screen-link ${k === i ? 'is-on' : ''}`} onClick={() => to(k)}>— {d}</button></React.Fragment>
                        ))}</p>
                    </div>
                )}
            </div>
        </section>
    )
}

const QuoteModule = ({ m }) => (
    <section className='module-quote reveal' data-parallax='y' data-span='mm-bt' data-from='0' data-to='10'>
        <blockquote className='druk'>
            <span className='quote-left'>&ldquo;</span>
            {m.paragraphs.map(p => <p key={p}>{p}</p>)}
        </blockquote>
        <span className='attribution'>— {m.attribution}</span>
    </section>
)

const modules = { image: ImageModule, copy: CopyModule, gallery: GalleryModule, quote: QuoteModule }

const CaseStudy = () => {
    const { slug } = useParams()
    const index = projects.findIndex(p => p.slug === slug)
    if (index === -1) return <Navigate to='/' replace />
    return <CaseStudyPage key={slug} index={index} />
}

const CaseStudyPage = ({ index }) => {
    const p = projects[index]
    const next = projects[(index + 1) % projects.length]
    useBodyClass(['work-page', 'navTop'])
    usePageTitle(p.name)
    const scroller = useRef(null)
    const container = useRef(null)
    const content = useRef(null)

    useLerpScroll({
        scroller, sizer: container, mover: content,
        heightFrom: (el) => el.offsetHeight,
        range: () => -0.075 * document.body.scrollWidth,
        onProgress: (pct) => uiProgress(pct),
    })
    useReveal(content, scroller)
    useParallax(content, scroller)

    return (
        <section className='case-study basicScroll' ref={scroller}>
            <Go className='btn-page-back' to='/' aria-label='Back to work'>
                <span className='btn-box'><span className='icon-back' /></span>
            </Go>
            <div className='container' ref={container}>
                <div className='content' ref={content}>
                    {/* the title, then the first screen shown whole: scaled to fit, never cropped */}
                    <section className='hero'>
                        <div className='title-container'>
                            <h1 className='title druk'>{p.name}</h1>
                        </div>
                        <div className='hero-stage'>
                            {p.hero
                                ? <>
                                    {/* the same screen, blurred, fills the band so its sides aren't empty */}
                                    <img className='hero-bg' src={p.hero} alt='' aria-hidden='true' />
                                    <img className='hero-shot' src={p.hero} alt={`${p.name}, main screen`} />
                                </>
                                : <span className='hero-empty'>Screens to come</span>}
                        </div>
                    </section>

                    <section className='intro reveal'>
                        <div className='credits'>
                            <h5>{p.link ? <a href={p.link} target='_blank' rel='noopener noreferrer'>{p.linkLabel}</a> : p.linkLabel}</h5>
                            <h6>{p.client}</h6>
                            {p.credits.map(c => (
                                <React.Fragment key={c.title}>
                                    <span className='title'>{c.title}</span> <span>{c.value}</span>
                                </React.Fragment>
                            ))}
                        </div>
                        <div className='summary'>
                            <div className='col-1'>{p.lead.map(t => <p key={t}><strong>{t}</strong></p>)}</div>
                            <div className='col-2'>{p.body.map(t => <p key={t}>{t}</p>)}</div>
                        </div>
                    </section>

                    {p.modules.map((m, i) => {
                        const M = modules[m.type]
                        return M ? <M key={i} m={m} /> : null
                    })}

                    <section className='module-project reveal'>
                        <Go to={`/work/${next.slug}`}>
                            <span className='next-project druk'>next project</span>
                            <span className='project-name druk'><Lines lines={next.display} /></span>
                        </Go>
                    </section>
                </div>
            </div>
        </section>
    )
}

export default CaseStudy
