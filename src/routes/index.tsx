import { useState, useCallback, useRef } from 'react'

import { createFileRoute } from '@tanstack/react-router'
import { Separator } from '#/components/ui/separator'
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Undo,
  Redo,
  Type,
  Minus,
  Link as LinkIcon,
  Image,
  Printer,
  Download,
  FileText,
  Plus,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: App,
})

function ToolbarButton({
  onClick,
  active = false,
  title,
  children,
}: {
  onClick: () => void
  active?: boolean
  title: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded hover:bg-gray-200 transition-colors ${
        active ? 'bg-gray-200 text-blue-600' : 'text-gray-600'
      }`}
    >
      {children}
    </button>
  )
}

function ToolbarSeparator() {
  return <div className="w-px h-6 bg-gray-300 mx-1" />
}

function App() {
  const editorRef = useRef<HTMLDivElement>(null)
  const [title, setTitle] = useState('Documento sem título')
  const [fontSize, setFontSize] = useState('16')
  const [fontFamily, setFontFamily] = useState('sans-serif')

  const execCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
  }, [])

  const handlePrint = useCallback(() => {
    window.print()
  }, [])

  const handleExport = useCallback(() => {
    if (!editorRef.current) return
    const content = editorRef.current.innerHTML
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>body{font-family:sans-serif;max-width:800px;margin:40px auto;padding:20px;line-height:1.6;}</style></head><body>${content}</body></html>`
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${title || 'documento'}.html`
    a.click()
    URL.revokeObjectURL(url)
  }, [title])

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col print:bg-white">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 print:hidden">
        {/* Title bar */}
        <div className="flex items-center gap-3 px-4 py-2 border-b border-gray-100">
          <FileText size={20} className="text-blue-600" />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg font-medium text-gray-800 bg-transparent border-none outline-none focus:ring-0 flex-1"
          />
          <div className="flex items-center gap-1">
            <ToolbarButton onClick={handleExport} title="Exportar HTML">
              <Download size={16} />
            </ToolbarButton>
            <ToolbarButton onClick={handlePrint} title="Imprimir">
              <Printer size={16} />
            </ToolbarButton>
          </div>
        </div>

        {/* Formatting toolbar */}
        <div className="flex items-center gap-1 px-4 py-1.5 flex-wrap">
          {/* Undo / Redo */}
          <ToolbarButton onClick={() => execCommand('undo')} title="Desfazer">
            <Undo size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('redo')} title="Refazer">
            <Redo size={16} />
          </ToolbarButton>

          <ToolbarSeparator />

          {/* Font family */}
          <select
            value={fontFamily}
            onChange={(e) => {
              setFontFamily(e.target.value)
              execCommand('fontName', e.target.value)
            }}
            className="h-8 px-2 text-sm border border-gray-300 rounded bg-white text-gray-700 outline-none focus:border-blue-400"
            title="Fonte"
          >
            <option value="sans-serif">Sans Serif</option>
            <option value="serif">Serif</option>
            <option value="monospace">Monospace</option>
            <option value="Arial">Arial</option>
            <option value="Georgia">Georgia</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
          </select>

          {/* Font size */}
          <select
            value={fontSize}
            onChange={(e) => {
              setFontSize(e.target.value)
              execCommand('fontSize', e.target.value)
            }}
            className="h-8 px-2 text-sm border border-gray-300 rounded bg-white text-gray-700 outline-none focus:border-blue-400 w-16"
            title="Tamanho da fonte"
          >
            {[1, 2, 3, 4, 5, 6, 7].map((size) => (
              <option key={size} value={String(size)}>
                {size}
              </option>
            ))}
          </select>

          <ToolbarSeparator />

          {/* Text formatting */}
          <ToolbarButton onClick={() => execCommand('bold')} title="Negrito (Ctrl+B)">
            <Bold size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('italic')} title="Itálico (Ctrl+I)">
            <Italic size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('underline')} title="Sublinhado (Ctrl+U)">
            <Underline size={16} />
          </ToolbarButton>

          <ToolbarSeparator />

          {/* Text color */}
          <label title="Cor do texto" className="relative cursor-pointer p-1.5 rounded hover:bg-gray-200 transition-colors">
            <Type size={16} className="text-gray-600" />
            <input
              type="color"
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              onChange={(e) => execCommand('foreColor', e.target.value)}
            />
          </label>

          {/* Highlight color */}
          <label title="Cor de destaque" className="relative cursor-pointer p-1.5 rounded hover:bg-gray-200 transition-colors">
            <Type size={16} className="text-yellow-500" />
            <input
              type="color"
              defaultValue="#FFFF00"
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              onChange={(e) => execCommand('hiliteColor', e.target.value)}
            />
          </label>

          <ToolbarSeparator />

          {/* Alignment */}
          <ToolbarButton onClick={() => execCommand('justifyLeft')} title="Alinhar à esquerda">
            <AlignLeft size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('justifyCenter')} title="Centralizar">
            <AlignCenter size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('justifyRight')} title="Alinhar à direita">
            <AlignRight size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('justifyFull')} title="Justificar">
            <AlignJustify size={16} />
          </ToolbarButton>

          <ToolbarSeparator />

          {/* Lists */}
          <ToolbarButton onClick={() => execCommand('insertUnorderedList')} title="Lista com marcadores">
            <List size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand('insertOrderedList')} title="Lista numerada">
            <ListOrdered size={16} />
          </ToolbarButton>

          <ToolbarSeparator />

          {/* Insert */}
          <ToolbarButton onClick={() => execCommand('insertHorizontalRule')} title="Linha horizontal">
            <Minus size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => {
              const url = prompt('URL do link:')
              if (url) execCommand('createLink', url)
            }}
            title="Inserir link"
          >
            <LinkIcon size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => {
              const url = prompt('URL da imagem:')
              if (url) execCommand('insertImage', url)
            }}
            title="Inserir imagem"
          >
            <Image size={16} />
          </ToolbarButton>

          <ToolbarSeparator />

          {/* Heading blocks */}
          <select
            onChange={(e) => {
              if (e.target.value) {
                execCommand('formatBlock', e.target.value)
              }
              e.target.value = ''
            }}
            className="h-8 px-2 text-sm border border-gray-300 rounded bg-white text-gray-700 outline-none focus:border-blue-400"
            title="Estilo de parágrafo"
            defaultValue=""
          >
            <option value="" disabled>
              Estilo
            </option>
            <option value="p">Normal</option>
            <option value="h1">Título 1</option>
            <option value="h2">Título 2</option>
            <option value="h3">Título 3</option>
            <option value="blockquote">Citação</option>
            <option value="pre">Código</option>
          </select>
        </div>
      </div>

      {/* Editor area */}
      <div className="flex-1 flex justify-center py-8 px-4 print:p-0">
        <div className="w-full max-w-[816px] min-h-[1056px] bg-white shadow-lg border border-gray-200 print:shadow-none print:border-none">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            className="p-16 min-h-[1056px] outline-none text-gray-900 leading-relaxed"
            style={{
              fontFamily,
            }}
          >
            <h1>Bem-vindo ao CollabNote</h1>
            <p>
              Este é o seu editor de documentos. Comece a digitar aqui para
              criar seu conteúdo. Use a barra de ferramentas acima para
              formatar o texto.
            </p>
            <h2>Recursos disponíveis</h2>
            <ul>
              <li><strong>Formatação de texto</strong> — negrito, itálico, sublinhado</li>
              <li><strong>Alinhamento</strong> — esquerda, centro, direita, justificado</li>
              <li><strong>Listas</strong> — com marcadores ou numeradas</li>
              <li><strong>Cores</strong> — texto e destaque coloridos</li>
              <li><strong>Inserção</strong> — links, imagens e linhas horizontais</li>
              <li><strong>Exportação</strong> — salve como HTML ou imprima</li>
            </ul>
            <p>
              Explore a seção de <strong>Documentação</strong> no menu para aprender
              mais sobre o projeto.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
