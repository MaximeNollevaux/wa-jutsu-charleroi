import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { IMAGE_PARTAGE } from '@/lib/seo'
import { faqContact } from './faq'

const baseUrl = 'https://wa-jutsu-charleroi.be'

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact - Méthode Wa-Jutsu Charleroi',
  description:
    'Contactez le Club CCAJT Méthode Wa-Jutsu Marcinelle pour toute question sur les cours, les inscriptions ou l\'accès au centre sportif « l\'Asie ».',
  url: `${baseUrl}/contact`,
  mainEntity: {
    '@type': 'SportsClub',
    name: 'Club CCAJT Méthode Wa-Jutsu Marcinelle',
    telephone: '+32473838075',
    email: 'contact@wa-jutsu-charleroi.be',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '4 Rue de l\'Asie',
      addressLocality: 'Marcinelle',
      postalCode: '6001',
      addressCountry: 'BE',
    },
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${baseUrl}/contact#faq`,
  mainEntity: faqContact.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export const metadata: Metadata = {
  title: 'Centre sportif « l\'Asie » : adresse à Marcinelle',
  description:
    'Centre sportif « l\'Asie » : dojo au 4 Rue de l\'Asie, 6001 Marcinelle. Cours le jeudi soir et le dimanche matin. Téléphone et formulaire.',
  keywords: [
    'centre sportif l\'asie',
    'complexe sportif l\'asie',
    'contact méthode wa-jutsu charleroi',
    'adresse club jujitsu marcinelle',
    'telephone arts martiaux charleroi',
    'inscription jujitsu',
  ],
  openGraph: {
    title: 'Centre sportif « l\'Asie » : adresse à Marcinelle',
    description:
      'Dojo au 4 Rue de l\'Asie, 6001 Marcinelle. Cours le jeudi soir et le dimanche matin.',
    url: `${baseUrl}/contact`,
    type: 'website',
    images: IMAGE_PARTAGE,
  },
  alternates: {
    canonical: `${baseUrl}/contact`,
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumbs />
      {children}
    </>
  )
}
