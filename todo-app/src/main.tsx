import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Amplify } from 'aws-amplify'
import { I18n } from 'aws-amplify/utils'
import outputs from '../amplify_outputs.json'
import './index.css'
import App from './App.tsx'

Amplify.configure(outputs)

// 日本語化設定
I18n.putVocabularies({
  ja: {
    'Sign In': 'サインイン',
    'Sign Up': 'サインアップ',
    'Sign Out': 'サインアウト',
    'Email': 'メールアドレス',
    'Password': 'パスワード',
    'Confirm Password': 'パスワード確認',
    'Create Account': 'アカウント作成',
    'Forgot your password?': 'パスワードをお忘れですか？',
    'Reset password': 'パスワードリセット',
    'Back to Sign In': 'サインインに戻る',
    'Confirmation Code': '確認コード',
    'Confirm': '確認',
    'Resend Code': 'コードを再送信',
    'We Emailed You': 'メールを送信しました',
    'Your code is on the way. To log in, enter the code we emailed to': 'コードを送信しました。ログインするには、以下のメールアドレスに送信されたコードを入力してください：',
    'It may take a minute to arrive.': '到着まで1分程度かかる場合があります。'
  }
})

I18n.setLanguage('ja')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
