import { Link } from 'react-router-dom'

export function Button({ as = 'link', to, href, variant = 'primary', block = false, className: extraClassName, children, ...rest }) {
  const className = `btn btn--${variant}${block ? ' btn--block' : ''}${extraClassName ? ` ${extraClassName}` : ''}`

  if (as === 'link' && to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}
