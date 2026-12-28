import { supportCopy } from './support-copy.js';
import { launchCopy } from './launch-copy.js';
export const defaultLocale = 'es';
export const supportedLocales = ['es', 'en', 'ru', 'pt-BR'];

// Change this single value when the site moves to its custom domain.
const publicSiteUrl = 'https://aphidex.byteshark.app/';

const screenshotFiles = [
  'IMG_20260428_231511.jpg',
  'IMG_20260428_231525.jpg',
  'IMG_20260428_231537.jpg',
];

const localizedContent = {
  es: {
    navigation: [
      { label: 'Funciones', section: 'features' },
      { label: 'Plataformas', section: 'platforms' },
      { label: 'Capturas', section: 'screenshots' },
      { label: 'Privacidad', page: 'privacy' },
    ],
    footer: {
      tagline: 'Companion app no oficial creada por ByteShark',
      links: {
        byteShark: 'ByteShark',
        privacy: 'Politica de privacidad',
        googlePlay: 'Google Play',
        appStore: 'App Store',
      },
    },
    ui: {
      skipToContent: 'Saltar al contenido',
      homeAria: 'Inicio de Aphidex',
      languageLabel: 'Idioma',
      menuLabel: 'Abrir navegacion',
      closeMenuLabel: 'Cerrar navegacion',
      menuPanelTitle: 'Menu',
      mobileHeaderCta: 'Descargar',
      localeLabels: {
        es: 'ES',
        en: 'EN',
        ru: 'RU',
        'pt-BR': 'PT',
      },
    },
    home: {
      seo: {
        title: 'Aphidex | Guía de Grounded y mapa de Grounded 2',
        description:
          'Guía no oficial de Grounded y Grounded 2: consulta criaturas, puntos débiles y equipo, y explora el mapa de Grounded 2. Para Android y iOS.',
      },
      hero: {
        eyebrow: 'COMPANION APP PARA GROUNDED Y GROUNDED 2',
        title: 'Aphidex',
        description: 'Companion app para Grounded y Grounded 2.',
        subtext:
          'Consulta criaturas, debilidades, resistencias, ataques, comportamiento y datos utiles para jugar mejor.',
        primaryCta: 'Descargar en Google Play',
        secondaryCta: 'Descargar en App Store',
        storeNote: 'Disponible para Android e iOS.',
        badges: ['Android', 'iOS', 'Offline guide', 'ByteShark'],
        sideTitle: 'Referencia rapida para sobrevivir mejor',
        sideBody:
          'Aphidex concentra informacion de combate, filtros por juego y datos de criaturas en una app ligera pensada para consultar en segundos.',
      },
      features: {
        title: 'Funciones',
        intro:
          'La landing se enfoca en lo que el producto resuelve para jugadores que quieren menos busqueda externa y respuestas mas rapidas.',
        items: [
          {
            icon: 'pest_control',
            title: 'Guia de criaturas',
            body: 'Consulta enemigos clave, variantes y referencias utiles para planear mejor cada combate.',
          },
          {
            icon: 'shield',
            title: 'Debilidades y resistencias',
            body: 'Revisa rapido que dano funciona mejor y que tipos conviene evitar antes de pelear.',
          },
          {
            icon: 'ads_click',
            title: 'Ataques y puntos debiles',
            body: 'Ubica ataques relevantes, elementos peligrosos y puntos debiles para optimizar tu estrategia.',
          },
          {
            icon: 'filter_alt',
            title: 'Filtros por juego',
            body: 'Separa contenido de Grounded y Grounded 2 para llegar mas rapido a la informacion correcta.',
          },
          {
            icon: 'trophy',
            title: 'Compatibilidad doble',
            body: 'Pensada para acompanar tanto contenido actual como la evolucion del universo de Grounded 2.',
          },
          {
            icon: 'bolt',
            title: 'Interfaz rapida y ligera',
            body: 'Una experiencia agil, movil y clara para consultar datos utiles sin friccion.',
          },
        ],
      },
      platforms: {
        title: 'Plataformas',
        intro:
          'Aphidex esta disponible como companion app movil para que la referencia vaya contigo mientras juegas.',
        items: [
          {
            icon: 'android',
            title: 'Android',
            body: 'Disponible para descargar desde Google Play con actualizaciones del producto publicado.',
          },
          {
            icon: 'phone_iphone',
            title: 'iOS',
            body: 'Disponible en App Store para llevar la misma guia a iPhone y mantener la experiencia consistente.',
          },
        ],
        compatibilityTitle: 'Compatible con Grounded y Grounded 2',
        compatibilityBody:
          'La estructura del contenido y los filtros de la app estan pensados para convivir con ambos juegos sin mezclar referencias.',
      },
      metrics: {
        title: 'Confianza',
        intro: 'Estas metricas quedan editables desde configuracion para ajustar la landing conforme crece la app.',
        items: [
          {
            value: '800+',
            label: 'Descargas',
            body: 'Umbral público de descargas en Google Play.',
          },
          {
            value: 'Varios',
            label: 'Paises',
            body: 'Disponible para jugadores en varios paises a traves de las tiendas moviles.',
          },
          {
            value: '4.2+',
            label: 'Calificacion',
            body: 'Espacio listo para mostrar la calificacion aproximada de la app.',
          },
        ],
      },
      screenshots: {
        title: 'Capturas',
        intro: 'La pagina queda preparada para screenshots reales de la app y puede mostrar placeholders si hicieran falta.',
        items: [
          {
            alt: 'Pantalla principal de Aphidex con busqueda y filtros.',
            caption: 'Busqueda y filtros para encontrar criaturas rapido.',
          },
          {
            alt: 'Pantalla de detalle de criatura con debilidades y vida.',
            caption: 'Debilidades, resistencias y detalles de combate en una sola vista.',
          },
          {
            alt: 'Pantalla de efectos y referencias utiles de Aphidex.',
            caption: 'Datos utiles para decidir mejor sin abrir varias guias.',
          },
        ],
      },
      languages: {
        title: 'Idiomas',
        intro: 'La app ya contempla una experiencia multilenguaje para una comunidad mas amplia.',
        items: [
          {
            label: 'Espanol',
            body: 'Interfaz y contenido accesibles para jugadores hispanohablantes.',
          },
          {
            label: 'Ingles',
            body: 'Soporte en ingles para ampliar el alcance internacional del companion app.',
          },
          {
            label: 'Ruso',
            body: 'Idioma adicional dentro de la app para cubrir otra parte activa de la comunidad.',
          },
        ],
      },
      legal: {
        title: 'Aclaracion legal',
        body:
          'Aphidex es una app companion no oficial creada por ByteShark. Grounded y sus marcas pertenecen a sus respectivos propietarios.',
      },
    },
    privacy: {
      seo: {
        title: 'Politica de privacidad | Aphidex',
        description:
          'Politica de privacidad de la landing y companion app Aphidex publicada por ByteShark.',
      },
      hero: {
        eyebrow: 'PRIVACIDAD',
        title: 'Politica de privacidad',
        intro:
          'Esta pagina resume como se maneja la informacion relacionada con la landing de Aphidex y con el producto publicado en tiendas.',
        updatedLabel: 'Ultima actualizacion',
        updatedValue: '14 de junio de 2026',
      },
      sections: [
        {
          title: 'Informacion general',
          body:
            'Aphidex es una app companion no oficial creada por ByteShark. La landing publica informacion del producto y enlaces a sus tiendas oficiales.',
        },
        {
          title: 'Datos que puede involucrar el producto',
          body:
            'La app no requiere crear una cuenta propia de Aphidex. Dependiendo de la plataforma, la descarga, compra, anuncios, diagnosticos o metricas pueden involucrar servicios operados por Google Play, App Store u otros proveedores de infraestructura.',
        },
        {
          title: 'Proveedores externos',
          body:
            'Cuando uses Google Play, App Store, redes publicitarias o servicios de terceros vinculados al producto, esos proveedores pueden procesar datos bajo sus propias politicas de privacidad. Aphidex enlaza a esos ecosistemas, pero no reemplaza sus terminos ni controles.',
        },
        {
          title: 'Landing y enlaces',
          body:
            'La landing no solicita registro ni formularios obligatorios. Puede incluir enlaces externos a tiendas, la web principal de ByteShark y canales de contacto.',
        },
        {
          title: 'Cambios a esta politica',
          body:
            'Esta politica puede actualizarse conforme cambien las funciones del producto, las integraciones o los requisitos de publicacion en tiendas.',
        },
      ],
      contact: {
        title: 'Contacto',
        body: 'Si necesitas solicitar una aclaracion sobre privacidad o publicacion del producto, puedes escribir a ByteShark.',
      },
    },
  },
  en: {
    navigation: [
      { label: 'Features', section: 'features' },
      { label: 'Platforms', section: 'platforms' },
      { label: 'Screenshots', section: 'screenshots' },
      { label: 'Privacy', page: 'privacy' },
    ],
    footer: {
      tagline: 'Unofficial companion app created by ByteShark',
      links: {
        byteShark: 'ByteShark',
        privacy: 'Privacy Policy',
        googlePlay: 'Google Play',
        appStore: 'App Store',
      },
    },
    ui: {
      skipToContent: 'Skip to content',
      homeAria: 'Aphidex home',
      languageLabel: 'Language',
      menuLabel: 'Open navigation',
      closeMenuLabel: 'Close navigation',
      menuPanelTitle: 'Menu',
      mobileHeaderCta: 'Download',
      localeLabels: {
        es: 'ES',
        en: 'EN',
        ru: 'RU',
        'pt-BR': 'PT',
      },
    },
    home: {
      seo: {
        title: 'Aphidex | Grounded Guide and Grounded 2 Map',
        description:
          'Unofficial companion for Grounded and Grounded 2. Look up creatures, weak points and gear, and explore the Grounded 2 map on Android and iOS.',
      },
      hero: {
        eyebrow: 'COMPANION APP FOR GROUNDED AND GROUNDED 2',
        title: 'Aphidex',
        description: 'Companion app for Grounded and Grounded 2.',
        subtext:
          'Browse creatures, weaknesses, resistances, attacks, behavior and useful data to play better.',
        primaryCta: 'Download on Google Play',
        secondaryCta: 'Download on the App Store',
        storeNote: 'Available on Android and iOS.',
        badges: ['Android', 'iOS', 'Offline guide', 'ByteShark'],
        sideTitle: 'A faster way to check combat data',
        sideBody:
          'Aphidex brings creature data, game filters and useful references into one lightweight app built for quick in-session lookups.',
      },
      features: {
        title: 'Features',
        intro:
          'The landing focuses on the product value for players who want less external searching and faster answers.',
        items: [
          {
            icon: 'pest_control',
            title: 'Creature guide',
            body: 'Check key enemies, variants and useful references before difficult encounters.',
          },
          {
            icon: 'shield',
            title: 'Weaknesses and resistances',
            body: 'See which damage types work best and which ones are worth avoiding before a fight.',
          },
          {
            icon: 'ads_click',
            title: 'Attacks and weak points',
            body: 'Spot important attacks, dangerous effects and weak points so you can plan smarter.',
          },
          {
            icon: 'filter_alt',
            title: 'Game filters',
            body: 'Separate Grounded and Grounded 2 content so you reach the right information faster.',
          },
          {
            icon: 'trophy',
            title: 'Dual compatibility',
            body: 'Built to support both current Grounded content and the growing scope of Grounded 2.',
          },
          {
            icon: 'bolt',
            title: 'Fast, lightweight UI',
            body: 'A clear mobile experience designed to surface useful data without friction.',
          },
        ],
      },
      platforms: {
        title: 'Platforms',
        intro:
          'Aphidex ships as a mobile companion app so the reference stays with you while you play.',
        items: [
          {
            icon: 'android',
            title: 'Android',
            body: 'Available through Google Play with updates tied to the shipped product.',
          },
          {
            icon: 'phone_iphone',
            title: 'iOS',
            body: 'Available on the App Store to carry the same guide onto iPhone with a consistent experience.',
          },
        ],
        compatibilityTitle: 'Built for Grounded and Grounded 2',
        compatibilityBody:
          'The content structure and filters are prepared to support both games without mixing references.',
      },
      metrics: {
        title: 'Trust',
        intro: 'These metrics stay editable from config so the landing can evolve with the product.',
        items: [
          {
            value: '800+',
            label: 'Downloads',
            body: 'Public download milestone on Google Play.',
          },
          {
            value: 'Multi',
            label: 'Countries',
            body: 'Available to players across multiple countries through the mobile stores.',
          },
          {
            value: '4.2+',
            label: 'Rating',
            body: 'Ready to display the app approximate rating as the stores evolve.',
          },
        ],
      },
      screenshots: {
        title: 'Screenshots',
        intro: 'The page is ready for real app screenshots and can fall back to placeholders if needed.',
        items: [
          {
            alt: 'Aphidex main screen with search and filters.',
            caption: 'Search and filter creatures fast.',
          },
          {
            alt: 'Aphidex creature detail screen with weaknesses and health.',
            caption: 'Weaknesses, resistances and combat data in one view.',
          },
          {
            alt: 'Aphidex effects reference screen.',
            caption: 'Useful details for smarter decisions without multiple guides.',
          },
        ],
      },
      languages: {
        title: 'Languages',
        intro: 'The app already supports a multilingual experience for a wider community.',
        items: [
          {
            label: 'Spanish',
            body: 'Localized UI and content for Spanish-speaking players.',
          },
          {
            label: 'English',
            body: 'English support to broaden the reach of the companion app.',
          },
          {
            label: 'Russian',
            body: 'Additional in-app language coverage for another active part of the community.',
          },
        ],
      },
      legal: {
        title: 'Legal note',
        body:
          'Aphidex is an unofficial companion app created by ByteShark. Grounded and related trademarks belong to their respective owners.',
      },
    },
    privacy: {
      seo: {
        title: 'Privacy Policy | Aphidex',
        description:
          'Privacy policy for the Aphidex landing page and companion app published by ByteShark.',
      },
      hero: {
        eyebrow: 'PRIVACY',
        title: 'Privacy Policy',
        intro:
          'This page summarizes how information is handled around the Aphidex landing page and the product published in app stores.',
        updatedLabel: 'Last updated',
        updatedValue: 'June 14, 2026',
      },
      sections: [
        {
          title: 'General information',
          body:
            'Aphidex is an unofficial companion app created by ByteShark. The landing page presents product information and links to its official store listings.',
        },
        {
          title: 'Data the product may involve',
          body:
            'The app does not require a dedicated Aphidex account. Depending on the platform, downloads, purchases, ads, diagnostics or product metrics may involve services operated by Google Play, the App Store or other infrastructure providers.',
        },
        {
          title: 'Third-party providers',
          body:
            'When you use Google Play, the App Store, ad networks or other linked services, those providers may process data under their own privacy policies. Aphidex can link into those ecosystems but does not replace their terms or controls.',
        },
        {
          title: 'Landing page and links',
          body:
            'The landing page does not require registration or mandatory forms. It may contain external links to store listings, the main ByteShark website and contact channels.',
        },
        {
          title: 'Policy updates',
          body:
            'This policy may change as product features, integrations or store publication requirements evolve.',
        },
      ],
      contact: {
        title: 'Contact',
        body: 'If you need a privacy or publication clarification, you can contact ByteShark directly.',
      },
    },
  },
};

// Public storefront excerpts, dated November 2026. Keep original language and source links.
const communityReviews = [
  { quote: 'very useful for grounded players instead of having to pull out the peep.r', author: 'Spencer Hand', store: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.byteshark.aphidex&hl=en_US' },
  { quote: 'I love how it shows the creature weaknesses.', author: 'Grounded Two nerd', store: 'App Store · US', url: 'https://apps.apple.com/us/app/aphidex-grounded-2-guide/id6766727089' },
  { quote: 'it 100% helps you where to attack at & what to use', author: 'ToniestBulb1651', store: 'App Store · US', url: 'https://apps.apple.com/us/app/aphidex-grounded-2-guide/id6766727089' },
];
for (const locale of ['es', 'en']) {
  localizedContent[locale].home.community = { items: communityReviews };
}

// Only the product home is updated here. Privacy and support retain their
// existing copy and routes.
for (const locale of supportedLocales) {
  const copy = launchCopy[locale];
  const base = localizedContent[locale] ?? structuredClone(localizedContent.en);
  localizedContent[locale] = base;
  const home = base.home;
  home.seo = { ...home.seo, title: copy.seo[0], description: copy.seo[1] };
  const [eyebrow, description, subtext, storeNote, sideTitle, sideBody] = copy.hero;
  Object.assign(home.hero, {
    eyebrow, description, subtext, storeNote, sideTitle, sideBody,
    badges: ['Grounded 1 & 2', 'ES / EN / RU / PT-BR'],
  });
  const [title, intro, items] = copy.features;
  home.features = { title, intro, items: items.map(([icon, title, body]) => ({ icon, title, body })) };
  home.languages = {
    title: copy.languages[0], intro: copy.languages[1],
    items: copy.languages[2].map(label => ({ label })),
  };
  const [platformTitle, platformIntro, android, ios, compatibilityTitle, compatibilityBody] = copy.platform;
  home.platforms = {
    title: platformTitle, intro: platformIntro, compatibilityTitle, compatibilityBody,
    items: [{ icon: 'android', title: 'Android', body: android }, { icon: 'phone_iphone', title: 'iOS', body: ios }],
  };
  home.screenshots = {
    title: copy.screenshots[0], intro: copy.screenshots[1],
    items: copy.screenshots.slice(2).map(caption => ({ alt: caption, caption })),
  };
  home.legal = { title: copy.legal[0], body: copy.legal[1] };
  home.update = { title: copy.update[0], body: copy.update[1] };
  home.faq = { title: copy.faq[0], items: copy.faq[1] };
  const reviewLabels = {
    es: ['Lo que dicen los jugadores', 'Extractos de reseñas públicas en su idioma original.'],
    en: ['What players say', 'Excerpts from public reviews in their original language.'],
    ru: ['Отзывы игроков', 'Фрагменты публичных отзывов на языке оригинала.'],
    'pt-BR': ['O que dizem os jogadores', 'Trechos de avaliações públicas no idioma original.'],
  };
  home.community = { ...home.community, title: reviewLabels[locale][0], intro: reviewLabels[locale][1] };
  const storeLabels = {
    es: ['Descargar en Google Play', 'Descargar en App Store'],
    en: ['Download on Google Play', 'Download on the App Store'],
    ru: ['Скачать в Google Play', 'Скачать в App Store'],
    'pt-BR': ['Baixar no Google Play', 'Baixar na App Store'],
  };
  [home.hero.primaryCta, home.hero.secondaryCta] = storeLabels[locale];
  const [metricTitle, metricIntro, installs, installsBody, games, gamesBody, languages, languagesBody] = copy.metrics;
  home.metrics = {
    title: metricTitle, intro: metricIntro,
    items: [
      { value: '3,000+', label: installs, body: installsBody },
      { value: '2', label: games, body: gamesBody },
      { value: '4', label: languages, body: languagesBody },
    ],
  };
}

export function homeUrl(locale = defaultLocale) {
  const segment = ({ es: '', en: 'en/', ru: 'ru/', 'pt-BR': 'pt-br/' })[locale] ?? '';
  return new URL(segment, publicSiteUrl).toString();
}

function buildPaths(pageKey, locale = defaultLocale) {
  const isHome = pageKey === 'home';
  const localizedHome = isHome && locale !== defaultLocale;
  const sectionPrefix = isHome ? '#' : '../#';
  const rootPrefix = isHome && !localizedHome ? './' : '../';

  return {
    homeHref: isHome ? '#home' : '../',
    privacyHref: pageKey === 'privacy' ? './' : `${rootPrefix}privacy/`,
    supportHref: `${rootPrefix}soporte/`,
    helpHref: `${rootPrefix}apoyo/`,
    localeHrefs: Object.fromEntries(supportedLocales.map(key => [
      key, `${rootPrefix}${({ es: '', en: 'en/', ru: 'ru/', 'pt-BR': 'pt-br/' })[key]}`,
    ])),
    downloadHref: `${sectionPrefix}downloads`,
    sectionHrefs: {
      features: `${sectionPrefix}features`,
      platforms: `${sectionPrefix}platforms`,
      metrics: `${sectionPrefix}metrics`,
      screenshots: `${sectionPrefix}screenshots`,
      languages: `${sectionPrefix}languages`,
      legal: `${sectionPrefix}legal`,
    },
    assetBase: `${rootPrefix}assets`,
  };
}

function buildAssets(pageKey, locale) {
  const { assetBase } = buildPaths(pageKey, locale);

  return {
    logoIcon: `${assetBase}/images/Aphidex_logo.webp`,
    ogImage: `${assetBase}/images/project-aphidex.webp`,
    playBadge: `${assetBase}/google-play-badge.svg`,
    appStoreBadge: `${assetBase}/app-store-badge.svg`,
    screenshots: screenshotFiles.map((file) => `${assetBase}/aphidex/${file}`),
  };
}

export const siteConfig = {
  defaultLocale,
  supportedLocales,
  year: 2026,
  brand: {
    name: 'Aphidex',
    owner: 'ByteShark',
    parentName: 'ByteShark',
    parentUrl: 'https://byteshark.app/',
    slogan: 'Companion app for Grounded and Grounded 2',
  },
  seo: {
    siteUrl: publicSiteUrl,
    defaultOgImagePath: 'assets/images/aphidex-social.jpg',
    pages: {
      home: {
        path: '',
        ogImagePath: 'assets/images/aphidex-social.jpg',
        twitterCard: 'summary',
        ogType: 'website',
      },
      support: { path: 'soporte/', ogImagePath: 'assets/images/aphidex-social.jpg', twitterCard: 'summary', ogType: 'website' },
      help: { path: 'apoyo/', ogImagePath: 'assets/images/aphidex-social.jpg', twitterCard: 'summary', ogType: 'website' },
      privacy: {
        path: 'privacy/',
        ogImagePath: 'assets/images/aphidex-social.jpg',
        twitterCard: 'summary',
        ogType: 'article',
      },
    },
  },
  links: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.byteshark.aphidex&hl=es_419',
    appStore: 'https://apps.apple.com/mx/app/aphidex/id6766727089',
    byteSharkHome: 'https://byteshark.app/',
    email: 'mailto:soporte@byteshark.app',
    emailAddress: 'soporte@byteshark.app',
    issues: 'https://github.com/ByteShark-dev/aphidex/issues',
    repository: 'https://github.com/ByteShark-dev/aphidex',
    kofi: 'https://ko-fi.com/bytesharkdev',
  },
  socialLinks: [
    'https://byteshark.app/',
    'https://play.google.com/store/apps/details?id=com.byteshark.aphidex&hl=es_419',
    'https://apps.apple.com/mx/app/aphidex/id6766727089',
  ],
  localizedContent,
};

const staticLocaleByPage = {
  home: 'es',
  privacy: 'es',
  support: 'es',
  help: 'es',
};

function getActiveLocale(locale, pageKey) {
  if (pageKey === 'support' || pageKey === 'help') return supportCopy[locale] ? locale : defaultLocale;
  if (pageKey === 'privacy' && !['es', 'en'].includes(locale)) return defaultLocale;
  return localizedContent[locale] ? locale : defaultLocale;
}

function getLocalizedPage(copy, pageKey, assets) {
  if (pageKey !== 'home') {
    return copy[pageKey];
  }

  return {
    ...copy.home,
    screenshots: {
      ...copy.home.screenshots,
      items: copy.home.screenshots.items.map((item, index) => ({
        ...item,
        src: assets.screenshots[index] ?? assets.ogImage,
      })),
    },
  };
}

export function getStaticLocale(pageKey) {
  return staticLocaleByPage[pageKey] ?? defaultLocale;
}

export function getPageSeo(pageKey, locale = defaultLocale) {
  const activeLocale = getActiveLocale(locale, pageKey);
  const pageCopy = (pageKey === 'support' || pageKey === 'help')
    ? supportCopy[activeLocale][pageKey] : localizedContent[activeLocale][pageKey];
  const pageSeo = siteConfig.seo.pages[pageKey];
  const pageUrl = pageKey === 'home' ? homeUrl(activeLocale)
    : new URL(pageSeo.path, siteConfig.seo.siteUrl).toString();

  return {
    ...pageSeo,
    ...pageCopy.seo,
    siteUrl: siteConfig.seo.siteUrl,
    pageUrl,
    ogImagePath: pageCopy.seo.ogImagePath ?? pageSeo.ogImagePath ?? siteConfig.seo.defaultOgImagePath,
  };
}

export function getPageStructuredData(pageKey, locale = defaultLocale) {
  const activeLocale = getActiveLocale(locale, pageKey);
  const content = getPageContent(pageKey, activeLocale);
  const { brand, links, seo } = content;
  const organization = {
    '@type': 'Organization',
    '@id': `${brand.parentUrl}#organization`,
    name: brand.owner,
    url: brand.parentUrl,
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${siteConfig.seo.siteUrl}#website`,
    publisher: { '@id': organization['@id'] },
    name: brand.name,
    url: siteConfig.seo.siteUrl,
    inLanguage: activeLocale,
    description: pageKey === 'home' ? localizedContent[activeLocale].home.seo.description
      : activeLocale === 'es'
        ? 'Consulta criaturas y puntos débiles de ambos juegos. En Grounded 2, explora el mapa interactivo y compara armas para tu próximo combate.'
        : 'Look up creatures and weak points in both games. In Grounded 2, use the interactive map and compare weapons for your next fight.',
  };
  const webPage = {
    '@type': 'WebPage',
    '@id': `${seo.pageUrl}#webpage`,
    ...(pageKey === 'home' ? { mainEntity: { '@id': `${siteConfig.seo.siteUrl}#application` } } : {}),
    name: seo.title,
    url: seo.pageUrl,
    description: seo.description,
    inLanguage: activeLocale,
    isPartOf: {
      '@type': 'WebSite',
      name: brand.name,
      url: siteConfig.seo.siteUrl,
    },
  };

  if (pageKey !== 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [organization, website, webPage],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      website,
      webPage,
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteConfig.seo.siteUrl}#application`,
        name: brand.name,
        operatingSystem: 'Android, iOS',
        applicationCategory: 'GameApplication',
        url: seo.pageUrl,
        downloadUrl: links.googlePlay,
        image: new URL(seo.ogImagePath, seo.siteUrl).toString(),
        sameAs: [links.googlePlay, links.appStore],
        author: { '@id': organization['@id'] },
        publisher: { '@id': organization['@id'] },
        description: (localizedContent[activeLocale] ?? localizedContent.en).home.seo.description,
        inLanguage: supportedLocales,
        featureList: content.page.features.items.map(item => item.title),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${seo.pageUrl}#faq`,
        inLanguage: activeLocale,
        mainEntity: content.page.faq.items.map(([name, answer]) => ({
          '@type': 'Question', name,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

export function getPageContent(pageKey, locale = defaultLocale) {
  const activeLocale = getActiveLocale(locale, pageKey);
  const isSupportPage = pageKey === 'support' || pageKey === 'help';
  const base = localizedContent[activeLocale] ?? localizedContent.en;
  const copy = isSupportPage ? { ...base, [pageKey]: supportCopy[activeLocale][pageKey] } : base;
  const launch = pageKey === 'home' ? launchCopy[activeLocale] : null;
  const launchUi = launch?.ui;
  const labels = supportCopy[activeLocale]?.labels ?? supportCopy.es.labels;
  const navigation = [
    ...base.navigation.map((item, i) => launch
      ? { ...item, label: launch.nav[i] }
      : isSupportPage ? { ...item, label: supportCopy[activeLocale].nav[i] } : item),
    { label: labels[1], page: 'support' },
    ...(pageKey === 'support' ? [] : [{ label: labels[0], page: 'help' }]),
  ];
  const paths = buildPaths(pageKey, activeLocale);
  const assets = buildAssets(pageKey, activeLocale);

  return {
    ...siteConfig,
    brand: {
      ...siteConfig.brand,
      slogan: copy.footer.tagline,
    },
    locale: activeLocale,
    navigation,
    supportedLocales: isSupportPage ? Object.keys(supportCopy) : pageKey === 'privacy' ? ['es', 'en'] : supportedLocales,
    footer: {
      copyright: `Copyright ${siteConfig.year} ByteShark.`,
      ...copy.footer,
      ...(launch ? { tagline: launch.footer[0], links: { ...copy.footer.links, privacy: launch.footer[1] } } : {}),
      ...(isSupportPage && supportCopy[activeLocale].footer ? {
        tagline: supportCopy[activeLocale].footer.tagline,
        links: { ...copy.footer.links, privacy: supportCopy[activeLocale].footer.privacy },
      } : {}),
    },
    ui: { ...copy.ui, ...(launchUi ? {
      skipToContent: launchUi[0], homeAria: launchUi[1], languageLabel: launchUi[2],
      menuLabel: launchUi[3], closeMenuLabel: launchUi[4], menuPanelTitle: launchUi[5], mobileHeaderCta: launchUi[6],
    } : {}), ...(isSupportPage ? supportCopy[activeLocale].ui : {}),
      localeLabels: { ...copy.ui.localeLabels, ru: 'RU', 'pt-BR': 'PT' } },
    links: {
      ...siteConfig.links,
    },
    assets,
    paths,
    seo: getPageSeo(pageKey, activeLocale),
    pageKey,
    page: getLocalizedPage(copy, pageKey, assets),
  };
}
