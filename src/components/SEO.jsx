import { Helmet } from 'react-helmet-async';

// URL pública del sitio. Reemplázala por la real de Netlify cuando la tengas.
const SITE_URL = 'https://ludovalinor.netlify.app';
const DEFAULT_IMAGE = `${SITE_URL}/company/logotipocolor.webp`;

/**
 * Metadatos SEO por página: título, descripción, canonical y Open Graph/Twitter.
 * @param {string} title       Título de la página (se le añade la marca).
 * @param {string} description Descripción para buscadores y previews.
 * @param {string} [path]      Ruta relativa para el canonical (ej: "/Productos").
 * @param {string} [image]     URL absoluta de la imagen para redes.
 */
const SEO = ({ title, description, path = '', image = DEFAULT_IMAGE }) => {
  const fullTitle = `${title} | Valinor Ludoteca Cartago`;
  const canonical = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Valinor Ludoteca Cartago" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="es_CR" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;
