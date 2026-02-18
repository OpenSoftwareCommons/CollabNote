import { createFileRoute, Outlet, Link } from '@tanstack/react-router'
import { allDocs } from 'content-collections'
import { BookOpen } from 'lucide-react'

export const Route = createFileRoute('/docs')({
  component: DocsLayout,
})

function DocsLayout() {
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
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6 sticky top-0 h-screen overflow-y-auto">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen size={20} className="text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Documentação</h2>
        </div>

        <nav className="space-y-6">
          {Object.entries(categories).map(([category, docs]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {category}
              </h3>
              <ul className="space-y-1">
                {docs.map((doc) => (
                  <li key={doc._meta.path}>
                    <Link
                      to="/docs/$slug"
                      params={{ slug: doc._meta.path }}
                      className="block px-3 py-2 text-sm text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors"
                      activeProps={{
                        className:
                          'block px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md',
                      }}
                    >
                      {doc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8 lg:p-12">
        <div className="max-w-3xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
