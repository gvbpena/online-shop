import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { TextInput } from '@mantine/core'
import { IconSearch } from '@tabler/icons-react'

interface SearchBarProps {
  className?: string
  onSearch?: () => void
}

export function SearchBar({ className = '', onSearch }: SearchBarProps) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [focused, setFocused] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/shop')
    }
    onSearch?.()
  }

  return (
    <form onSubmit={submit} className={className}>
      <TextInput
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        leftSection={<IconSearch size={14} stroke={1.5} className="text-muted" />}
        radius="md"
        size="md"
        aria-label="Search"
        classNames={{
          input: `h-11 rounded-md border bg-surface px-3 text-base transition-colors outline-none ${
            focused
              ? 'border-cyan-dark/40 ring-1 ring-blue/20'
              : 'border-border hover:border-border-hover'
          }`,
        }}
      />
    </form>
  )
}
