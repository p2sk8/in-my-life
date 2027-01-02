import appCss from '../styles.css?url'
import { APP_ICON_SCRIPT } from './app-icon'
import { BROWSER_COLORS } from './browser-color'
import { FONT_PAIRS } from './fonts'

const OG_IMAGE = '/og-image.svg'

export const rootHead = () => ({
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
      children: `(function(){var u=${JSON.stringify(Object.fromEntries(FONT_PAIRS.map((p) => [p.id, p.googleFontsUrl])))};var t=localStorage.getItem('theme');if(t){if(t.indexOf('catppuccin-')===0){t=t.slice(11);localStorage.setItem('theme',t)}document.documentElement.setAttribute('data-theme',t);var c=${JSON.stringify(BROWSER_COLORS)}[t];if(c){var m=document.createElement('meta');m.id='browser-color';m.name='theme-color';m.content=c;document.head.prepend(m)}}var f=localStorage.getItem('font-pair');if(f){document.documentElement.setAttribute('data-font-pair',f)}else{f='geist'}var l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href=u[f];document.head.appendChild(l);var r=localStorage.getItem('reducedMotion');if(r){document.documentElement.setAttribute('data-reduced-motion',r)}})()`,
    },
    { children: APP_ICON_SCRIPT },
  ],
  links: [
    {
      rel: 'stylesheet',
      href: appCss,
    },
    {
      rel: 'icon',
      href: '/favicon.ico?v=2',
      sizes: '48x48',
    },
    {
      rel: 'manifest',
      href: '/manifest.json',
    },
    {
      rel: 'apple-touch-icon',
      href: '/logo192.png?v=2',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
      crossOrigin: 'anonymous' as const,
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossOrigin: 'anonymous' as const,
    },
  ],
})
