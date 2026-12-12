export const htmlFirstStepsModule = {
  id: "html",
  title: "HTML — Primeros pasos",
  description:
    "Aprendé a estructurar contenido web con elementos HTML claros, semánticos y listos para publicar.",
  totalChallenges: 8,
};

const challenge = (
  slug,
  unit,
  title,
  objective,
  instruction,
  starterCode,
  example,
  requirement,
  hints,
  concepts,
  solutionCode
) => ({
  slug,
  unit,
  title,
  shortDesc: objective,
  difficulty: "Inicial",
  objective,
  instruction,
  starterCode,
  example,
  requirements: [requirement],
  hints,
  concepts,
  solutionCode,
});

const element = (tag, text, feedback) => ({
  type: "element",
  tag,
  text,
  feedback,
});

export const htmlChallenges = [
  challenge(
    "primer-titulo",
    "Introducción a HTML",
    "Creá tu primer título",
    "Usá un elemento <h1> para crear el título principal.",
    "Escribí exactamente: Mi primera página web",
    "<h1></h1>",
    "<h1>Hola Mundo</h1>",
    element("h1", "Mi primera página web", "<h1> indica el encabezado principal."),
    [
      "Necesitás un encabezado principal.",
      "Pensá en <h1>contenido</h1>.",
      "Escribí exactamente: Mi primera página web.",
    ],
    ["elementos y etiquetas", "<h1> ... </h1>"],
    "<h1>Mi primera página web</h1>"
  ),
  challenge(
    "parrafo-bienvenida",
    "Etiquetas y elementos",
    "Escribí un párrafo",
    "Agregá texto descriptivo con el elemento correcto.",
    "Creá un <p> con el texto: Estoy aprendiendo HTML",
    "<p></p>",
    "<p>Este es un párrafo.</p>",
    element("p", "Estoy aprendiendo HTML", "<p> representa un párrafo."),
    [
      "Un párrafo no es un encabezado.",
      "Usá <p> y </p>.",
      "El texto debe ser exactamente: Estoy aprendiendo HTML.",
    ],
    ["párrafos", "<p> ... </p>"],
    "<p>Estoy aprendiendo HTML</p>"
  ),
  challenge(
    "titulo-y-texto",
    "Encabezados y párrafos",
    "Combiná título y texto",
    "Organizá una sección con un título y un párrafo.",
    "Creá un <h2> con 'Sobre mí' y un <p> con 'Me gusta crear sitios web'",
    "<h2></h2>\n<p></p>",
    "<h2>Sección</h2><p>Texto.</p>",
    {
      type: "elementsText",
      values: [
        { tag: "h2", text: "Sobre mí" },
        { tag: "p", text: "Me gusta crear sitios web" },
      ],
      feedback: "<h2> organiza una sección y <p> desarrolla su contenido.",
    },
    [
      "Necesitás dos elementos distintos.",
      "Primero el <h2>, después el <p>.",
      "Revisá mayúsculas, tildes y cierre de etiquetas.",
    ],
    ["jerarquía", "<h2>", "<p>"],
    "<h2>Sobre mí</h2>\n<p>Me gusta crear sitios web</p>"
  ),
  challenge(
    "primer-enlace",
    "Enlaces",
    "Creá un enlace",
    "Conectá contenido usando un enlace HTML.",
    "Creá un enlace a https://developer.mozilla.org con el texto 'Aprender HTML'",
    '<a href=""></a>',
    '<a href="https://example.com">Visitar</a>',
    {
      type: "link",
      href: "https://developer.mozilla.org",
      text: "Aprender HTML",
      feedback: "Un enlace usa <a>, texto y href.",
    },
    [
      "Un enlace necesita una dirección.",
      "Revisá href dentro de <a>.",
      'Usá href="https://developer.mozilla.org" y texto Aprender HTML.',
    ],
    ["atributos", '<a href="...">'],
    '<a href="https://developer.mozilla.org">Aprender HTML</a>'
  ),
  challenge(
    "primera-imagen",
    "Imágenes",
    "Mostrá una imagen",
    "Incorporá una imagen accesible.",
    "Usá una etiqueta <img> con alt exactamente 'Una montaña'",
    '<img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" alt="">',
    '<img src="foto.jpg" alt="Descripción">',
    {
      type: "image",
      alt: "Una montaña",
      feedback: "Las imágenes necesitan texto alternativo en alt.",
    },
    [
      "La imagen no lleva etiqueta de cierre.",
      "Completá alt entre comillas.",
      'Escribí alt="Una montaña".',
    ],
    ["accesibilidad", '<img alt="...">'],
    '<img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" alt="Una montaña">'
  ),
  challenge(
    "lista-habilidades",
    "Listas",
    "Listá tus habilidades",
    "Agrupá elementos relacionados en una lista.",
    "Creá una <ul> con dos <li>: HTML y CSS",
    "<ul>\n  <li></li>\n  <li></li>\n</ul>",
    "<ul><li>HTML</li><li>CSS</li></ul>",
    {
      type: "list",
      items: ["HTML", "CSS"],
      feedback: "Una lista no ordenada combina <ul> y <li>.",
    },
    [
      "El contenedor es <ul>.",
      "Cada habilidad vive en <li>.",
      "Asegurate de incluir HTML y CSS.",
    ],
    ["listas", "<ul>", "<li>"],
    "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>"
  ),
  challenge(
    "pagina-semantica",
    "Estructura semántica y documento HTML",
    "Estructurá una página",
    "Usá elementos semánticos para las partes principales de una página.",
    "Incluí un <header>, un <main> y un <footer>",
    "<header></header>\n<main></main>\n<footer></footer>",
    "<header>Mi sitio</header><main>Contenido</main><footer>Contacto</footer>",
    {
      type: "tags",
      tags: ["header", "main", "footer"],
      feedback: "La semántica ayuda a entender la estructura de la página.",
    },
    [
      "Pensá en las tres zonas principales.",
      "Usá header, main y footer.",
      "Cada bloque debe tener contenido adentro.",
    ],
    ["HTML semántico", "<header>", "<main>", "<footer>"],
    "<header>Mi sitio</header>\n<main>Contenido principal</main>\n<footer>Contacto</footer>"
  ),
  {
    id: 8,
    slug: "mini-proyecto-web-basica",
    unit: "Proyecto integrador",
    title: "Mini-proyecto: Tu primera web básica",
    shortDesc: "Integrá todo lo aprendido en una página personal lista para descargar.",
    difficulty: "Integrador",
    objective:
      "Construir una página web personal completa integrando estructura semántica, textos, lista y enlace.",
    instruction:
      'Armá tu página integrando: <header>, <main>, <footer>, un <h1>, al menos un <p>, una lista <ul> con al menos 3 <li> y un enlace <a> con href="https://...".',
    concepts: ["Integración completa", "Semántica + Contenido", "Exportación a index.html"],
    example: `<header>\n  <h1>Conecta JR</h1>\n</header>\n<main>\n  <p>Página personal.</p>\n  <ul>\n    <li>HTML5</li>\n    <li>Semántica</li>\n    <li>Accesibilidad</li>\n  </ul>\n  <a href="https://developer.mozilla.org">MDN</a>\n</main>\n<footer>\n  <p>Hecho en Conecta LAB</p>\n</footer>`,
    starterCode: `<header>\n  <h1>Tu Nombre o Proyecto</h1>\n</header>\n\n<main>\n  <p>Contá brevemente quién sos o qué hace tu proyecto.</p>\n  <ul>\n    <li></li>\n    <li></li>\n    <li></li>\n  </ul>\n  <a href="">Ver más</a>\n</main>\n\n<footer>\n  <p>Hecho con Conecta LAB</p>\n</footer>`,
    solutionCode: `<header>\n  <h1>Portfolio · Conecta JR</h1>\n</header>\n\n<main>\n  <p>Estoy aprendiendo a construir sitios web modernos y accesibles desde cero.</p>\n  <ul>\n    <li>Maquetado con HTML semántico</li>\n    <li>Resolución creativa de problemas</li>\n    <li>Aprendizaje continuo</li>\n  </ul>\n  <a href="https://developer.mozilla.org">Ver recursos de aprendizaje</a>\n</main>\n\n<footer>\n  <p>Proyecto final · Módulo HTML en Conecta LAB</p>\n</footer>`,
    hints: [
      "Revisá tener las 3 secciones: <header>, <main> y <footer>.",
      "Verificá que haya un <h1> y al menos un <p> con texto.",
      'Incluí una lista <ul> con mínimo 3 <li> y un enlace <a> con href="https://...".',
    ],
    validate: (doc) => {
      const header = doc.querySelector("header");
      const main = doc.querySelector("main");
      const footer = doc.querySelector("footer");
      const h1 = doc.querySelector("h1");
      const p = doc.querySelector("p");
      const ul = doc.querySelector("ul");
      const lis = ul
        ? Array.from(ul.querySelectorAll("li")).filter((li) => li.textContent.trim().length > 0)
        : [];
      const a = doc.querySelector("a");
      const href = a ? (a.getAttribute("href") || "").trim() : "";

      if (!header || !header.textContent.trim()) {
        return { status: "error", message: "Falta el bloque <header> con contenido." };
      }
      if (!main || !main.textContent.trim()) {
        return { status: "error", message: "Falta el bloque <main> con contenido." };
      }
      if (!footer || !footer.textContent.trim()) {
        return { status: "error", message: "Falta el bloque <footer> con contenido." };
      }
      if (!h1 || !h1.textContent.trim()) {
        return { status: "error", message: "Falta un título principal <h1>." };
      }
      if (!p || p.textContent.trim().length < 10) {
        return {
          status: "error",
          message: "Falta un párrafo <p> descriptivo (mínimo 10 caracteres).",
        };
      }
      if (!ul || lis.length < 3) {
        return {
          status: "error",
          message: `Tu lista <ul> necesita al menos 3 elementos <li> con texto (tenés ${lis.length}).`,
        };
      }
      if (!a || !href.startsWith("https://") || href.length <= 8 || !a.textContent.trim()) {
        return {
          status: "error",
          message: 'Falta un enlace <a> válido con href="https://..." y texto visible.',
        };
      }
      return {
        status: "success",
        title: "¡Proyecto completado! 🎉",
        message: "Completaste el Mini-proyecto final. Ya podés descargar tu index.html.",
      };
    },
  },
];

export const firstTitleChallenge = htmlChallenges[0];
export const getHtmlChallenge = (slug) =>
  htmlChallenges.find((item) => item.slug === slug);

export function validateChallenge(code, challengeData) {
  const documentPreview = new DOMParser().parseFromString(code, "text/html");

  if (typeof challengeData.validate === "function") {
    return challengeData.validate(documentPreview, code);
  }

  const requirement = challengeData.requirements?.[0];
  if (!requirement) {
    return { status: "error", message: "No hay criterios de validación configurados." };
  }

  const fail = (message) => ({
    status: "error",
    message: `${message} ${requirement.feedback || ""}`.trim(),
  });

  if (requirement.type === "element") {
    const node = documentPreview.querySelector(requirement.tag);
    if (!node) return fail(`No encontramos <${requirement.tag}>.`);
    if (
      !new RegExp(
        `<${requirement.tag}(?:\\s[^>]*)?>[\\s\\S]*<\\/${requirement.tag}\\s*>`,
        "i"
      ).test(code)
    ) {
      return fail(`Encontramos <${requirement.tag}>, pero falta cerrarlo.`);
    }
    if (node.textContent.trim() !== requirement.text) {
      return fail("El elemento está bien, pero el contenido no coincide con la consigna.");
    }
  } else if (requirement.type === "elementsText") {
    if (
      !requirement.values.every(({ tag, text }) =>
        [...documentPreview.querySelectorAll(tag)].some(
          (node) => node.textContent.trim() === text
        )
      )
    ) {
      return fail("Falta un elemento o contenido pedido.");
    }
  } else if (requirement.type === "link") {
    if (
      ![...documentPreview.querySelectorAll("a")].some(
        (node) =>
          node.href === requirement.href && node.textContent.trim() === requirement.text
      )
    ) {
      return fail("Revisá etiqueta, texto y href.");
    }
  } else if (requirement.type === "image") {
    if (
      ![...documentPreview.querySelectorAll("img")].some(
        (node) => node.alt === requirement.alt
      )
    ) {
      return fail(`No encontramos una imagen con alt="${requirement.alt}".`);
    }
  } else if (requirement.type === "list") {
    const values = [...documentPreview.querySelectorAll("ul li")].map((node) =>
      node.textContent.trim()
    );
    if (!requirement.items.every((item) => values.includes(item))) {
      return fail(`La lista debe incluir ${requirement.items.join(" y ")}.`);
    }
  } else if (Array.isArray(requirement.tags)) {
    if (!requirement.tags.every((tag) => documentPreview.querySelector(tag))) {
      return fail(
        `Falta alguno de estos elementos: ${requirement.tags.map((tag) => `<${tag}>`).join(", ")}.`
      );
    }
  }

  return {
    status: "success",
    title: "¡Lo lograste! 🎉",
    message: `Desafío completado. ${requirement.feedback || ""}`.trim(),
  };
}

export const buildDownloadableHtml = (userHtml) => `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mi Primera Página Web · Conecta JR</title>
  <style>
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 24px;
      background: #f8fafc;
      color: #0f172a;
      line-height: 1.6;
    }
    header, main, footer {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px 24px;
      margin-bottom: 16px;
    }
    h1 { color: #059669; margin-top: 0; }
    a { color: #059669; font-weight: 600; }
  </style>
</head>
<body>
${userHtml}
</body>
</html>`;