import { MetadataRoute } from 'next'
import { SITE_URL } from "@/lib/site-config"

export default function robots(): MetadataRoute.Robots {
  const aiCrawlers = [
    "GPTBot",
    "ChatGPT-User",
    "OAI-SearchBot",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Bingbot",
    "CCBot",
    "Applebot-Extended",
    "FacebookBot",
    "Meta-ExternalAgent",
  ]

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/sign-in',
          '/sign-up',
        ],
      },
      ...aiCrawlers.map((ua) => ({
        userAgent: ua,
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/sign-in',
          '/sign-up',
        ],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}