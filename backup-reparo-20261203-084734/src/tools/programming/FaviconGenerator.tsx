import React from 'react'
import { useState } from 'react'

export const FaviconGenerator = () => {
  const [text, setText] = useState('')
  const [bgColor, setBgColor] = useState('#007bff')
  const [textColor, setTextColor] = useState('#ffffff')
  const [fontSize, setFontSize] = useState(32)
  const [canvas, setCanvas] = useState(null)

  const generateFavicon = () => {
    if (!text) return

    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')

    // Background
    ctx.fillStyle = bgColor
    ctx.fillRect(0, 0, 32, 32)

    // Text
    ctx.fillStyle = textColor
    ctx.font = `${fontSize}px Arial`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text.substring(0, 2), 16, 16)

    setCanvas(canvas.toDataURL('image/png'))
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Gerador de Favicon</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Texto (máx. 2 caracteres)</label>
            <input
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value.substring(0, 2))
              }}
              className="input font-mono text-base w-full text-center text-2xl"
              maxLength={2}
            />
          </div>
          <div className="flex items-end gap-2">
            <label className="block text-sm font-medium mb-1">Cor de fundo</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="input w-full h-10 cursor-pointer"
            />
          </div>
          <div className="flex items-end gap-2">
            <label className="block text-sm font-medium mb-1">Cor do texto</label>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="input w-full h-10 cursor-pointer"
            />
          </div>
          <div className="flex items-end gap-2">
            <label className="block text-sm font-medium mb-1">Tamanho da fonte</label>
            <input
              type="range"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              min={10}
              max={48}
              className="input w-full h-10 cursor-pointer"
            />
            <span className="text-sm w-12 text-right">{fontSize}px</span>
          </div>
        </div>

        <button
          onClick={generateFavicon}
          className="btn-primary w-full"
          disabled={!text}
        >
          Gerar Favicon
        </button>

        {canvas && (
          <div className="mt-4 flex flex-col items-center gap-4">
            <div className="p-4 bg-gray-100 dark:bg-gray-900 rounded">
              <img
                src={canvas}
                alt="Favicon preview"
                className="w-32 h-32 image-rendering-pixelated"
              />
            </div>
            <a
              href={canvas}
              download="favicon.png"
              className="btn-outline"
            >
              Baixar Favicon
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default FaviconGenerator