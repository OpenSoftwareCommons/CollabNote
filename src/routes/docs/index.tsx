import { createFileRoute, Link } from '@tanstack/react-router'
import { allDocs } from 'content-collections'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { FileText } from 'lucide-react'

export const Route = createFileRoute('/docs/')({
  component: DocsIndex,
})

function DocsIndex() {
  const sortedDocs = [...allDocs].sort((a, b) => a.order - b.order)

  const categories = sortedDocs.reduce(
    (acc, doc) => {
      if (!acc[doc.category]) {
        acc[doc.category] = []
      }
      acc[doc.category].push(doc)
      return acc
    },
    {} as Record<string, typeof sortedDocs>,
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Documentação</h1>
        <p className="text-lg text-gray-600">
          Guias e referências para ajudá-lo a trabalhar com o CollabNote.
        </p>
      </div>

      {Object.entries(categories).map(([category, docs]) => (
        <div key={category} className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Badge variant="secondary">{category}</Badge>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {docs.map((doc) => (
              <Link
                key={doc._meta.path}
                to="/docs/$slug"
                params={{ slug: doc._meta.path }}
                className="block group"
              >
                <Card className="h-full transition-shadow hover:shadow-md group-hover:border-blue-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2 group-hover:text-blue-700 transition-colors">
                      <FileText size={16} className="text-gray-400 group-hover:text-blue-500" />
                      {doc.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{doc.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
