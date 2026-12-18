import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { IMAGE_PARTAGE } from '@/lib/seo'
import { faqMethodeWaJutsu } from './faq'

const baseUrl = 'https://wa-jutsu-charleroi.be'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${baseUrl}/la-methode-wa-jutsu#faq`,
  mainEntity: faqMethodeWaJutsu.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export const metadata: Metadata = {
  title: 'Méthode Wa-Jutsu : qu\'est-ce que c\'est ?',
  description:
    'Méthode Wa-Jutsu : ju-jutsu traditionnel sans compétition à Marcinelle. Dès 10 €/mois, premier mois d\'essai gratuit. Affilié AEJT.',
  keywords: [
    'méthode wa-jutsu',
    'wa jutsu',
    'art martial traditionnel',
    'ju-jutsu japonais',
    'self-defense',
    'bushido',
    'shin ghi tai',
    'arts martiaux non competitif',
    'techniques ju-jutsu',
    'grades arts martiaux',
    'AEJT',
  ],
  openGraph: {
    title: 'Méthode Wa-Jutsu : qu\'est-ce que c\'est ?',
    description:
      'Méthode Wa-Jutsu : ju-jutsu traditionnel sans compétition à Marcinelle. Dès 10 €/mois, premier mois d\'essai gratuit.',
    url: `${baseUrl}/la-methode-wa-jutsu`,
    type: 'article',
    images: IMAGE_PARTAGE,
  },
  alternates: {
    canonical: `${baseUrl}/la-methode-wa-jutsu`,
  },
}

export default function LeWaJutsuLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumbs />
      {children}
    </>
  )
}
