import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Button({ to, href, variant = 'primary', icon, children, ...rest }) {
  const cls = `btn btn--${variant}`
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {!icon && <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="btn__arrow" />}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  const external = href && /^https?:/.test(href)
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {inner}
    </a>
  )
}
