/**
 * Arma dist/pages/, la carpeta que se publica en GitHub Pages: sólo lo que el
 * navegador carga, con las mismas rutas que en el repo. Va después de
 * `npm run build:web`, con `npm run build:pages`. Con `npm run build:android`
 * arma dist/android/, lo que Capacitor mete en la app: lo mismo, sin service worker.
 *
 * Calcula la huella del contenido y añade al index.html copiado la versión; en
 * dist/pages/, además, escribe sw.js a partir de pwa/sw.js y su registro: en
 * desarrollo no hay service worker, porque el index.html del repo no lo registra.
 * Se niega a terminar si index.html o el manifiesto piden algo con ruta absoluta
 * o algo que no se publica: es el fallo que sólo se notaría en el móvil. También,
 * si el fondo del manifiesto no es el `--ground` de base.css o, para Android, si
 * los colores del proyecto Android (la carga, el visor, el icono) no son los suyos.
 */
import { createHash } from "node:crypto"
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, posix, sep } from "node:path"

/* Para la app de Android, sin service worker: la app ya lleva sus ficheros dentro. */
const ANDROID = process.argv[2] === "android"
if (process.argv[2] !== undefined && !ANDROID) {
  fallar([`Argumento desconocido: «${process.argv[2]}». Sin nada, dist/pages/; con «android», dist/android/.`])
}
const DESTINO = ANDROID ? "dist/android" : "dist/pages"

/** Lo que se publica, con su ruta del repo: ficheros sueltos y carpetas enteras. */
const FICHEROS = ["index.html", "manifest.webmanifest", "assets/icono/icono-192.png", "assets/icono/icono-512.png"]
const CARPETAS = ["dist/web", "src/ui/styles", "assets/letras", "assets/meses", "assets/astros"]

/** El service worker, que no se copia tal cual: se le pone delante la huella y la lista. */
const SERVICE_WORKER = "pwa/sw.js"

/** Una ruta que no es relativa: empieza por «/» o lleva esquema («https:», «data:»…). */
const ABSOLUTA = /^(?:\/|[a-z][a-z0-9+.-]*:)/i

function fallar([primera, ...resto]) {
  console.error(["", `✗ ${primera}`, ...resto, ""].join("\n"))
  process.exit(1)
}

// El manifiesto no lee variables CSS: su fondo de la pantalla de carga es una copia
// del `--ground` de base.css. Sólo se define una vez, en `:root`: es el que se compara.
const BASE_CSS = "src/ui/styles/base.css"
const suelo = readFileSync(BASE_CSS, "utf8").match(/--ground:\s*(#[0-9a-f]+)\s*;/i)?.[1]
const fondo = JSON.parse(readFileSync("manifest.webmanifest", "utf8")).background_color
if (suelo === undefined) {
  fallar([`No se encontró \`--ground\` en ${BASE_CSS}: no se puede comparar con el manifiesto.`])
}
if (fondo?.toLowerCase() !== suelo.toLowerCase()) {
  fallar([
    "El fondo del manifiesto no coincide con el de la app. La pantalla de carga se",
    "  vería de otro color. Los dos tienen que valer lo mismo:",
    `    manifest.webmanifest  background_color: ${fondo}`,
    `    ${BASE_CSS}  --ground: ${suelo}`,
  ])
}

// La app de Android tampoco lee variables CSS: sus colores son copias de los de base.css.
// La pantalla de carga no copia el color: apunta a carga_fondo, y se comprueba que siga.
if (ANDROID) {
  // XML no admite «--» dentro de un comentario ni un «-» justo antes del cierre, y Gradle
  // sólo lo dice al compilar el .apk. Los recursos y el manifiesto, todo lo de src/main.
  const conGuiones = ficherosDe("android/app/src/main")
    .filter((ruta) => ruta.endsWith(".xml"))
    .filter((ruta) =>
      [...readFileSync(ruta, "utf8").matchAll(/<!--([\s\S]*?)-->/g)].some(
        (m) => m[1].includes("--") || m[1].endsWith("-"),
      ),
    )
  if (conGuiones.length > 0) {
    fallar([
      "Un comentario XML de Android lleva «--» dentro o «-» antes del cierre, y XML",
      "  no lo admite: Gradle no compilaría el .apk. Quítalo de:",
      ...conGuiones.map((ruta) => `    ${ruta}`),
      "  Si es res/xml/config.xml, lo escribe npx cap sync: el «--» viene de lo que copia.",
    ])
  }
  const RES = "android/app/src/main/res/values"
  // Sólo el estilo de la carga, sin comentarios: otro estilo también pone android:background.
  const estilos =
    readFileSync(`${RES}/styles.xml`, "utf8")
      .replace(/<!--[\s\S]*?-->/g, "")
      .match(/<style name="AppTheme\.NoActionBarLaunch"[\s\S]*?<\/style>/)?.[0] ?? ""
  const sinApuntar = [
    ["android:background", "@color/carga_fondo"],
    ["windowSplashScreenBackground", "@color/carga_fondo"],
    ["windowSplashScreenAnimatedIcon", "@drawable/carga_sigilo"],
  ].filter(([atributo, valor]) => !estilos.includes(`"${atributo}">${valor}<`))
  if (sinApuntar.length > 0) {
    fallar([
      "La pantalla de carga de Android no toma su fondo de carga_fondo o su dibujo de",
      `  carga_sigilo. Se vería otra cosa al abrir la app. En ${RES}/styles.xml,`,
      "  AppTheme.NoActionBarLaunch tiene que poner:",
      ...sinApuntar.map(([atributo, valor]) => `    ${atributo}: ${valor}`),
    ])
  }
  // La carga y el fondo del visor son el pergamino; el fondo del icono, negro, alrededor del sabio.
  // El sigilo de la carga, en la tinta y el carmín de la app.
  const variable = (nombre) =>
    readFileSync(BASE_CSS, "utf8").match(new RegExp(`--${nombre}:\\s*(#[0-9a-f]+)\\s*;`, "i"))?.[1]
  const sigilo = readFileSync("android/app/src/main/res/drawable/carga_sigilo.xml", "utf8")
  const copias = [
    [
      "capacitor.config.json  backgroundColor",
      JSON.parse(readFileSync("capacitor.config.json", "utf8")).backgroundColor,
      "papel",
    ],
    [
      `${RES}/carga.xml  carga_fondo`,
      readFileSync(`${RES}/carga.xml`, "utf8").match(/"carga_fondo">\s*(#[0-9a-f]+)/i)?.[1],
      "papel",
    ],
    [
      `${RES}/ic_launcher_background.xml  ic_launcher_background`,
      readFileSync(`${RES}/ic_launcher_background.xml`, "utf8").match(/"ic_launcher_background">\s*(#[0-9a-f]+)/i)?.[1],
      "ground",
    ],
    // Cada color del sigilo se compara: el trazo, con la tinta; el relleno, con el carmín.
    // Sólo se salta el relleno transparente. Algo que no sea «#» y seis cifras (un
    // @color, ocho cifras opacas) no se puede comparar, y cae como distinto.
    ...[...sigilo.matchAll(/android:(stroke|fill)Color="([^"]*)"/g)]
      .filter((m) => !(m[1] === "fill" && m[2] === "#00000000"))
      .map((m) => [
        `drawable/carga_sigilo.xml  ${m[1]}Color`,
        /^#[0-9a-f]{6}$/i.test(m[2]) ? m[2] : `${m[2]} (no se compara)`,
        m[1] === "stroke" ? "tinta" : "carmin",
      ]),
  ]
  // Un sigilo sin trazo o sin relleno en color no tendría nada que comparar: pasaría en falso.
  for (const tipo of ["strokeColor", "fillColor"]) {
    if (!copias.some(([donde]) => donde === `drawable/carga_sigilo.xml  ${tipo}`)) {
      copias.push([`drawable/carga_sigilo.xml  ${tipo}`, undefined, tipo === "strokeColor" ? "tinta" : "carmin"])
    }
  }
  // Una variable que falte en base.css no se da por igual a una copia que también falte.
  const distintas = copias.filter(
    ([, color, nombre]) => variable(nombre) === undefined || color?.toLowerCase() !== variable(nombre).toLowerCase(),
  )
  if (distintas.length > 0) {
    fallar([
      "Un color del proyecto Android no coincide con el de la app. Se vería un",
      `  destello de otro color al abrirla. Cada uno tiene que valer lo que su variable de ${BASE_CSS}:`,
      ...distintas.map(
        ([donde, color, nombre]) => `    ${donde}: ${color ?? "(no está)"}, y --${nombre} vale ${variable(nombre)}`,
      ),
    ])
  }
}

if (!existsSync("dist/web")) {
  fallar(["No existe dist/web/: antes hay que lanzar `npm run build:web`."])
}

/** Los ficheros de una carpeta, a cualquier profundidad, con «/» como separador. */
function ficherosDe(carpeta) {
  return readdirSync(carpeta, { recursive: true, encoding: "utf8" })
    .map((ruta) => posix.join(carpeta, ruta.split(sep).join("/")))
    .filter((ruta) => statSync(ruta).isFile())
}

const publicados = [...FICHEROS, ...CARPETAS.flatMap(ficherosDe)].sort()
const sePublica = new Set(publicados)

// Lo que piden index.html —sus href y src, y el importmap— y el manifiesto, sus
// iconos. Los dos están en la raíz, así que sus rutas se leen desde ahí.
const indexHtml = readFileSync("index.html", "utf8")
const delHtml = [...indexHtml.matchAll(/\b(?:href|src)="([^"]*)"/g)].map((m) => m[1])
const mapa = indexHtml.match(/<script type="importmap">([\s\S]*?)<\/script>/)
const delMapa = mapa === null ? [] : Object.values(JSON.parse(mapa[1]).imports)
const manifiesto = JSON.parse(readFileSync("manifest.webmanifest", "utf8"))
const delManifiesto = manifiesto.icons.map((icono) => icono.src)

const absolutas = []
const ausentes = []
for (const ruta of [...delHtml, ...delMapa, ...delManifiesto]) {
  if (ABSOLUTA.test(ruta)) absolutas.push(ruta)
  else if (!sePublica.has(posix.normalize(ruta))) ausentes.push(ruta)
}
if (absolutas.length > 0) {
  fallar([
    "Rutas absolutas en index.html o en el manifiesto. GitHub Pages sirve la app",
    "  en una subcarpeta, y desde ahí no se encuentran. Tienen que empezar por «./»:",
    ...absolutas.map((ruta) => `    ${ruta}`),
  ])
}
if (ausentes.length > 0) {
  fallar([
    "index.html o el manifiesto piden ficheros que no se publican:",
    ...ausentes.map((ruta) => `    ${ruta}`),
    "  O no existen, o falta añadirlos a FICHEROS o CARPETAS en tools/build-pages.mjs.",
  ])
}

// La huella: cambia un byte de cualquier fichero, o cambia uno de nombre, y cambia.
const hash = createHash("sha256")
for (const ruta of ANDROID ? publicados : [...publicados, SERVICE_WORKER]) {
  hash.update(ruta)
  hash.update("\0")
  hash.update(readFileSync(ruta))
}
const huella = hash.digest("hex").slice(0, 8)
const version = `${new Date().toISOString().slice(0, 10)} · ${huella}`

rmSync(DESTINO, { recursive: true, force: true })
for (const ruta of publicados) {
  mkdirSync(dirname(join(DESTINO, ruta)), { recursive: true })
  copyFileSync(ruta, join(DESTINO, ruta))
}

if (!ANDROID) {
  const cabecera = [
    `const HUELLA = ${JSON.stringify(huella)}`,
    `const FICHEROS = ${JSON.stringify(publicados, null, 2)}`,
  ].join("\n")
  writeFileSync(join(DESTINO, "sw.js"), `${cabecera}\n\n${readFileSync(SERVICE_WORKER, "utf8")}`)
}

// La versión y el registro, sólo en la copia: el index.html del repo no los lleva.
if (indexHtml.split("</head>").length !== 2) {
  fallar(["index.html tiene que tener exactamente un </head>, para escribir la versión."])
}
const registro = [
  `    <script>`,
  `      if ("serviceWorker" in navigator) {`,
  `        navigator.serviceWorker.register("./sw.js").catch((error) => {`,
  `          console.error("No se pudo registrar el service worker:", error)`,
  `        })`,
  `      }`,
  `    </script>`,
]
const añadido = [
  `  <meta name="elnotas-version" content="${version}" />`,
  ...(ANDROID ? [] : registro),
  `  </head>`,
].join("\n")
writeFileSync(join(DESTINO, "index.html"), indexHtml.replace("</head>", añadido))

console.log(`✓ ${DESTINO}/: ${publicados.length} ficheros, versión ${version}`)
