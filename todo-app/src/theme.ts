import { createTheme } from '@aws-amplify/ui-react'

export const theme = createTheme({
  name: 'todo-app-theme',
  tokens: {
    colors: {
      brand: {
        primary: {
          10: '#e6f3ff',
          20: '#b3d9ff',
          40: '#4da6ff',
          60: '#0080ff',
          80: '#0066cc',
          90: '#004d99',
          100: '#003366'
        }
      },
      background: {
        primary: '#ffffff',
        secondary: '#f8f9fa'
      },
      font: {
        primary: '#212529',
        secondary: '#6c757d'
      }
    },
    space: {
      xs: '0.25rem',
      small: '0.5rem',
      medium: '1rem',
      large: '1.5rem',
      xl: '2rem'
    },
    radii: {
      small: '4px',
      medium: '8px',
      large: '12px'
    }
  }
})
