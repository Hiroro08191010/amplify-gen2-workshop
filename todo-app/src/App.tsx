import { Authenticator, ThemeProvider } from '@aws-amplify/ui-react'
import '@aws-amplify/ui-react/styles.css'
import TodoApp from './TodoApp'
import Layout from './components/Layout'
import { theme } from './theme'
import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Authenticator>
        {({ signOut, user }) => (
          <Layout user={user} signOut={signOut}>
            <TodoApp />
          </Layout>
        )}
      </Authenticator>
    </ThemeProvider>
  )
}

export default App
