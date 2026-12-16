import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import appCss from '../styles.css?url'
import { AuthProvider } from '../components/auth-provider'
import { ErrorBoundary } from '../components/error-boundary'
import { Navbar } from '../components/navbar'
import { ReducedMotionProvider } from '../components/reduced-motion-provider'
import { CategoryPickerProvider } from '../components/expenses/category-picker-provider'

const OG_IMAGE = '/og-image.svg'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'In My Life',
      },
      {
        name: 'theme-color',
        content: '#1e1e2e',
      },
      {
        name: 'description',
        content:
          'Web application with tools I use "In My Life". Most of the codes are written by AI. The era of cool programmers writting codes by hands are gone. 🪽🪽🪽',
      },
      {
        property: 'og:title',
        content: 'In My Life',
      },
      {
        property: 'og:description',
        content:
          'Web application with tools I use "In My Life". Most of the codes are written by AI. The era of cool programmers writting codes by hands are gone. 🪽🪽🪽',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:image',
        content: OG_IMAGE,
      },
      {
        property: 'og:image:width',
        content: '1200',
      },
      {
        property: 'og:image:height',
        content: '630',
      },
      {
        property: 'og:site_name',
        content: 'In My Life',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'In My Life',
      },
      {
        name: 'twitter:description',
        content:
          'Web application with tools I use "In My Life". Most of the codes are written by AI. The era of cool programmers writting codes by hands are gone. 🪽🪽🪽',
      },
      {
        name: 'twitter:image',
        content: OG_IMAGE,
      },
    ],
    scripts: [
      ...(import.meta.env.PROD
        ? [
            {
              children:
                "if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js')})}",
            },
          ]
        : []),
      {
        children:
          "(function(){var u={'geist':'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Geist:wght@400;500;600;700&display=swap','inter':'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap','outfit':'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap','jakarta':'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'};var t=localStorage.getItem('theme');if(t){if(t.indexOf('catppuccin-')===0){t=t.slice(11);localStorage.setItem('theme',t)}document.documentElement.setAttribute('data-theme',t)}var f=localStorage.getItem('font-pair');if(f){document.documentElement.setAttribute('data-font-pair',f)}else{f='geist'}var l=document.createElement('link');l.rel='stylesheet';l.href=u[f];document.head.appendChild(l);var r=localStorage.getItem('reducedMotion');if(r){document.documentElement.setAttribute('data-reduced-motion',r)}})()",
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'manifest',
        href: '/manifest.json',
      },
      {
        rel: 'apple-touch-icon',
        href: '/logo192.png',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <h1 className="font-display text-6xl md:text-8xl text-base-content/20">
        404
      </h1>
      <p className="mt-2 text-lg md:text-xl text-base-content/60 text-balance">
        This page went out of tune.
      </p>
      <Link to="/" className="btn btn-primary btn-sm md:btn-md mt-6">
        Play it again
      </Link>
    </div>
  )
}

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
        <AuthProvider>
          <ReducedMotionProvider>
            <CategoryPickerProvider>
              <div className="flex min-h-dvh flex-col">
                <Navbar />
                <main id="main-content" className="flex-1">
                  <ErrorBoundary>{children}</ErrorBoundary>
                </main>
              </div>
            </CategoryPickerProvider>
          </ReducedMotionProvider>
        </AuthProvider>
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
