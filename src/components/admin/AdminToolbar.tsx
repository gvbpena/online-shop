import { Link } from 'react-router-dom'
import { Button, Group, Menu, ActionIcon, TextInput } from '@mantine/core'
import {
  IconDotsVertical,
  IconDownload,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconUpload,
} from '@tabler/icons-react'

interface AdminToolbarProps {
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  isSaving?: boolean
  addTo?: string
  onSaveJson?: () => void
  onExport?: () => void
  onReset?: () => void
  addLabel?: string
}

export function AdminToolbar({
  search,
  onSearchChange,
  searchPlaceholder = 'Search…',
  isSaving,
  addTo,
  onSaveJson,
  onExport,
  onReset,
  addLabel = 'Add product',
}: AdminToolbarProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <TextInput
        placeholder={searchPlaceholder}
        leftSection={<IconSearch size={16} stroke={1.5} />}
        value={search}
        onChange={(e) => onSearchChange(e.currentTarget.value)}
        className="max-w-md flex-1"
        radius="md"
      />

      <Group gap="xs" wrap="wrap">
        {addTo && (
          <Button
            component={Link}
            to={addTo}
            leftSection={<IconPlus size={16} />}
            color="dark"
          >
            {addLabel}
          </Button>
        )}
        {onSaveJson && (
          <Button
            variant="outline"
            color="gray"
            className="border-border"
            leftSection={<IconUpload size={16} />}
            loading={isSaving}
            onClick={onSaveJson}
          >
            Save JSON
          </Button>
        )}
        {onExport && (
          <Button
            variant="subtle"
            color="gray"
            leftSection={<IconDownload size={16} />}
            onClick={onExport}
          >
            Export
          </Button>
        )}
        {onReset && (
          <Menu shadow="md" width={200} position="bottom-end">
            <Menu.Target>
              <ActionIcon variant="outline" color="gray" size="lg" className="border-border">
                <IconDotsVertical size={16} />
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item leftSection={<IconRefresh size={14} />} onClick={onReset}>
                Reset to seed
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        )}
      </Group>
    </div>
  )
}
