import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import './WhatsAppButton.css'

interface WhatsAppButtonProps {
  href: string
  label?: string
  variant?: 'solid' | 'outline'
  fullWidth?: boolean
  large?: boolean
  className?: string
  /** Texto para leitor de tela, quando o rótulo visível não basta. */
  ariaLabel?: string
}

export function WhatsAppButton({
  href,
  label = 'COMPRAR NO WHATSAPP',
  variant = 'solid',
  fullWidth = false,
  large = false,
  className = '',
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        'btn-whatsapp',
        variant === 'outline' && 'btn-whatsapp--outline',
        fullWidth && 'btn-whatsapp--full',
        large && 'btn-whatsapp--lg',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={ariaLabel ?? label}
    >
      <WhatsAppIcon size={22} />
      {label}
    </a>
  )
}
