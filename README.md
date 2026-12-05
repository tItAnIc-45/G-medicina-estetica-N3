# Ahri Clinic N3 — Plantilla Web Nivel 3 (Web Clínica Interactiva)

Aplicación web comercial **Nivel 3 (Web Clínica Interactiva)** diseñada para clínicas y consultorios de **Medicina Estética**, construida con React + Vite bajo criterios *mobile-first*, accesibilidad, soporte bilingüe **Español / Inglés (`ES/EN`)**, modo claro/oscuro, barra de progreso de lectura y gestión interactiva de demostración en navegador.

> **Aviso importante de alcance (Nivel 3 Demo):** Esta plantilla funciona en **Modo Demostración**. El formulario de evaluación envía confirmaciones por correo vía **EmailJS** y persiste solicitudes/favoritos localmente en `localStorage` del navegador (nunca confirma citas médicas reales, no sustituye el criterio de un médico colegiado ni almacena historias clínicas).

---

## 1. Funcionalidades incluidas en Nivel 3

- **Portada clínica (Navbar y Hero):** Isotipo SVG propio (`Ahri Clinic N3`), navegación de escritorio en una sola fila, menú móvil deslizable con submenú de categorías, conmutador bilingüe `ES/EN`, tema claro/oscuro y barra superior de progreso de scroll.
- **Catálogo de Tratamientos + Favoritos y Comparador:**
  - Buscador en tiempo real normalizado (sin distinción de tildes ni mayúsculas) y filtros combinables por categoría (`Facial`, `Corporal`, `Láser`) y objetivo estético (`Rejuvenecimiento`, `Manchas y Piel`, `Contorno`, `Depilación`).
  - **Favoritos persistentes (`localStorage`):** Botón de corazón en cada tarjeta (escritorio y tarjeta compacta móvil `< 640px`), píldora de filtro `"Favoritos (N)"` y modal **Comparador de protocolos guardados** (habilitado al guardar 2 o más tratamientos) con preselección directa hacia `#evaluacion`.
- **Orientador de Servicios Interactivo (No diagnóstico — `#orientador`):**
  - Cuestionario guiado de 3 pasos con barra de progreso, navegación de retroceso/reinicio y **aviso clínico explícito de alcance orientativo no diagnóstico**.
  - Recomienda el protocolo principal (y paquete mensual sugerido cuando aplica) con botones directos de preselección en el formulario.
- **Tu Atención en 3 Pasos, Paquetes Referenciales, Staff Médico y FAQ / Sede:**
  - Flujo *Antes, Durante y Después*; paquetes promocionales de ejemplo; grilla médica con encuadre calibrado y modal de perfil; acordeón de preguntas frecuentes, redes sociales, horarios y mapa embebido con capa táctil de desbloqueo.
- **Formulario de Solicitud de Evaluación (`#evaluacion` — EmailJS + Ley N.° 29733):**
  - Captura únicamente datos mínimos de contacto (nombre completo, celular peruano de 9 dígitos, correo, tratamiento/paquete, fecha y franja horaria dinámica: bloquea fechas pasadas y domingos; sábados solo turno mañana `09:00 – 14:00`).
  - Excluye datos clínicos sensibles (sin historial clínico, alergias ni fotos médicas), registra el código `SOL-XXXXXX` en `ClinicN3Context` y ofrece acceso directo **"Seguir solicitud en Portal N3"**.
- **Portal N3: Seguimiento y Gestión (`#seguimiento`):**
  - **Pestaña 1 — Rastreador de Solicitud (`SOL-XXXXXX`):** Buscador por código + botones rápidos de demostración (`SOL-204819` y `SOL-204905`), badge de estado (`Pendiente de evaluación`, `Confirmada`, `Reprogramación sugerida`, `Atendida`), datos de la solicitud, observación de recepción/staff y barra visual de progreso de atención en 4 etapas.
  - **Pestaña 2 — Portal Staff / Recepción (Demo):** Activación simulada en 1 clic (`Activar vista Staff (Demo)` / `Cerrar vista Staff`), indicadores KPI en vivo (Total, Pendientes, Confirmadas) y edición inmediata de estado y nota administrativa (`staffNote`) reflejada al instante en el Rastreador.
  - **Pestaña 3 — Recursos y Costos (Cliente Real):** Matriz comparativa transparente entre el entorno demo actual y un despliegue productivo real.
- **Soporte bilingüe integral `ES / EN`:** Traducción completa de toda la interfaz, catálogo, orientador, portal N3, modales legales y pie de página mediante `LanguageContext`.
- **Cabeceras de seguridad HTTP:** `vercel.json` configurado con `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 2. Requisitos, variables de entorno y comandos

- **Requisitos:** Node.js `>= 18` y `npm`.

### Variables de entorno (`.env.example`)

Copia `.env.example` a `.env` (ignorado por Git en `.gitignore`) y completa tus credenciales públicas de EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

> Nunca subas tu archivo `.env` al repositorio ni incluyas credenciales privadas o claves secretas en el código cliente.

### Comandos exactos

```bash
# Instalar dependencias
npm ci

# Iniciar entorno de desarrollo local
npm run dev

# Verificar calidad de código con ESLint (0 errores y 0 advertencias)
npm run lint

# Generar compilación de producción en dist/
npm run build

# Previsualizar localmente la compilación generada
npm run preview
```

---

## 3. Consideraciones de Arquitectura y Costos Referenciales para Cliente Real

Cuando una clínica real pasa de esta demostración interactiva (**Nivel 3 Demo**) a una **implementación en producción**, se recomienda cubrir los siguientes **5 pilares técnicos** (los costos corresponden a rangos mensuales referenciales de servicios en la nube de terceros):

| Pilar técnico | Entorno Demo Actual (Nivel 3) | Implementación en Producción (Cliente Real) | Rango referencial mensual |
|---|---|---|---|
| **Alojamiento y CDN** | Build estático en Vercel / Netlify con HTTPS y cabeceras HTTP básicas (`vercel.json`). | Hosting gestionado con CDN global, WAF, certificados SSL automáticos y despliegues con rollback. | `US$ 0 – 25 / mes` |
| **Base de datos clínica y agendas** | Persistencia local en navegador (`localStorage`) precargada con solicitudes de ejemplo (`SOL-204819`, `SOL-204905`). | Base de datos PostgreSQL gestionada con respaldos automáticos diarios, bloqueo real de horarios y auditoría. | `US$ 25 – 75 / mes` |
| **Autenticación y control de roles** | Vista Staff simulada en 1 clic sin credenciales reales ni base de usuarios. | Autenticación multifactor (MFA), sesiones seguras HTTP-only y roles RBAC (*Recepción*, *Médico*, *Dirección*). | `US$ 0 – 35 / mes` |
| **Correo transaccional / WhatsApp API** | Envío desde cliente con EmailJS (plantilla pública) y enlace directo a WhatsApp Web. | Backend transaccional (Resend / Amazon SES) + WhatsApp Business API oficial para confirmaciones y recordatorios. | `US$ 20 – 80 / mes` |
| **Seguridad y Ley N.° 29733 (Perú)** | Principio de minimización estricto: el formulario no recopila historias clínicas ni fotos médicas. | Cifrado TLS 1.3 en tránsito y AES-256 en reposo, registro ante el RNPDP, consentimiento informado y gestión de derechos ARCO. | `US$ 30 – 90 / mes` |

- **Inversión referencial total en infraestructura en la nube:** aproximadamente **`US$ 75 – 305 / mes`** según volumen mensual de pacientes, número de sedes, mensajería por WhatsApp Business API y almacenamiento clínico cifrado.
- En caso de migrar `src/services/emailService.js` a un endpoint backend autenticado, debe mantenerse la validación mínima en formulario público y reservar el historial clínico únicamente para sesiones médicas cifradas bajo la **Ley N.° 29733**.

---

## 4. Guía rápida de personalización

| Qué deseas cambiar | Archivo a editar |
|---|---|
| Marca, datos de contacto, horarios, enlaces de navegación y redes sociales | `src/data/siteConfig.js` |
| Traducciones completas `es` / `en` (catálogo, orientador, portal N3 y legales) | `src/data/translations.js` |
| Tratamientos, categorías, objetivos y paquetes promocionales | `src/data/treatments.js` |
| Staff médico (nombres, especialidades, CMP y perfiles) | `src/data/staff.js` |
| Preguntas frecuentes (FAQ) | `src/data/faq.js` |
| Estado compartido N3 (favoritos y solicitudes `localStorage`) | `src/context/ClinicN3Context.jsx` |
| Servicio de envío EmailJS y parámetros de plantilla | `src/services/emailService.js` |
| Paleta de colores (modo claro y oscuro) y tipografías | `src/styles/variables.css` |
| Logo e isotipo de pestaña | `public/favicon.svg` |
| Imágenes editoriales y fotos reales | Carpeta `public/img/` |

### Datos de ejemplo a reemplazar antes de publicar

- **Marca, teléfono, correo, sede, mapa y redes sociales:** `src/data/siteConfig.js` y `src/data/translations.js`.
- **Médicos y registros CMP (`CMP 00000`):** `src/data/staff.js`.
- **Tarifas promocionales referenciales (`S/ 320`, `S/ 450`, `S/ 890`):** `src/data/treatments.js`.
- **Razón social, RUC y correo ARCO para Política de Privacidad y Libro de Reclamaciones:** `src/data/siteConfig.js` y `src/data/translations.js`.
