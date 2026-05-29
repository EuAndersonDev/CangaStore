import { Link } from 'react-router-dom'
import { SITE_NAME } from '@/config/site'
import './BrandLogo.css'

interface BrandLogoProps {
  showText?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  linkToHome?: boolean
}

export function BrandLogo({
  showText = true,
  size = 'md',
  linkToHome = true,
}: BrandLogoProps) {
  const content = (
    <>
      <img
        src="/images/logo.png"
        alt={SITE_NAME}
        className={`brand-logo__img brand-logo__img--${size}`}
        onError={(e) => {
          const img = e.currentTarget
          if (!img.src.endsWith('logo.jpg')) {
            img.src = '/images/logo.jpg'
          }
        }}
      />
      {showText && <span className="brand-logo__text">{SITE_NAME}</span>}
    </>
  )

  if (linkToHome) {
    return (
      <Link to="/" className={`brand-logo brand-logo--${size}`}>
        {content}
      </Link>
    )
  }

  return <div className={`brand-logo brand-logo--${size}`}>{content}</div>
}
