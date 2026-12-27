/**
 * Blog Articles Index
 * All articles are exported from here
 */

import { BlogArticle } from '../types'

// Bulgarian articles (existing 5 + 10 high-intent 2027 homeowner pricing guides)
import { pochistvaneApartamentArticle } from './bg/pochistvane-apartament-ceni'
import { pochistvaneSofiaCeniArticle } from './bg/pochistvane-sofia-ceni'
import { pochistvaneVarnaCeniArticle } from './bg/pochistvane-varna-ceni'
import { pochistvaneBurgasCeniArticle } from './bg/pochistvane-burgas-ceni'
import { domashenMaystorSofiaCeniArticle } from './bg/domashen-maystor-sofia-ceni'
import { elektrotehnikCeniArticle } from './bg/elektrotehnik-ceni'
import { vodoprovodchikCeniArticle } from './bg/vodoprovodchik-ceni'
import { sglobyavaneMebeliCeniArticle } from './bg/sglobyavane-na-mebeli-ceni'
import { shpaklovkaBoyadisvaneCeniArticle } from './bg/shpaklovka-i-boyadisvane-ceni'
import { lepenePlochkiCeniArticle } from './bg/lepene-na-plochki-ceni'
import { remontNaBanyaCeniArticle } from './bg/remont-na-banya-ceni'
import { premestvaneCeniArticle } from './bg/premestvane-ceni-bulgaria'
import { hamaliBurgasArticle } from './bg/hamali-burgas-ceni'
import { nameriMajstorArticle } from './bg/nameri-majstor-lesno'
import { tarsyaRabotaArticle } from './bg/tarsya-rabota-v-bulgaria'

// All articles organized by locale (ordered with homeowner pricing & guides first)
export const articles: Record<string, BlogArticle[]> = {
  bg: [
    pochistvaneApartamentArticle,
    remontNaBanyaCeniArticle,
    shpaklovkaBoyadisvaneCeniArticle,
    lepenePlochkiCeniArticle,
    elektrotehnikCeniArticle,
    vodoprovodchikCeniArticle,
    sglobyavaneMebeliCeniArticle,
    domashenMaystorSofiaCeniArticle,
    pochistvaneSofiaCeniArticle,
    pochistvaneVarnaCeniArticle,
    pochistvaneBurgasCeniArticle,
    premestvaneCeniArticle,
    hamaliBurgasArticle,
    nameriMajstorArticle,
    tarsyaRabotaArticle,
  ],
  en: [],
  ru: [],
  ua: [],
}

// Get all articles for a locale
export function getArticlesByLocale(locale: string): BlogArticle[] {
  return articles[locale] || []
}

// Get article by slug and locale
export function getArticleBySlug(slug: string, locale: string): BlogArticle | undefined {
  const localeArticles = articles[locale] || []
  return localeArticles.find((article) => article.slug === slug)
}

// Get all article slugs for sitemap generation
export function getAllArticleSlugs(): { slug: string; locale: string }[] {
  const slugs: { slug: string; locale: string }[] = []

  Object.entries(articles).forEach(([locale, localeArticles]) => {
    localeArticles.forEach((article) => {
      slugs.push({ slug: article.slug, locale })
    })
  })

  return slugs
}

// Get related articles (same category, different slug)
export function getRelatedArticles(currentSlug: string, locale: string, limit = 3): BlogArticle[] {
  const current = getArticleBySlug(currentSlug, locale)
  if (!current) return []

  const localeArticles = articles[locale] || []
  return localeArticles
    .filter((article) => article.slug !== currentSlug && article.category === current.category)
    .slice(0, limit)
}
