import React, { useRef } from 'react'
import { uiProgress, useBodyClass, useLerpScroll, usePageTitle, useParallax, useReveal } from './engine'
import { posts } from '../data/site'

/*
  One full-height post per screen: date, title and "read more" centred on
  the copy side, the image sliding horizontally behind it as you scroll.
  Posts live on Substack, so "read more" opens the article there.
*/
const Journal = () => {
    useBodyClass(['journal-page', 'navTop'])
    usePageTitle('Journal')
    const scroller = useRef(null)
    const container = useRef(null)
    const content = useRef(null)

    useLerpScroll({
        scroller, sizer: container, mover: content,
        heightFrom: (el) => el.offsetHeight,
        range: () => -0.075 * document.body.scrollWidth,
        onProgress: (pct) => uiProgress(pct, { keepTop: true }),
    })
    useReveal(content, scroller)
    useParallax(content, scroller)

    return (
        <section className='journal basicScroll' ref={scroller}>
            <div className='container' ref={container}>
                <div className='content' ref={content}>
                    {posts.map(post => {
                        const live = Boolean(post.link)
                        const Cta = live ? 'a' : 'div'
                        const ctaProps = live ? { href: post.link, target: '_blank', rel: 'noopener noreferrer' } : {}
                        return (
                            <article key={post.id} className='post reveal'>
                                <div className='info'>
                                    <Cta className='cta' {...ctaProps}>
                                        <h5 className='date druk'>{post.date}</h5>
                                        <h2 className='title druk'>
                                            {post.title.map((l, i) => <React.Fragment key={l}>{i > 0 && <br />}{l}</React.Fragment>)}
                                        </h2>
                                        <span className='read-more'>{live ? 'read more' : 'coming soon'}</span>
                                    </Cta>
                                </div>
                                <div className='images'>
                                    <div className='center image-container' data-parallax='x' data-from={parseFloat(post.from)} data-to={parseFloat(post.to)}>
                                        <img src={post.image} alt={post.fullTitle} />
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Journal
