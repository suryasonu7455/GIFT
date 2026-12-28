import { ArrowRight, BookOpen, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export function InstituteContent({ intro, sections = [], cards = [], children }) {
  return (
    <>
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          {intro && <p className="mx-auto max-w-4xl text-center text-base leading-8 text-slate-600">{intro}</p>}
          {cards.length > 0 && (
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map(card => (
                <article key={card.title} className="h-full border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="heading-serif text-xl font-bold text-academic-navy">{card.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{card.text}</p>
                  {card.to && <Link className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-academic-navy hover:text-academic-gold" to={card.to}>{card.action || 'Learn more'}<ArrowRight size={15}/></Link>}
                </article>
              ))}
            </div>
          )}
          {sections.map(section => (
            <section id={section.id} key={section.title} className="mx-auto mt-10 max-w-5xl rounded-sm border border-slate-200 bg-academic-slate/50 p-6 md:p-8">
              <h2 className="heading-serif text-2xl font-bold text-academic-navy">{section.title}</h2>
              {section.text && <p className="mt-3 leading-7 text-slate-600">{section.text}</p>}
              {section.paragraphs?.map((paragraph, index) => <p key={index} className="mt-3 leading-7 text-slate-600">{paragraph}</p>)}
              {section.items && (
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {section.items.map(item => (
                    <li key={typeof item === 'string' ? item : item.title} className="flex gap-3 bg-white p-4 text-sm leading-6 text-slate-700">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-academic-amber"/>
                      <span>{typeof item === 'string' ? item : <><strong className="text-academic-navy">{item.title}</strong>{item.text && ` — ${item.text}`}</>}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="mt-5 overflow-x-auto bg-white">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-academic-navy text-white">
                      <tr>{section.table.columns.map(column => <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>)}</tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rowIndex) => <tr key={rowIndex} className="border-b border-slate-200 last:border-0">
                        {row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 align-top leading-6 text-slate-600">{cell}</td>)}
                      </tr>)}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
          {children}
        </div>
      </section>
    </>
  )
}

export function ResourceCards({ title = 'Official resources', items, contactEmail = 'info@gift.edu.in' }) {
  return (
    <section className="mt-10">
      {title && <h2 className="heading-serif mb-5 text-2xl font-bold text-academic-navy">{title}</h2>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(item => (
          <article key={item.title} className="flex h-full flex-col border border-slate-200 bg-white p-5 shadow-sm">
            <BookOpen className="text-academic-amber" size={25}/>
            <h3 className="mt-3 font-bold text-academic-navy">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
            <a className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-academic-navy hover:text-academic-gold" href={item.href || `mailto:${contactEmail}?subject=${encodeURIComponent(`Request: ${item.title}`)}`} target={item.href?.startsWith('http') ? '_blank' : undefined} rel={item.href?.startsWith('http') ? 'noreferrer' : undefined}>
              {item.href ? 'View / Download' : 'Request current copy'} <Mail size={15}/>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
