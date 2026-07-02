import Hero from '@/components/Hero'
import EditorialSection from '@/components/EditorialSection'
import SplitImageSection2 from '@/components/SplitImageSection2'
import SummerSection from '@/components/SummerSection'
import LatestTransformations from '@/components/LatestTransformations'
import BestSeller from '@/components/BestSeller'

export const metadata = {
  title: 'MORE | Premium & Luxury Fashion',
  description: 'Shop premium designer, luxury fusion wear, handpicked ethnic sets, and modern streetwear collections with free shipping on MORE.',
  keywords: ['MORE', 'Ethnic wear', 'Designer clothing', 'Luxury fashion', 'Indian wear', 'Women clothing'],
}

export default function Home() {
  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://MORE.com/#organization",
        "name": "MORE",
        "url": "https://MORE.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://MORE.com/logo.png",
          "caption": "MORE Logo"
        },
        "sameAs": [
          "https://www.instagram.com/MORE",
          "https://twitter.com/MORE"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://MORE.com/#website",
        "url": "https://MORE.com",
        "name": "MORE",
        "publisher": {
          "@id": "https://MORE.com/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://MORE.com/collection?search={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <div className="-mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />
      <Hero />
      <EditorialSection />
      <SplitImageSection2 />
      <SummerSection />
      <LatestTransformations />
      <BestSeller />
    </div>
  )
}
