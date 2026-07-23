import { useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Message } from '../types'
import './MessageBubble.css'

interface Props {
  message: Message
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user'
  const hasImage = !!message.image

// react-markdown 渲染用 useMemo 缓存：只在 message.content 变化时重新渲染,
// reactmarkdown 组件用于渲染 Markdown 内容，
// remarkGfm 插件支持 GitHub 风格的 Markdown 扩展语法。

  const renderContent = useMemo(() => {
    if (hasImage) {
      return (
        <>
          <img src={message.image} alt="uploaded" className="bubble-image" />
          {message.content && (
            <div className="bubble-text">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
            </div>
          )}
        </>
      )
    }
    return <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
  }, [message.content, message.image, hasImage])

  return (
    <div className={`bubble-row ${isUser ? 'bubble-row--user' : 'bubble-row--assistant'}`}>
      {!isUser && (
        <div className="bubble-avatar bubble-avatar--assistant">忆</div>
      )}
      <div className={`bubble ${isUser ? 'bubble--user' : 'bubble--assistant'} ${hasImage ? 'bubble--has-image' : ''}`}>
        {renderContent}
      </div>
      {isUser && (
        <div className="bubble-avatar bubble-avatar--user">
          我
        </div>
      )}
    </div>
  )
}
