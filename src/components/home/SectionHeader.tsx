import { Link } from 'react-router-dom'
import { Title } from '@mantine/core'
import { IconArrowUpRight } from '@tabler/icons-react'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  linkTo: string
  linkLabel: string
}

export function SectionHeader({ eyebrow, title, linkTo, linkLabel }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-eyebrow mb-1">{eyebrow}</p>
        <Title order={2} className="font-display text-xl text-ink sm:text-2xl">
          {title}
        </Title>
      </div>
      <Link to={linkTo} className="vercel-pill shrink-0">
        {linkLabel}
        <IconArrowUpRight size={14} />
      </Link>
    </div>
  )
}
