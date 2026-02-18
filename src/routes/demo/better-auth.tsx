import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/better-auth')({
  component: () => <Navigate to="/" />,
})
