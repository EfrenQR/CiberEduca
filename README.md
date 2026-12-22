<p align="center">
  <img src="Web/public/brand/logos/logo-principal.png" alt="CiberEduca — Aprende, previene y protege." width="320" />
</p>

# CiberEduca — Aprende, previene y protege

**Recurso Educativo Abierto (REA)** multiformato sobre ciberseguridad, dirigido a docentes y estudiantes de educación superior.

- **Autores:** Efrén Antonio Quijano Rodríguez y Sandy Corely Quijano Rodríguez
- **Institución:** Universidad James Gosling — Maestría en Inteligencia Artificial y Educación Digital
- **Asignatura:** Derechos Digitales y Ética en la Educación
- **Versión:** 1.0 (idioma: español · nivel: introductorio e intermedio)
- **URL prevista de publicación:** https://efrenqr.github.io/CiberEduca/ *(pendiente de habilitación y publicación en GitHub Pages)*

---

## Propósito educativo

Promover una cultura de prevención, protección de datos personales, ciudadanía digital y uso responsable de las tecnologías mediante contenidos educativos gratuitos, accesibles, reutilizables y fundamentados en los principios del **Diseño Universal para el Aprendizaje (DUA)** y las pautas **WCAG 2.2 nivel AA**.

---

## Módulos educativos

El proyecto organiza sus contenidos en seis módulos progresivos. Cada módulo integra cuatro formatos complementarios (artículo educativo, infografía accesible con alternativa textual, guía práctica descargable en PDF/lectura web y evaluación formativa local sin persistencia ni recopilación de datos):

1. **Módulo 1. Fundamentos de ciberseguridad:** conceptos básicos, confidencialidad, integridad y disponibilidad, amenazas, vulnerabilidades, riesgos y ciberseguridad en la educación.
2. **Módulo 2. Contraseñas y autenticación:** gestión segura de contraseñas, frases de contraseña, gestores, autenticación multifactor y protección de cuentas educativas.
3. **Módulo 3. Phishing e ingeniería social:** identificación de mensajes fraudulentos, suplantación de identidad, manipulación psicológica y prevención en correo y mensajería.
4. **Módulo 4. Privacidad y protección de datos:** datos personales y sensibles, huella digital, consentimiento informado, privacidad en plataformas educativas y tratamiento responsable.
5. **Módulo 5. Inteligencia artificial y ciberseguridad:** uso responsable de herramientas de IA, protección de información en modelos generativos, contenidos fraudulentos y buenas prácticas.
6. **Módulo 6. Seguridad en el aula virtual:** configuración segura de plataformas educativas, protección de documentos compartidos, videoconferencias seguras y gestión de permisos.

---

## Tecnologías utilizadas

- **Astro** (generación estática / SSG, Content Collections con validación Zod)
- **TypeScript** (modo estricto) y **JavaScript nativo**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Markdown** para artículos, guías, alternativas textuales y política pública
- **Lucide Icons** (`lucide-astro`)
- **Tipografías autoalojadas:** `@fontsource/plus-jakarta-sans` y `@fontsource/inter`
- **GitHub Pages** (infraestructura de despliegue manual mediante `.github/workflows/deploy.yml`)

---

## Instalación y ejecución local

El sitio web reside dentro de la carpeta [`Web/`](Web/). Requiere **Node.js 22 LTS** (o `>= 20.19.0`) y `npm`.

```bash
cd Web
npm ci
npm run dev
```

Comandos adicionales disponibles dentro de `Web/`:

```bash
npm run build     # Verifica tipos (astro check) y compila el sitio estático en Web/dist/
npm run preview   # Sirve localmente la compilación generada en http://127.0.0.1:4321/CiberEduca/
```

---

## Licenciamiento educativo y exclusiones

[![CC BY-SA 4.0](Web/public/licencias/cc-by-sa.svg)](https://creativecommons.org/licenses/by-sa/4.0/)

© 2026 **Efrén Antonio Quijano Rodríguez** y **Sandy Corely Quijano Rodríguez**.

Las aportaciones educativas originales licenciables de CiberEduca se ofrecen bajo la licencia **[Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)**.

**Exclusiones:** esta licencia **no** comprende referencias bibliográficas, materiales de terceros, signos distintivos de CiberEduca, trabajos estudiantiles ni las licencias independientes del software, bibliotecas o tipografías empleadas para construir el sitio. No se asigna una licencia específica adicional al código fuente en esta versión sin autorización expresa de los autores.
