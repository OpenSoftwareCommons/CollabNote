import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/tanstack-query')({
  component: () => <Navigate to="/" />,
})
