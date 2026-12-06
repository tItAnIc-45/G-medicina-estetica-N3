# Ahri Clinic N3 — Plantilla Web de Medicina Estética & Láser

Aplicación web comercial de **Medicina Estética & Láser** construida en React + Vite con arquitectura *mobile-first*, sistema bilingüe completo (`ES / EN`), modo claro/oscuro, flujo interactivo de orientación de servicios, comparador de protocolos favoritos y portal de seguimiento de solicitudes en modo demostración.

- **Demo en vivo:** [https://ahri-clinic-n3.vercel.app](https://ahri-clinic-n3.vercel.app)

> **Aviso de alcance (Modo Demostración):** Esta aplicación envía notificaciones de confirmación por correo mediante **EmailJS** y persiste favoritos y códigos `SOL-XXXXXX` localmente en `localStorage` del navegador. No reemplaza la evaluación presencial de un médico colegiado, no almacena historias clínicas ni confirma citas médicas reales.

---

## Stack tecnológico

- **UI y estado:** React `18.3` (`react`, `react-dom`) con Context API (`LanguageContext`, `ClinicN3Context`)
- **Empaquetado y desarrollo:** Vite `6.0` (`@vitejs/plugin-react`)
- **Estilos:** CSS modular con design tokens en `src/styles/variables.css` (tema claro/oscuro, cero colores hexadecimales hardcodeados fuera de `variables.css`)
- **Tipografía:** `@fontsource-variable/dm-sans` y `@fontsource-variable/playfair-display`
- **Íconos y mensajería:** `lucide-react` y `@emailjs/browser`
- **Calidad de código:** ESLint `9` (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Funcionalidades principales

- **Catálogo interactivo de tratamientos (`#tratamientos`):** Buscador en tiempo real normalizado (sin distinción de tildes ni mayúsculas) combinado con filtros por categoría clínica (`Facial`, `Corporal`, `Láser`), objetivo estético y modal de detalle.
- **Favoritos y Carrusel Comparador:** Guardado persistente en `localStorage` con filtro `"Favoritos (N)"` y modal comparador lado a lado en escritorio o carrusel horizontal `scroll-snap` en móvil (`< 640px`).
- **Test Orientador de Servicios (`#orientador`):** Flujo guiado de 3 pasos con barra de progreso y aviso clínico explícito de carácter orientativo no diagnóstico; recomienda protocolo y paquete sugerido con preselección directa al formulario.
- **Solicitud de evaluación con fechas y horarios dinámicos (`#evaluacion`):** Validación en hora local (bloquea fechas pasadas y domingos; sábados habilita únicamente turno mañana `09:00 – 14:00`), minimización de datos (Ley N.° 29733), envío por EmailJS con código `SOL-XXXXXX` y botón directo para seguir la solicitud en el Portal N3.
- **Portal N3 — Seguimiento y Gestión (`#seguimiento`):**
  - **Mi solicitud:** Rastreador por código `SOL-XXXXXX` con botones rápidos (`SOL-204819`, `SOL-204905`), badge de estado, observación de recepción y barra visual de progreso en 4 etapas.
  - **Recepción (Demo):** Acceso simulado en un clic, tarjetas KPI interactivas para filtrar (`Total solicitudes`, `Pendientes`, `Confirmadas`), actualización inmediata de estado, notas clínicas/administrativas y eliminación de solicitudes.
- **Experiencia clínica y navegación:** Barra superior de progreso de lectura, capa de desbloqueo táctil en el mapa de sede (`#faq`), Libro de Reclamaciones Virtual (Demo), Política de Privacidad (Demo), botón flotante de WhatsApp, tema claro/oscuro y conmutador bilingüe `ES / EN`.

---

## Estructura del proyecto

```text
G--medicina-estetica-N3/
├── public/
│   ├── img/                       # Fotografías de portada, tratamientos y staff médico (13 .jpg)
│   └── favicon.svg
├── src/
│   ├── components/                # BrandMark, FloatingWhatsApp, Footer, Modal, Navbar, SocialLinks
│   ├── context/                   # ClinicN3Context, LanguageContext y hooks useClinicN3 / useLanguage
│   ├── data/                      # faq.js, siteConfig.js, staff.js, translations.js, treatments.js
│   ├── sections/                  # Hero, TreatmentsCatalog, ServiceAdvisor, ProcessSteps,
│   │                              # Promotions, MedicalStaff, FaqLocation, EvaluationForm, PatientPortalN3
│   ├── services/
│   │   └── emailService.js        # Integración cliente con @emailjs/browser
│   ├── styles/                    # variables.css, base.css, layout.css, modal.css, sections.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example                   # Plantilla de variables públicas de EmailJS
├── eslint.config.js
├── index.html
├── package.json
├── vercel.json                    # Cabeceras HTTP de seguridad
└── vite.config.js
```

---

## Requisitos y variables de entorno

- **Node.js** `>= 18` y **npm**

Copia `.env.example` a `.env` (ignorado por Git en `.gitignore`) y define tus credenciales públicas de EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

> **Seguridad:** `.env` nunca debe subirse al repositorio ni incluir claves privadas o secretos de servidor en el código cliente.

---

## Comandos

```bash
# Instalar dependencias de forma reproducible
npm ci

# Iniciar servidor de desarrollo local
npm run dev

# Validar código con ESLint (0 errores y 0 advertencias)
npm run lint

# Generar build de producción en dist/
npm run build

# Previsualizar localmente la compilación generada
npm run preview
```

---

## Despliegue en Vercel

1. Importa el repositorio en **Vercel** manteniendo **Vite** como framework preset (`npm run build` y directorio de salida `dist`).
2. Configura las variables `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` y `VITE_EMAILJS_PUBLIC_KEY` en **Project Settings → Environment Variables**.
3. El archivo `vercel.json` aplica automáticamente las cabeceras de seguridad `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin` en todas las rutas (`/(.*)`).