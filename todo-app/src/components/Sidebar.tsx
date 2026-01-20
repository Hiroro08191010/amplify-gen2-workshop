import { View, Flex, Text, Button } from '@aws-amplify/ui-react'
import { useState } from 'react'

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const menuItems = [
    { id: 'dashboard', label: '📊 ダッシュボード', icon: '📊' },
    { id: 'todos', label: '📋 Todo一覧', icon: '📋' },
    { id: 'completed', label: '✅ 完了済み', icon: '✅' },
    { id: 'settings', label: '⚙️ 設定', icon: '⚙️' }
  ]

  return (
    <View
      as="aside"
      width="250px"
      backgroundColor="var(--amplify-colors-background-secondary)"
      style={{ borderRight: '1px solid var(--amplify-colors-border-primary)' }}
      padding="1rem 0"
    >
      <Flex direction="column" gap="0.5rem">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variation={activeTab === item.id ? 'primary' : 'link'}
            size="large"
            onClick={() => setActiveTab(item.id)}
            justifyContent="flex-start"
            padding="0.75rem 1.5rem"
            width="100%"
            borderRadius="0"
            backgroundColor={activeTab === item.id ? 'var(--amplify-colors-brand-primary-10)' : 'transparent'}
            color={activeTab === item.id ? 'var(--amplify-colors-brand-primary-80)' : 'var(--amplify-colors-font-primary)'}
          >
            <Text fontSize="0.9rem">{item.label}</Text>
          </Button>
        ))}
      </Flex>
    </View>
  )
}
