import { Notifications } from '@mantine/notifications'

type LayoutVariant = 'store' | 'admin'

interface AppNotificationsProps {
  layout: LayoutVariant
}

export function AppNotifications({ layout }: AppNotificationsProps) {
  return (
    <Notifications
      position="top-right"
      zIndex={350}
      containerWidth={380}
      classNames={{
        root: `app-notifications app-notifications--${layout}`,
      }}
    />
  )
}
