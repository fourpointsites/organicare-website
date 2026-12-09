export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children && <p className="page-hero__lead">{children}</p>}
      </div>
    </section>
  )
}
