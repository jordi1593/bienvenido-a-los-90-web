// Páginas de tema (/temas/): landings con texto propio para las búsquedas
// genéricas ("grunge", "britpop", "rock alternativo", "radio musical",
// "podcast musical"). Cada una enlaza a las etiquetas y a episodios reales.

import fs from "fs";
import path from "path";

const SITE_URL = process.env.SITE_URL || "https://bienvenidoalos90.com";
const TEMAS_DIR = "temas";

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function labelSlug(label) {
  return label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function fechaLarga(iso) {
  return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

const TEMAS = [
  {
    slug: "grunge",
    nombre: "Grunge",
    title: "Grunge: qué es, bandas clave y podcast | Bienvenido a los 90",
    description: "Qué fue el grunge de Seattle, sus bandas clave y los episodios del podcast Bienvenido a los 90 sobre Nirvana, Pearl Jam, Soundgarden y Alice in Chains.",
    h1: "Grunge: qué fue y cómo lo cuenta Bienvenido a los 90",
    labels: ["grunge"],
    tags: ["grunge", "nirvana", "pearl-jam", "soundgarden", "alice-in-chains", "mudhoney", "kurt-cobain", "chris-cornell", "eddie-vedder", "dave-grohl", "in-utero", "dookie"],
    intro: [
      "El grunge es el rock que salió de Seattle a finales de los años 80 y que en 1991 cambió la industria musical. Mezcla el punk de bandas como Black Flag o Melvins con el peso del heavy metal de Black Sabbath y Led Zeppelin. Guitarras sucias, letras sobre la incomodidad y una estética de ropa de segunda mano.",
      "Su momento clave es Nevermind de Nirvana, publicado el 24 de septiembre de 1991. Antes habían llegado Bleach (1989), Ten de Pearl Jam y Badmotorfinger de Soundgarden. Después, Dirt de Alice in Chains (1992), In Utero (1993) y el Unplugged de Nirvana para la MTV, grabado en noviembre de 1993.",
    ],
    sections: [
      {
        h2: "Las bandas clave del grunge",
        ps: [
          "Nirvana abrió la puerta, pero el género se entiende con más nombres: Pearl Jam, Soundgarden, Alice in Chains, Mudhoney, Screaming Trees, Tad, Mother Love Bone y Green River, la banda que precede a Pearl Jam y Mudhoney. El sello Sub Pop, nacido en Seattle en 1986, publicó los primeros discos de casi todos ellos.",
          "La muerte de Kurt Cobain el 5 de abril de 1994 cerró la primera etapa. Layne Staley, voz de Alice in Chains, murió en 2002, y Chris Cornell, de Soundgarden, en 2017. Pearl Jam sigue en activo.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué es el grunge?", a: "Es un subgénero del rock alternativo que nació en Seattle (Estados Unidos) a finales de los años 80. Une el punk, el heavy metal y el indie, y se hizo mundialmente famoso en 1991 con Nevermind de Nirvana." },
      { q: "¿Cuáles son las cuatro grandes bandas del grunge?", a: "Nirvana, Pearl Jam, Soundgarden y Alice in Chains. Junto a ellas, Mudhoney y Screaming Trees son otros nombres esenciales del género." },
      { q: "¿Qué episodio escuchar primero sobre grunge?", a: "Esta página lista los episodios más recientes del podcast dedicados al grunge. Si empiezas, busca los especiales sobre Nevermind, Ten o Superunknown: están en la lista y en la página de la etiqueta Grunge." },
    ],
  },
  {
    slug: "britpop",
    nombre: "Britpop",
    title: "Britpop: qué es, bandas y podcast | Bienvenido a los 90",
    description: "Qué fue el britpop, sus bandas (Blur, Oasis, Pulp, Suede, Supergrass) y los episodios de Bienvenido a los 90 sobre el género y el rock británico de los 90.",
    h1: "Britpop: el rock británico que paró al grunge",
    labels: ["britpop", "brit pop"],
    tags: ["brit-pop", "blur", "oasis", "pulp", "suede", "supergrass", "the-verve", "placebo", "manic-street-preachers", "liam-gallagher", "noel-gallagher", "radiohead"],
    intro: [
      "El britpop es el movimiento de pop y rock británico que nació a principios de los años 90 como reacción al grunge y al rock de Seattle. Mira hacia atrás, a los Beatles, los Kinks, The Jam y The Smiths, y al sonido de Mánchester de finales de los 80.",
      "Suede abrió camino en 1992 con el single The Drowners y su primer disco en 1993. Después llegaron Parklife de Blur (1994), Definitely Maybe de Oasis (1994), His 'n' Hers de Pulp (1994) y I Should Coco de Supergrass (1995).",
    ],
    sections: [
      {
        h2: "Blur contra Oasis: la batalla del britpop",
        ps: [
          "En agosto de 1995 los dos grupos publicaron single el mismo día: Country House (Blur) y Roll With It (Oasis). Blur llegó antes al número uno en Reino Unido. El episodio se conoce como la batalla del britpop y resume la rivalidad entre el sur de Inglaterra y Mánchester.",
          "El pico del género coincide con la idea de Cool Britannia y con la llegada al gobierno del Labour de Tony Blair en 1997. Ese mismo año The Verve publica Urban Hymns y Oasis, Be Here Now. A partir de 1998 el sonido pierde fuerza y el género se diluye.",
        ],
      },
      {
        h2: "Otras bandas del britpop",
        ps: [
          "Elastica, Sleeper, Echobelly, Menswear, Ocean Colour Scene, Dodgy, The Bluetones y Kula Shaker compartieron los festivales de la época. También se asocian al movimiento bandas vecinas como Radiohead, Placebo o Manic Street Preachers, aunque su sonido va por otros caminos.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué es el britpop?", a: "Es un género de pop y rock británico surgido en la primera mitad de los años 90. Toma influencias de los grupos británicos de los 60 y 70 y se caracteriza por estribillos melódicos y letras sobre la vida cotidiana en Reino Unido." },
      { q: "¿Qué diferencia hay entre el britpop y el grunge?", a: "El grunge viene de Seattle, es más oscuro y usa guitarras distorsionadas con poco espacio para la melodía pop. El britpop nace en Reino Unido, mira al pop clásico y busca canciones radiables." },
      { q: "¿Cuáles son las bandas más famosas del britpop?", a: "Oasis, Blur, Pulp, Suede y Supergrass son las más conocidas. En un segundo plano estarían Elastica, Sleeper, Ocean Colour Scene, The Bluetones y Kula Shaker." },
    ],
  },
  {
    slug: "rock-alternativo",
    nombre: "Rock alternativo y música alternativa",
    title: "Rock alternativo y música alternativa | Bienvenido a los 90",
    description: "Qué es el rock alternativo y la música alternativa, sus raíces (R.E.M., Sonic Youth, Pixies), los subgéneros y los episodios del podcast Bienvenido a los 90.",
    h1: "Rock alternativo y música alternativa: una guía con podcast",
    labels: ["alternativa", "musica alternativa", "indie", "grunge", "britpop", "brit pop", "rock alternativo", "alternativas", "no alternative", "indie rock"],
    tags: ["alternativa", "grunge", "brit-pop", "indie", "sonic-youth", "pixies", "rem", "los-planetas", "extremo-duro", "dover", "smashing-pumpkins", "radiohead"],
    intro: [
      "Música alternativa y rock alternativo son dos nombres para la misma idea: música hecha al margen de los grandes sellos, que a principios de los 90 dejó de ser minoritaria. El término nació en Estados Unidos en los años 80 y agrupaba todo lo que no encajaba en el pop comercial ni en el rock de estadios.",
      "Sus raíces están en el punk de finales de los 70, Velvet Underground, The Stooges y el hardcore. En los 80, grupos como R.E.M., Sonic Youth, Pixies, Hüsker Dü, Dinosaur Jr. y Jane's Addiction construyen el camino. Daydream Nation (1988) y Doolittle (1989) son discos de referencia.",
    ],
    sections: [
      {
        h2: "Los subgéneros del rock alternativo",
        ps: [
          "Dentro del rock alternativo caben muchos estilos: grunge (Seattle), britpop (Reino Unido), indie rock, noise rock, shoegaze (My Bloody Valentine, Slowdive), post-rock, emo y math rock. Todos comparten una forma de trabajar con sellos independientes y circuitos propios antes de dar el salto a las listas.",
          "En 1991 confluyen dos cosas: Nevermind entra en el número uno de Estados Unidos y Lollapalooza crea un circuito de festivales para el género. A partir de ahí el rock alternativo deja de ser underground. Radiohead, Smashing Pumpkins, Placebo, Muse y Queens of the Stone Age son herederos directos.",
        ],
      },
      {
        h2: "Rock alternativo en español",
        ps: [
          "En España, los años 90 tienen nombres propios: Los Planetas y su etapa con Super 8 (1994) y Una semana en el motor de un autobús (1998), Extremoduro, Dover y Devil Came to Me (1997), Australian Blonde, Penélope Trip, Mercromina y Sr. Chinarro. Muchos de esos grupos citan a los mismos referentes de Seattle y de Reino Unido.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué es el rock alternativo?", a: "Es la música rock que se hace fuera de la industria principal, con sellos independientes y un público propio. El término se popularizó en los años 80 y en los 90 llegó a las listas de éxitos." },
      { q: "¿Música alternativa y rock alternativo es lo mismo?", a: "En la práctica se usan como sinónimos. Música alternativa es un término más amplio que abarca también el pop independiente, el electrónico y el hip hop underground." },
      { q: "¿Cuándo empezó el rock alternativo?", a: "A finales de los años 70 y principios de los 80, con el punk y el post-punk como punto de partida. Se consolidó a mediados de los 80 y llegó al gran público en 1991." },
    ],
  },
  {
    slug: "radio-musical",
    nombre: "Radio musical",
    title: "Radio musical: programas de música de los 90 | Bienvenido a los 90",
    description: "Qué es una radio musical, dónde se emite Bienvenido a los 90 (Radio Utopía 107,8 FM y Radio 3) y cómo escuchar los programas de música de los años 90.",
    h1: "Radio musical: de las ondas al podcast",
    labels: ["radio utopia", "radioutopia", "radio 3", "radio3", "subterfuge radio", "radio", "radio75", "maraton radio", "los conciertos de radio 3"],
    tags: ["radio-3", "los-conciertos-de-radio-3", "radio-75", "radiohead", "maraton-radio", "subterfuge-radio", "podcast-musical"],
    intro: [
      "Una radio musical es una emisora o programa dedicado a la música: discos, conciertos, entrevistas y contexto. En España, Radio 3 (Radio Nacional de España) es la referencia en cultura musical desde finales de los años 70. A su lado conviven radios libres y locales que programan rock, pop y música alternativa.",
      "Bienvenido a los 90 nació en la radio en 2012 y se emite en Radio Utopía 107,8 FM (Madrid). El programa se grabó en estudio primero y con el tiempo pasó a formato podcast, disponible en todas las plataformas. La página En Directo reúne la emisión y los programas en directo.",
    ],
    sections: [
      {
        h2: "Del programa de radio al podcast",
        ps: [
          "Escuchar música en la radio era escoger la emisora y la hora. El podcast cambia eso: cada episodio puede escucharse cuando se quiera y repetirse. Eso permite hacer programas monográficos largos, con un solo disco o un solo artista, como los especiales sobre Nirvana, Oasis o Radiohead del catálogo.",
          "Radio 3 sigue cubriendo la actualidad musical y los conciertos, y radios como Radio Utopía mantienen la programación local de rock. En paralelo, los podcasts permiten archivar todo: aquí hay más de 1.270 episodios desde 2012.",
        ],
      },
      {
        h2: "Cómo escuchar Bienvenido a los 90",
        ps: [
          "El programa se puede oír en la web, en iVoox, Spotify, Apple Podcasts, Amazon Music y YouTube. Cada episodio tiene su página con notas, datos y enlaces a las plataformas. Los episodios emitidos en radio están señalados en las etiquetas de radio.",
        ],
      },
    ],
    faq: [
      { q: "¿En qué emisora se emite Bienvenido a los 90?", a: "En Radio Utopía 107,8 FM (Madrid). El programa nació en 2012 y hoy se publica también como podcast, disponible en todas las plataformas." },
      { q: "¿Qué es una radio musical?", a: "Una emisora o programa centrado en la música, con selección de discos, novedades, conciertos y entrevistas. En España las más conocidas son Radio 3 y las radios libres locales." },
      { q: "¿Se puede escuchar la radio musical en podcast?", a: "Sí. Muchos programas de radio musical publican sus episodios como podcast, que se pueden escuchar completos y sin horario. Este programa lo hace desde 2012." },
    ],
  },
  {
    slug: "podcasts-musicales",
    nombre: "Podcasts musicales",
    title: "Podcasts musicales en español de los 90 | Bienvenido a los 90",
    description: "Cómo elegir un podcast musical y qué ofrece Bienvenido a los 90: más de 1.270 episodios en español sobre grunge, britpop, rock alternativo y música de los 90.",
    h1: "Podcasts musicales: cómo encontrar uno bueno",
    labels: ["podcast musical", "el club de los podcast musicales", "road trip podcast", "podcast"],
    tags: ["podcast-musical", "grunge", "brit-pop", "alternativa", "radio-3", "nirvana", "oasis", "pearl-jam", "radiohead"],
    intro: [
      "Un podcast musical es un programa de audio en serie dedicado a música: discos, artistas, géneros, conciertos o entrevistas. Se descarga o se escucha en streaming, episodio a episodio, sin depender de horarios de radio.",
      "Bienvenido a los 90 es un podcast en español sobre música de los años 90. Nació en 2012, lo hace Roberto Martínez y se emite en Radio Utopía 107,8 FM (Madrid). Tiene más de 1.270 episodios, con especiales monográficos, entrevistas y retrospectivas sobre grunge, britpop y rock alternativo.",
    ],
    sections: [
      {
        h2: "Cómo elegir un podcast musical",
        ps: [
          "Conviene fijarse en cuatro cosas: que el tema te interese, que el catálogo tenga profundidad, que el audio se escuche bien y que el programa se actualice. Un catálogo grande permite empezar por un especial concreto y seguir por una serie.",
          "En este podcast puedes empezar por el episodio más reciente, por una etiqueta (Nirvana, Oasis, Pearl Jam, Radiohead) o por un año concreto. La página del índice de episodios lista el catálogo completo por orden de fecha.",
        ],
      },
      {
        h2: "Dónde escuchar el podcast",
        ps: [
          "Está en iVoox, Spotify, Apple Podcasts, Amazon Music y YouTube, además de esta web. Se puede escuchar gratis, sin registro. El programa ha recibido el Premio de la Audiencia de iVoox y tiene un documental, Bienvenidos a la radio, disponible en Filmin.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué es un podcast musical?", a: "Un programa de audio en episodios dedicado a música. Puede tratar un disco, un artista, un género o una historia concreta, y se escucha cuando el oyente quiere." },
      { q: "¿Cuál es el mejor podcast musical en español sobre los 90?", a: "Bienvenido a los 90 es uno de los más extensos: más de 1.270 episodios desde 2012 sobre grunge, britpop, rock alternativo y música de los años 90, emitido en Radio Utopía y con Premio de la Audiencia de iVoox." },
      { q: "¿Cómo empiezo a escuchar Bienvenido a los 90?", a: "Elige un episodio sobre un grupo que te guste en el índice de episodios, o entra por una etiqueta como Grunge o Britpop. Cada episodio se puede oír en la web o en tu plataforma habitual." },
    ],
  },
];

function episodiosDelTema(episodes, labels) {
  const wanted = new Set(labels.map((l) => l.toLowerCase()));
  return episodes
    .filter((ep) => (ep.labels || []).some((l) => wanted.has(l.toLowerCase())))
    .sort((a, b) => new Date(b.published) - new Date(a.published));
}

function renderTema(tema, episodes, allSlugs) {
  const pageUrl = `${SITE_URL}/${TEMAS_DIR}/${tema.slug}.html`;
  const eps = episodiosDelTema(episodes, tema.labels);
  const mostrados = eps.slice(0, 30);
  const anyoIni = eps.length ? new Date(Math.min(...eps.map((e) => new Date(e.published).getTime()))).getFullYear() : null;
  const anyoFin = eps.length ? new Date(Math.max(...eps.map((e) => new Date(e.published).getTime()))).getFullYear() : null;

  const tagsValidos = tema.tags.filter((s) => allSlugs.has(s));
  const otros = TEMAS.filter((t) => t.slug !== tema.slug);

  const lista = mostrados
    .map((ep) => `        <li><a href="../episodios/${esc(ep.slug)}.html">${esc(ep.title)}</a> <span>${fechaLarga(ep.published)}</span></li>`)
    .join("\n");

  const ldArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tema.h1,
    description: tema.description,
    url: pageUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    inLanguage: "es",
    author: { "@type": "Person", name: "Roberto Martínez" },
    publisher: { "@type": "Organization", name: "Bienvenido a los 90", url: `${SITE_URL}/` },
    isPartOf: { "@type": "PodcastSeries", name: "Bienvenido a los 90", url: `${SITE_URL}/` },
  };
  const ldBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Temas", item: `${SITE_URL}/temas/` },
      { "@type": "ListItem", position: 3, name: tema.nombre, item: pageUrl },
    ],
  };
  const ldFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tema.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<script>(function(){var d=document.documentElement;d.classList.add("no-transition");var t=localStorage.getItem("theme");if(t==="dark")d.setAttribute("data-theme","dark");requestAnimationFrame(function(){d.classList.remove("no-transition");});})();</script>
<title>${esc(tema.title)}</title>
<meta name="robots" content="index, follow" />
<meta name="author" content="Roberto Martínez" />
<link rel="icon" type="image/jpeg" href="../images/b90-logo-new.jpg" media="(prefers-color-scheme: light)" />
<link rel="icon" type="image/png" href="../images/b90-logo-dark-icon.png" media="(prefers-color-scheme: dark)" />
<link rel="apple-touch-icon" href="../images/b90-logo-new.jpg" />
<meta name="description" content="${esc(tema.description)}" />
<link rel="canonical" href="${pageUrl}" />
<style>:root{--bg:#ffffff;--bg-flat:#ffffff;--text:#000000;--text-dim:#2b2b2b;--accent:#e71d57;--border:rgba(0,0,0,0.15)}[data-theme=dark]{--bg:#16131a;--bg-flat:#16131a;--text:#f5f3f6;--text-dim:#b9b2c0;--accent:#e71d57;--border:rgba(255,255,255,0.15)}*,::before,::after{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text)}.no-transition,.no-transition *{transition:none!important}</style>
<link rel="stylesheet" href="../styles.css?v=97" />
<meta property="og:type" content="article" />
<meta property="og:locale" content="es_ES" />
<meta property="og:title" content="${esc(tema.title)}" />
<meta property="og:description" content="${esc(tema.description)}" />
<meta property="og:url" content="${pageUrl}" />
<meta property="og:image" content="${SITE_URL}/images/og-home.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@Rockisroll" />
<meta name="twitter:title" content="${esc(tema.title)}" />
<meta name="twitter:description" content="${esc(tema.description)}" />
<script type="application/ld+json">${JSON.stringify(ldArticle)}</script>
<script type="application/ld+json">${JSON.stringify(ldBreadcrumb)}</script>
<script type="application/ld+json">${JSON.stringify(ldFaq)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-WJZVM17KEQ"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-WJZVM17KEQ");</script>
</head>
<body>
  <nav class="topnav">
    <div class="container topnav-inner">
      <a class="brand" href="/" aria-label="Bienvenido a los 90">
        <img class="brand-logo logo-light" src="../images/b90-logo-transparent.png" alt="" width="128" height="128" />
        <img class="brand-logo logo-dark" src="../images/b90-logo-dark-icon.png" alt="" width="128" height="128" loading="lazy" />
        <span>ienvenido a los 90</span>
      </a>
      <ul class="topnav-links" id="navLinks" role="list">
        <li><a href="../#escuchanos">Escúchanos</a></li>
        <li><a href="../#episodios">Episodios</a></li>
        <li><a href="../etiquetas/">Etiquetas</a></li>
        <li><a href="../fotos.html">Fotos</a></li>
        <li><a href="../directo.html">En Directo</a></li>
        <li><a href="../#sobre-nosotros">Sobre nosotros</a></li>
      </ul>
      <button class="theme-toggle" id="themeToggle" type="button" title="Cambiar tema" aria-label="Cambiar tema claro/oscuro">
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8L6 18M18 6l1.8-1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
      </button>
      <button class="nav-toggle" id="navToggle" aria-label="Abrir menú" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
  </nav>

  <main class="container" style="max-width:860px;padding-top:1.5rem;padding-bottom:3rem">
    <nav class="breadcrumbs" aria-label="Ruta de navegación">
      <ol>
        <li><a href="../">Inicio</a></li>
        <li><a href="../temas/">Temas</a></li>
        <li aria-current="page"><span>${esc(tema.nombre)}</span></li>
      </ol>
    </nav>

    <h1>${esc(tema.h1)}</h1>

    ${tema.intro.map((p) => `<p style="line-height:1.75;margin:0 0 1rem">${esc(p)}</p>`).join("\n    ")}

    ${tema.sections.map((s) => `<h2 style="margin:2rem 0 .75rem">${esc(s.h2)}</h2>
    ${s.ps.map((p) => `<p style="line-height:1.75;margin:0 0 1rem">${esc(p)}</p>`).join("\n    ")}`).join("\n\n    ")}

    <h2 style="margin:2rem 0 .75rem">${eps.length ? `Episodios sobre ${esc(tema.nombre.toLowerCase())}` : "Episodios relacionados"}</h2>
    ${eps.length ? `<p style="line-height:1.75;margin:0 0 1rem">Bienvenido a los 90 tiene ${eps.length} episodio${eps.length === 1 ? "" : "s"} con esta temática${anyoIni && anyoFin ? (anyoIni === anyoFin ? ` en ${anyoIni}` : `, entre ${anyoIni} y ${anyoFin}`) : ""}. Estos son los ${mostrados.length === eps.length ? "todos" : `${mostrados.length} más recientes`}:</p>
    <ul style="line-height:1.9;padding-left:1.2rem;margin:0 0 1.25rem">
${lista}
    </ul>` : ""}
    <p style="margin:0 0 1.5rem"><a href="../episodios/">Ver todos los episodios del podcast →</a></p>

    ${tagsValidos.length ? `<h2 style="margin:2rem 0 .75rem">Etiquetas relacionadas</h2>
    <p style="line-height:2">${tagsValidos.map((s) => `<a href="../etiquetas/${s}.html">${esc(s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()))}</a>`).join(" · ")}</p>` : ""}

    <h2 style="margin:2rem 0 .75rem">Preguntas frecuentes</h2>
    ${tema.faq.map((f) => `<h3 style="margin:1.25rem 0 .4rem;font-size:1.05rem">${esc(f.q)}</h3>
    <p style="line-height:1.75;margin:0 0 1rem">${esc(f.a)}</p>`).join("\n    ")}

    <h2 style="margin:2rem 0 .75rem">Otros temas</h2>
    <ul style="line-height:1.9;padding-left:1.2rem;margin:0 0 1.5rem">
${otros.map((t) => `      <li><a href="${t.slug}.html">${esc(t.nombre)}</a></li>`).join("\n")}
    </ul>

    <p class="back-link" style="margin-top:2rem"><a href="../temas/">← Todos los temas</a> · <a href="/">Volver al inicio</a></p>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p class="footer-tagline">Bienvenido a los 90 · Podcast independiente de música · Conectando personas desde 2012 · <a href="/privacidad.html">Privacidad y cookies</a></p>
    </div>
  </footer>

  <script src="../nav.js?v=5" defer></script>
  <!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "c082acebb6434c21b4d7bc2ac95019c3"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
}

function renderIndex() {
  const items = TEMAS.map(
    (t) => `      <li style="margin-bottom:1rem"><h2 style="margin:0 0 .3rem;font-size:1.15rem"><a href="${t.slug}.html">${esc(t.nombre)}</a></h2><p style="margin:0;line-height:1.7">${esc(t.description)}</p></li>`
  ).join("\n");
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Temas — Bienvenido a los 90",
    description: "Guías y episodios del podcast Bienvenido a los 90 sobre grunge, britpop, rock alternativo, radio musical y podcasts musicales.",
    url: `${SITE_URL}/temas/`,
    isPartOf: { "@type": "WebSite", name: "Bienvenido a los 90", url: `${SITE_URL}/` },
  };
  const ldCrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Temas", item: `${SITE_URL}/temas/` },
    ],
  };
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<script>(function(){var d=document.documentElement;d.classList.add("no-transition");var t=localStorage.getItem("theme");if(t==="dark")d.setAttribute("data-theme","dark");requestAnimationFrame(function(){d.classList.remove("no-transition");});})();</script>
<title>Temas — Grunge, britpop, rock alternativo | Bienvenido a los 90</title>
<meta name="robots" content="index, follow" />
<link rel="icon" type="image/jpeg" href="../images/b90-logo-new.jpg" media="(prefers-color-scheme: light)" />
<link rel="icon" type="image/png" href="../images/b90-logo-dark-icon.png" media="(prefers-color-scheme: dark)" />
<meta name="description" content="Guías sobre grunge, britpop, rock alternativo, radio musical y podcasts musicales con los episodios del podcast Bienvenido a los 90." />
<link rel="canonical" href="${SITE_URL}/temas/" />
<style>:root{--bg:#ffffff;--bg-flat:#ffffff;--text:#000000;--text-dim:#2b2b2b;--accent:#e71d57;--border:rgba(0,0,0,0.15)}[data-theme=dark]{--bg:#16131a;--bg-flat:#16131a;--text:#f5f3f6;--text-dim:#b9b2c0;--accent:#e71d57;--border:rgba(255,255,255,0.15)}*,::before,::after{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text)}.no-transition,.no-transition *{transition:none!important}</style>
<link rel="stylesheet" href="../styles.css?v=97" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="es_ES" />
<meta property="og:title" content="Temas — Grunge, britpop, rock alternativo | Bienvenido a los 90" />
<meta property="og:description" content="Guías sobre grunge, britpop, rock alternativo, radio musical y podcasts musicales con episodios del podcast." />
<meta property="og:url" content="${SITE_URL}/temas/" />
<meta property="og:image" content="${SITE_URL}/images/og-home.png" />
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(ldCrumb)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-WJZVM17KEQ"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-WJZVM17KEQ");</script>
</head>
<body>
  <nav class="topnav">
    <div class="container topnav-inner">
      <a class="brand" href="/" aria-label="Bienvenido a los 90">
        <img class="brand-logo logo-light" src="../images/b90-logo-transparent.png" alt="" width="128" height="128" />
        <img class="brand-logo logo-dark" src="../images/b90-logo-dark-icon.png" alt="" width="128" height="128" loading="lazy" />
        <span>ienvenido a los 90</span>
      </a>
      <ul class="topnav-links" id="navLinks" role="list">
        <li><a href="../#escuchanos">Escúchanos</a></li>
        <li><a href="../#episodios">Episodios</a></li>
        <li><a href="../etiquetas/">Etiquetas</a></li>
        <li><a href="../fotos.html">Fotos</a></li>
        <li><a href="../directo.html">En Directo</a></li>
        <li><a href="../#sobre-nosotros">Sobre nosotros</a></li>
      </ul>
      <button class="theme-toggle" id="themeToggle" type="button" title="Cambiar tema" aria-label="Cambiar tema claro/oscuro">
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8L6 18M18 6l1.8-1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
      </button>
      <button class="nav-toggle" id="navToggle" aria-label="Abrir menú" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
  </nav>

  <main class="container" style="max-width:860px;padding-top:1.5rem;padding-bottom:3rem">
    <nav class="breadcrumbs" aria-label="Ruta de navegación">
      <ol>
        <li><a href="../">Inicio</a></li>
        <li aria-current="page"><span>Temas</span></li>
      </ol>
    </nav>
    <h1>Temas</h1>
    <p style="line-height:1.75;margin:0 0 1.5rem">Guías sobre los géneros y formatos que trata el podcast, con los episodios que les dedica.</p>
    <ul style="list-style:none;padding:0;margin:0">
${items}
    </ul>
    <p class="back-link" style="margin-top:2rem"><a href="/">← Volver al inicio</a></p>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p class="footer-tagline">Bienvenido a los 90 · Podcast independiente de música · Conectando personas desde 2012 · <a href="/privacidad.html">Privacidad y cookies</a></p>
    </div>
  </footer>

  <script src="../nav.js?v=5" defer></script>
  <!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "c082acebb6434c21b4d7bc2ac95019c3"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
}

export function buildTemasPages(episodes) {
  fs.mkdirSync(TEMAS_DIR, { recursive: true });
  const allSlugs = new Set(fs.existsSync("etiquetas") ? fs.readdirSync("etiquetas").map((f) => f.replace(/\.html$/, "")) : []);
  const generados = new Set(["index.html"]);
  for (const tema of TEMAS) {
    fs.writeFileSync(path.join(TEMAS_DIR, `${tema.slug}.html`), renderTema(tema, episodes, allSlugs), "utf-8");
    generados.add(`${tema.slug}.html`);
  }
  fs.writeFileSync(path.join(TEMAS_DIR, "index.html"), renderIndex(), "utf-8");
  for (const f of fs.readdirSync(TEMAS_DIR)) {
    if (f.endsWith(".html") && !generados.has(f)) fs.unlinkSync(path.join(TEMAS_DIR, f));
  }
  return TEMAS.map((t) => t.slug);
}
