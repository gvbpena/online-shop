import { notifications, type NotificationData } from '@mantine/notifications'
import {
  IconAlertTriangle,
  IconCheck,
  IconInfoCircle,
  IconShoppingCart,
  IconTrash,
  IconX,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

function iconForNotification(
  color?: string,
  title?: ReactNode,
): ReactNode {
  const titleStr = typeof title === 'string' ? title.toLowerCase() : ''

  if (titleStr.includes('cart') || titleStr.includes('added')) {
    return <IconShoppingCart size={18} stroke={1.75} />
  }
  if (titleStr.includes('deleted') || titleStr.includes('removed')) {
    return <IconTrash size={18} stroke={1.75} />
  }

  switch (color) {
    case 'green':
    case 'teal':
      return <IconCheck size={18} stroke={1.75} />
    case 'red':
      return <IconX size={18} stroke={1.75} />
    case 'yellow':
    case 'orange':
      return <IconAlertTriangle size={18} stroke={1.75} />
    case 'blue':
    case 'cyan':
    default:
      return <IconInfoCircle size={18} stroke={1.75} />
  }
}

function iconColorClass(color?: string): string {
  switch (color) {
    case 'green':
    case 'teal':
      return 'app-notification-icon--success'
    case 'red':
      return 'app-notification-icon--error'
    case 'yellow':
    case 'orange':
      return 'app-notification-icon--warning'
    case 'blue':
    case 'cyan':
      return 'app-notification-icon--info'
    default:
      return 'app-notification-icon--neutral'
  }
}

export function appNotify(data: NotificationData) {
  const color = typeof data.color === 'string' ? data.color : undefined
  const tone = iconColorClass(color)

  notifications.show({
    autoClose: 4000,
    withBorder: false,
    ...data,
    icon: data.icon ?? iconForNotification(color, data.title),
    classNames: {
      root: `app-notification-item ${tone}`,
      icon: `app-notification-icon ${tone}`,
      title: 'app-notification-title',
      description: 'app-notification-description',
      closeButton: 'app-notification-close',
      ...data.classNames,
    },
  })
}
