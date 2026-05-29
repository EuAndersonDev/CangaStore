import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import './WhatsAppButton.css'

interface WhatsAppButtonProps {
  href: string
  label?: string
  variant?: 'solid' | 'outline'
  fullWidth?: boolean
  large?: boolean
  className?: string
}

export function WhatsAppButton({
  href,
  label = 'ENVIAR NO WHATSAPP',
  variant = 'solid',
  fullWidth = false,
  large = false,
  className = '',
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
      aria-label={label}
    >
      <WhatsAppIcon size={22} />
      {label}
    </a>
  )
}
