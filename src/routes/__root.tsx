import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { rootHead } from '../lib/head'
import { NotFound } from '../components/not-found'
import { AppNamesProvider } from '../components/app-names/app-names-provider'
import { AuthProvider } from '../components/auth-provider'
import { ErrorBoundary } from '../components/error-boundary'
import { Navbar } from '../components/navbar'
import { ReducedMotionProvider } from '../components/reduced-motion-provider'
import { CategoryPickerProvider } from '../components/expenses/category-picker-provider'

export const Route = createRootRoute({
  head: rootHead,
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:btn focus:btn-primary"
        >
          Skip to content
        </a>
        <AppNamesProvider>
          <AuthProvider>
            <ReducedMotionProvider>
              <CategoryPickerProvider>
                <div className="flex min-h-dvh flex-col">
                  <Navbar />
                  <main id="main-content" className="flex flex-1 flex-col">
                    <ErrorBoundary>{children}</ErrorBoundary>
                  </main>
                </div>
              </CategoryPickerProvider>
            </ReducedMotionProvider>
          </AuthProvider>
        </AppNamesProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            {
              name: 'React Query',
              render: <ReactQueryDevtools buttonPosition="bottom-right" />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
