import React from 'react'
import { Link } from 'react-router-dom'

type Tool = {
  id: string
  title: string
  category: string
  icon: string
  description?: string
  url: string
}

type Props = {
  tool: Tool
}

export const ToolCard = ({ tool }: Props) => {
  return (
    <Link
      to={tool.url}
      className="block text-left hover:underline"
    >
      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mb-3">
        <span className="text-4xl">{tool.icon}</span>
      </div>
      <h3 className="text-lg font-medium mb-1">{tool.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{tool.category}</p>
      {tool.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {tool.description}
        </p>
      )}
    </Link>
  )
}