import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/table')({
  component: () => <Navigate to="/" />,
})
