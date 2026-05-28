import { createTheme } from '@mantine/core'

export const theme = createTheme({
  fontFamily: "'Poppins', system-ui, sans-serif",
  fontSizes: {
    xs: '0.75rem',
    sm: '0.8125rem',
    md: '0.875rem',
    lg: '1rem',
    xl: '1.125rem',
  },
  headings: {
    fontFamily: "'Poppins', system-ui, sans-serif",
    fontWeight: '600',
  },
  primaryColor: 'dark',
  defaultRadius: 'md',
  black: '#000000',
  components: {
    Button: {
      defaultProps: {
        radius: 'md',
      },
      styles: {
        root: {
          fontWeight: 500,
          transition:
            'background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 150ms cubic-bezier(0.22, 1, 0.36, 1)',
        },
      },
    },
    ActionIcon: {
      styles: {
        root: {
          transition:
            'background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 150ms cubic-bezier(0.22, 1, 0.36, 1)',
        },
      },
    },
    Anchor: {
      styles: {
        root: {
          transition: 'color 150ms ease',
        },
      },
    },
    TextInput: {
      styles: {
        input: {
          borderColor: 'var(--color-border)',
        },
      },
    },
    SegmentedControl: {
      styles: {
        root: {
          backgroundColor: 'var(--color-elevated)',
          border: '1px solid var(--color-border)',
        },
      },
    },
  },
})
