import { Group, Pagination, Select, Text } from '@mantine/core'

interface AdminPaginationProps {
  page: number
  totalPages: number
  total: number
  range: { from: number; to: number }
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange?: (size: number) => void
  pageSizeOptions?: number[]
}

export function AdminPagination({
  page,
  totalPages,
  total,
  range,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [6, 9, 12, 24],
}: AdminPaginationProps) {
  if (total === 0) return null

  return (
    <div className="admin-pagination vercel-panel mt-6 flex flex-col gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <Text size="sm" className="text-muted">
        Showing{' '}
        <span className="font-medium text-ink">
          {range.from}–{range.to}
        </span>{' '}
        of <span className="font-medium text-ink">{total}</span> products
      </Text>

      <Group gap="md" justify="center" wrap="wrap">
        {onPageSizeChange && (
          <Group gap={8}>
            <Text size="xs" className="text-muted">
              Per page
            </Text>
            <Select
              size="xs"
              w={72}
              data={pageSizeOptions.map(String)}
              value={String(pageSize)}
              onChange={(v) => onPageSizeChange(Number(v) || pageSize)}
              allowDeselect={false}
              comboboxProps={{ withinPortal: true }}
            />
          </Group>
        )}
        <Pagination
          total={totalPages}
          value={page}
          onChange={onPageChange}
          size="sm"
          radius="md"
          color="dark"
          siblings={1}
          boundaries={1}
        />
      </Group>
    </div>
  )
}
