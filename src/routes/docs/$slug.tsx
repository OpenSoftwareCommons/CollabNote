import { createFileRoute } from '@tanstack/react-router'
import { allDocs } from 'content-collections'
import { marked } from 'marked'
import { Badge } from '#/components/ui/badge'
import { Separator } from '#/components/ui/separator'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/docs/$slug')({
  component: DocPage,
})

function DocPage() {
  const { slug } = Route.useParams()

  const sortedDocs = [...allDocs].sort((a, b) => a.order - b.order)
  const currentIndex = sortedDocs.findIndex((doc) => doc._meta.path === slug)
  const doc = sortedDocs[currentIndex]

  if (!doc) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Documento não encontrado
        </h1>
        <p className="text-gray-600 mb-4">
          O documento que você procura não existe.
        </p>
        <Link to="/docs" className="text-blue-600 hover:underline">
          Voltar à documentação
        </Link>
      </div>
    )
  }

  const prevDoc = currentIndex > 0 ? sortedDocs[currentIndex - 1] : null
  const nextDoc =
    currentIndex < sortedDocs.length - 1 ? sortedDocs[currentIndex + 1] : null

  const htmlContent = marked.parse(doc.content)

  return (
    <article>
      {/* Header */}
      <div className="mb-8">
        <Badge variant="secondary" className="mb-3">
          {doc.category}
        </Badge>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{doc.title}</h1>
        <p className="text-lg text-gray-600">{doc.description}</p>
      </div>

      <Separator className="mb-8" />

      {/* Content */}
      <div
        className="prose prose-gray max-w-none
          prose-headings:text-gray-900 prose-headings:font-semibold
          prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
          prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
          prose-p:text-gray-700 prose-p:leading-relaxed
          prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
          prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono
          prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:p-4 prose-pre:overflow-x-auto
          prose-ul:space-y-1 prose-ol:space-y-1
          prose-li:text-gray-700
          prose-table:border-collapse prose-th:border prose-th:border-gray-300 prose-th:bg-gray-50 prose-th:px-4 prose-th:py-2 prose-th:text-left
          prose-td:border prose-td:border-gray-300 prose-td:px-4 prose-td:py-2
          prose-blockquote:border-l-4 prose-blockquote:border-blue-400 prose-blockquote:bg-blue-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-md prose-blockquote:not-italic
          prose-strong:text-gray-900
        "
        // biome-ignore lint/security/noDangerouslySetInnerHtml: markdown content is trusted
        dangerouslySetInnerHTML={{ __html: htmlContent as string }}
      />

      <Separator className="my-8" />

      {/* Navigation */}
      <div className="flex justify-between items-center">
        {prevDoc ? (
          <Link
            to="/docs/$slug"
            params={{ slug: prevDoc._meta.path }}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors group"
          >
            <ChevronLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <div>
              <div className="text-xs text-gray-400">Anterior</div>
              <div className="font-medium">{prevDoc.title}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextDoc ? (
          <Link
            to="/docs/$slug"
            params={{ slug: nextDoc._meta.path }}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors group text-right"
          >
            <div>
              <div className="text-xs text-gray-400">Próximo</div>
              <div className="font-medium">{nextDoc.title}</div>
            </div>
            <ChevronRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </article>
  )
}
