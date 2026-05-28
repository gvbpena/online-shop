import { Link } from 'react-router-dom'

type LogoSize = 'header' | 'footer'

type LogoProps = {
  size?: LogoSize
  className?: string
}

export function Logo({ size = 'header', className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`brand-logo group ${className}`.trim()}
      aria-label="Vault — Home"
    >
      <span className={`logo-mark logo-mark--${size}`} aria-hidden>
        V
      </span>
      <span className={`brand-logo__text brand-logo__text--${size}`}>
        <span className="brand-logo__name">Vault</span>
      </span>
    </Link>
  )
}
