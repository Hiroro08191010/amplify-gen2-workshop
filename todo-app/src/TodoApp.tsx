import { useState, useEffect } from 'react'
import { generateClient } from 'aws-amplify/data'
import type { Schema } from '../amplify/data/resource'
import {
  View,
  Flex,
  Heading,
  Card,
  TextField,
  TextAreaField,
  SelectField,
  Button,
  Badge,
  Divider,
  Grid
} from '@aws-amplify/ui-react'

const client = generateClient<Schema>()

type Todo = Schema['Todo']['type']
type TodoStatus = 'pending' | 'in_progress' | 'completed'

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState<TodoStatus>('pending')
  const [category, setCategory] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    const { data } = await client.models.Todo.list()
    setTodos(data)
  }

  const createTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    await client.models.Todo.create({
      title: title.trim(),
      content: content.trim(),
      status,
      category: category.split(',').map(c => c.trim()).filter(c => c)
    })

    setTitle('')
    setContent('')
    setStatus('pending')
    setCategory('')
    fetchTodos()
  }

  const updateTodoStatus = async (id: string, newStatus: TodoStatus) => {
    await client.models.Todo.update({ id, status: newStatus })
    fetchTodos()
  }

  const deleteTodo = async (id: string) => {
    await client.models.Todo.delete({ id })
    fetchTodos()
  }

  const getStatusLabel = (status: TodoStatus) => {
    switch (status) {
      case 'pending': return '未着手'
      case 'in_progress': return '進行中'
      case 'completed': return '完了'
      default: return status
    }
  }

  return (
    <View>
      <Heading level={2} marginBottom="1.5rem">Todo 管理</Heading>
      
      {/* Todo作成フォーム */}
      <Card marginBottom="2rem">
        <Heading level={4} marginBottom="1rem">新しい Todo を作成</Heading>
        <form onSubmit={createTodo}>
          <Grid templateColumns="1fr 1fr" gap="1rem" marginBottom="1rem">
            <TextField
              label="タイトル"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <SelectField
              label="ステータス"
              value={status}
              onChange={(e) => setStatus(e.target.value as TodoStatus)}
            >
              <option value="pending">未着手</option>
              <option value="in_progress">進行中</option>
              <option value="completed">完了</option>
            </SelectField>
          </Grid>
          
          <TextAreaField
            label="内容"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            marginBottom="1rem"
            required
          />
          
          <TextField
            label="カテゴリ (カンマ区切り)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="例: 仕事, 個人, 緊急"
            marginBottom="1rem"
          />
          
          <Button type="submit" variation="primary" size="large">
            Todo を作成
          </Button>
        </form>
      </Card>

      <Divider marginBottom="1.5rem" />

      {/* Todo一覧 */}
      <Heading level={4} marginBottom="1rem">Todo 一覧 ({todos.length}件)</Heading>
      
      <Grid templateColumns="repeat(auto-fill, minmax(350px, 1fr))" gap="1rem">
        {todos.map((todo) => (
          <Card key={todo.id} padding="1.5rem">
            <Flex direction="column" gap="1rem">
              <Flex justifyContent="space-between" alignItems="flex-start">
                <Heading level={5} margin="0" flex="1">
                  {todo.title}
                </Heading>
                <Badge
                  variation={
                    todo.status === 'completed' ? 'success' :
                    todo.status === 'in_progress' ? 'warning' : 'info'
                  }
                >
                  {getStatusLabel(todo.status as TodoStatus)}
                </Badge>
              </Flex>
              
              <View>
                {todo.content}
              </View>
              
              {todo.category && todo.category.length > 0 && (
                <Flex gap="0.5rem" wrap="wrap">
                  {todo.category.map((cat, index) => (
                    <Badge key={index} variation="outline" size="small">
                      {cat}
                    </Badge>
                  ))}
                </Flex>
              )}
              
              <Divider />
              
              <Flex gap="0.5rem" wrap="wrap">
                <Button
                  size="small"
                  variation="outline"
                  onClick={() => updateTodoStatus(todo.id, 'pending')}
                  isDisabled={todo.status === 'pending'}
                >
                  未着手
                </Button>
                <Button
                  size="small"
                  variation="outline"
                  onClick={() => updateTodoStatus(todo.id, 'in_progress')}
                  isDisabled={todo.status === 'in_progress'}
                >
                  進行中
                </Button>
                <Button
                  size="small"
                  variation="outline"
                  onClick={() => updateTodoStatus(todo.id, 'completed')}
                  isDisabled={todo.status === 'completed'}
                >
                  完了
                </Button>
                <Button
                  size="small"
                  variation="destructive"
                  onClick={() => deleteTodo(todo.id)}
                >
                  削除
                </Button>
              </Flex>
            </Flex>
          </Card>
        ))}
      </Grid>
      
      {todos.length === 0 && (
        <Card textAlign="center" padding="2rem">
          <Heading level={5} color="var(--amplify-colors-font-secondary)">
            まだ Todo がありません
          </Heading>
          <View color="var(--amplify-colors-font-secondary)" marginTop="0.5rem">
            上のフォームから新しい Todo を作成してください
          </View>
        </Card>
      )}
    </View>
  )
}
