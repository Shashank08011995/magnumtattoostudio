import { Link, useParams } from 'react-router-dom'
import { postBySlug, posts } from '../data/posts.js'
import { studio } from '../data/site.js'
import { Reveal, BookBand, Crumbs } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'
import NotFound from './NotFound.jsx'
import { fmtDate } from './Journal.jsx'

function Block({ b }) {
  if (b.h) return <h2 className="h3 article-h">{b.h}</h2>
  if (b.p) return <p>{b.p}</p>
  if (b.list)
    return (
      <ul className="check-list">
        {b.list.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    )
  if (b.table)
    return (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {b.table.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  return null
}

export default function Post() {
  const { slug } = useParams()
  const post = postBySlug[slug]
  if (!post) return <NotFound />
  const more = posts.filter((p) => p.slug !== slug).slice(0, 2)

  return (
    <>
      <Seo
        title={post.title}
        description={post.description}
        image={post.cover}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: `${studio.domain}${post.cover}`,
          author: { '@type': 'Organization', name: studio.name },
          publisher: { '@type': 'Organization', name: studio.name },
        }}
      />
      <article>
        <header className="article-hero">
          <div className="container article-narrow">
            <Crumbs />
            <p className="eyebrow">
              {fmtDate(post.date)} · {post.read} read
            </p>
            <h1 className="display-md">{post.title}</h1>
          </div>
        </header>
        <div className="container article-narrow">
          <img className="article-cover" src={post.cover} alt="" />
          <div className="article-body">
            {post.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </div>
        </div>
      </article>

      <section className="section-tight">
        <div className="container article-narrow">
          <p className="eyebrow">Keep reading</p>
          <div className="post-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 0 }}>
            {more.map((p) => (
              <Reveal key={p.slug}>
                <Link to={`/journal/${p.slug}`} className="post-card">
                  <div className="post-card-img">
                    <img src={p.cover} alt="" loading="lazy" />
                  </div>
                  <h3 className="h3">{p.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BookBand />
    </>
  )
}
