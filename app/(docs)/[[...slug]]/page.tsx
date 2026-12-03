import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/page"
import { PageFooter } from "fumadocs-ui/layouts/docs/page"
import { notFound } from "next/navigation"
import { getMDXComponents } from "@/mdx-components"
import { SiteFooter } from "@/components/site-footer"
import { SITE_URL } from "@/lib/site"
import { source } from "@/lib/source"
import { JsonLd, ORGANIZATION, WEBSITE } from "@/lib/structured-data"

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>
}) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const MDX = page.data.body

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      footer={{
        component: (
          <>
            <PageFooter />
            <SiteFooter className="mt-6" />
          </>
        ),
      }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
      {page.slugs.length > 0 && (
        <JsonLd
          data={{
            "@type": "TechArticle",
            headline: page.data.title,
            description: page.data.description,
            url: new URL(page.url, SITE_URL).href,
            image: new URL(ogImageOf(page.slugs), SITE_URL).href,
            inLanguage: "en",
            isPartOf: { "@id": WEBSITE["@id"] },
            publisher: { "@id": ORGANIZATION["@id"] },
          }}
        />
      )}
    </DocsPage>
  )
}

export const dynamicParams = false

export async function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>
}) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const isHome = page.slugs.length === 0
  const image = isHome ? "/opengraph-image.png" : ogImageOf(page.slugs)
  const title = isHome ? HOME_TITLE : `${page.data.title} · neu`

  return {
    title: isHome ? { absolute: HOME_TITLE } : page.data.title,
    description: page.data.description,
    openGraph: {
      type: isHome ? "website" : "article",
      siteName: "neu",
      title,
      description: page.data.description,
      url: page.url,
      images: image,
    },
    twitter: { card: "summary_large_image", images: image },
  }
}

const HOME_TITLE = "neu · Neumorphic shadcn components"

function ogImageOf(slugs: string[]) {
  return ["/og", ...slugs, "image.png"].join("/")
}
