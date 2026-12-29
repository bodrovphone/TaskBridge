/**
 * Blog Articles Index
 * All articles are exported from here
 */

import { BlogArticle } from '../types'

// Bulgarian articles (26 total: national + top-4-city 2027 pricing guides & platform guides)
import { pochistvaneApartamentArticle } from './bg/pochistvane-apartament-ceni'
import { pochistvaneSofiaCeniArticle } from './bg/pochistvane-sofia-ceni'
import { pochistvanePlovdivCeniArticle } from './bg/pochistvane-plovdiv-ceni'
import { pochistvaneVarnaCeniArticle } from './bg/pochistvane-varna-ceni'
import { pochistvaneBurgasCeniArticle } from './bg/pochistvane-burgas-ceni'
import { remontNaBanyaCeniArticle } from './bg/remont-na-banya-ceni'
import { shpaklovkaBoyadisvaneCeniArticle } from './bg/shpaklovka-i-boyadisvane-ceni'
import { lepenePlochkiCeniArticle } from './bg/lepene-na-plochki-ceni'
import { gipsokartonOkachenTavanCeniArticle } from './bg/gipsokarton-i-okachen-tavan-ceni'
import { montazhLaminatParketCeniArticle } from './bg/montazh-na-laminat-i-parket-ceni'
import { karteneIzvozvaneCeniArticle } from './bg/kartene-i-izvozvane-ceni'
import { elektrotehnikCeniArticle } from './bg/elektrotehnik-ceni'
import { vodoprovodchikCeniArticle } from './bg/vodoprovodchik-ceni'
import { klyucharCeniArticle } from './bg/klyuchar-ceni'
import { sglobyavaneMebeliCeniArticle } from './bg/sglobyavane-na-mebeli-ceni'
import { klimatikMontazhArticle } from './bg/klimatik-montazh-ceni-bulgaria'
import { remontPeralnyaHladilnikCeniArticle } from './bg/remont-na-peralnya-i-hladilnik-ceni'
import { domashenMaystorSofiaCeniArticle } from './bg/domashen-maystor-sofia-ceni'
import { domashenMaystorPlovdivCeniArticle } from './bg/domashen-maystor-plovdiv-ceni'
import { domashenMaystorVarnaCeniArticle } from './bg/domashen-maystor-varna-ceni'
import { domashenMaystorBurgasCeniArticle } from './bg/domashen-maystor-burgas-ceni'
import { premestvaneCeniArticle } from './bg/premestvane-ceni-bulgaria'
import { hamaliSofiaCeniArticle } from './bg/hamali-sofia-ceni'
import { hamaliBurgasArticle } from './bg/hamali-burgas-ceni'
import { nameriMajstorArticle } from './bg/nameri-majstor-lesno'
import { tarsyaRabotaArticle } from './bg/tarsya-rabota-v-bulgaria'

// All articles organized by locale
export const articles: Record<string, BlogArticle[]> = {
  bg: [
    pochistvaneApartamentArticle,
    klimatikMontazhArticle,
    remontNaBanyaCeniArticle,
    shpaklovkaBoyadisvaneCeniArticle,
    lepenePlochkiCeniArticle,
    gipsokartonOkachenTavanCeniArticle,
    montazhLaminatParketCeniArticle,
    karteneIzvozvaneCeniArticle,
    elektrotehnikCeniArticle,
    vodoprovodchikCeniArticle,
    klyucharCeniArticle,
    sglobyavaneMebeliCeniArticle,
    remontPeralnyaHladilnikCeniArticle,
    domashenMaystorSofiaCeniArticle,
    domashenMaystorPlovdivCeniArticle,
    domashenMaystorVarnaCeniArticle,
    domashenMaystorBurgasCeniArticle,
    pochistvaneSofiaCeniArticle,
    pochistvanePlovdivCeniArticle,
    pochistvaneVarnaCeniArticle,
    pochistvaneBurgasCeniArticle,
    premestvaneCeniArticle,
    hamaliSofiaCeniArticle,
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
