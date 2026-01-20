import type { ReactNode } from 'react'
import { View, Flex } from '@aws-amplify/ui-react'
import Header from './Header'
import Sidebar from './Sidebar'

interface LayoutProps {
  children: ReactNode
  user: any
  signOut: (() => void) | undefined
}

export default function Layout({ children, user, signOut }: LayoutProps) {
  return (
    <View height="100vh" backgroundColor="var(--amplify-colors-background-secondary)">
      <Header user={user} signOut={signOut || (() => {})} />
      <Flex direction="row" height="calc(100vh - 64px)">
        <Sidebar />
        <View 
          flex="1" 
          padding="1.5rem"
          backgroundColor="var(--amplify-colors-background-primary)"
          overflow="auto"
        >
          {children}
        </View>
      </Flex>
    </View>
  )
}
