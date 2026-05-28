import { Link } from 'react-router-dom'
import { IconArrowLeft } from '@tabler/icons-react'

interface AdminBackButtonProps {
  to: string
  label?: string
}

export function AdminBackButton({
  to,
  label = 'Back',
}: AdminBackButtonProps) {
  return (
    <Link to={to} className="admin-back-button">
      <span className="admin-back-button__icon" aria-hidden>
        <IconArrowLeft size={16} stroke={1.75} />
      </span>
      {label}
    </Link>
  )
}
