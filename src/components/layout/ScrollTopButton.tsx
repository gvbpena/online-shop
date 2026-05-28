import { useEffect, useState } from 'react'
import { ActionIcon, Transition } from '@mantine/core'
import { IconArrowUp } from '@tabler/icons-react'

export function ScrollTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Transition transition="pop" duration={180} timingFunction="cubic-bezier(0.22, 1, 0.36, 1)" mounted={visible}>
      {(styles) => (
        <ActionIcon
          style={styles}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          size="lg"
          radius="md"
          color="dark"
          variant="filled"
          className="scroll-top-btn fixed right-4 bottom-4 z-40 border border-border sm:right-6 sm:bottom-6"
          aria-label="Scroll to top"
        >
          <IconArrowUp size={18} />
        </ActionIcon>
      )}
    </Transition>
  )
}
