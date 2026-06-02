import { Helmet } from 'react-helmet-async'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, DEFAULT_OG_IMAGE } from '../../lib/seo'

/**
 * Componente SEO centralizado.
 * @param {string}  title       Título da página (sem o nome do site — adicionado automaticamente)
 * @param {string}  description Meta description da página
 * @param {string}  canonical   Caminho canônico, ex: "/roteiros/poco-azul"
 * @param {string}  image       URL da imagem Open Graph
 * @param {string}  type        og:type — "website" | "article"
 * @param {object}  schema      Objeto JSON-LD completo
 * @param {boolean} noindex     true para bloquear indexação
 */
export default function SEO({
  title,
  description,
  canonical,
  image,
  type = 'website',
  schema,
  noindex = false,
}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} — Ecoturismo na Chapada Diamantina, Bahia`
  const metaDesc = description || SITE_DESCRIPTION
  const ogImage = image || DEFAULT_OG_IMAGE
  const canonicalUrl = canonical ? `${SITE_URL}${canonical}` : null

  return (
    <Helmet>
      {/* Básico */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {canonical && <link rel="canonical" href={canonicalUrl} />}
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  )
}
