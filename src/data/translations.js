/**
 * Diccionario centralizado bilingüe (es / en) para Ahri Clinic N3 (Nivel 3).
 * Redacción clínica natural y profesional para medicina estética.
 */
export const TRANSLATIONS = {
  es: {
    brand: {
      name: "Ahri Clinic N3",
      shortName: "Ahri Clinic",
      tagline: "Medicina Estética & Láser",
      demoBadge: "Plantilla Demo • Nivel 3 Personalizable",
      demoRibbonNote: "Contenido y datos de ejemplo editables",
      demoNotice:
        "Sitio de demostración comercial (Nivel 3). Los nombres, direcciones, teléfonos, precios y registros médicos mostrados son ficticios y deben reemplazarse antes de publicar.",
      dataDisclaimer: "Dato de ejemplo",
    },

    navbar: {
      menuLabel: "Navegación principal",
      mobileMenuLabel: "Menú móvil",
      openMenuAria: "Abrir menú de navegación",
      closeMenu: "Cerrar",
      drawerSuffix: "Menú",
      switchToEnAria: "Cambiar idioma a inglés",
      switchToEsAria: "Switch language to Spanish",
      themeToDarkAria: "Cambiar a modo oscuro",
      themeToLightAria: "Cambiar a modo claro",
      themeToDarkTitle: "Modo oscuro",
      themeToLightTitle: "Modo claro",
      ctaShort: "Solicitar evaluación",
      ctaDemo: "Solicitar evaluación (Demo)",
      whatsappExample: "WhatsApp (Ejemplo)",
      navItems: {
        inicio: "Inicio",
        tratamientos: "Tratamientos",
        orientador: "Orientador",
        proceso: "Proceso",
        promociones: "Paquetes",
        staff: "Staff",
        faq: "FAQ",
        seguimiento: "Portal N3",
      },
      treatmentDropdown: {
        Todas: "Todos los tratamientos",
        Facial: "Área Facial",
        Corporal: "Área Corporal",
        Láser: "Tecnología Láser",
      },
    },

    hero: {
      eyebrow: "ATENCIÓN POR MÉDICOS ESPECIALISTAS • ENFOQUE NATURAL",
      title: "Medicina estética responsable para resultados naturales y armónicos",
      subtitle:
        "Evaluación médica previa en cada caso, aparatología con certificación sanitaria y seguimiento personalizado sin exageraciones.",
      primaryCta: "Solicitar evaluación (Demo)",
      secondaryCta: "Consultar por WhatsApp",
      imageAlt: "Fotografía referencial del espacio clínico Ahri Clinic",
      statsAria: "Pilares de atención clínica",
      highlights: [
        { value: "Médicos colegiados", label: "Evaluación previa en cada caso" },
        { value: "Planes a tu medida", label: "Resultados sutiles y progresivos" },
        { value: "Tecnología médica", label: "Equipos con respaldo sanitario" },
      ],
    },

    treatments: {
      eyebrow: "Catálogo de tratamientos",
      title: "Procedimientos médicos organizados según tu objetivo",
      subtitle:
        "Filtra por área clínica u objetivo estético y revisa en qué consiste cada protocolo y sus cuidados esenciales.",
      filtersAria: "Filtros de tratamientos",
      searchLabel: "Buscar tratamiento",
      searchPlaceholder: "Ej. colágeno, manchas, láser, fotoprotección...",
      searchClearAria: "Limpiar búsqueda",
      categoryGroupLabel: "Categoría",
      categoryGroupAria: "Filtrar por categoría",
      objectiveGroupLabel: "Objetivo estético",
      objectiveGroupAria: "Filtrar por objetivo estético",
      categories: {
        Todas: "Todas",
        Facial: "Facial",
        Corporal: "Corporal",
        Láser: "Láser",
      },
      objectives: {
        Todos: "Todos",
        Rejuvenecimiento: "Rejuvenecimiento",
        "Manchas y Piel": "Manchas y Piel",
        Contorno: "Contorno",
        Depilación: "Depilación",
      },
      showingPrefix: "Mostrando",
      singularUnit: "tratamiento",
      pluralUnit: "tratamientos",
      resetBtn: "Ver todos",
      emptyText:
        "No encontramos tratamientos que coincidan con tu búsqueda o filtros actuales.",
      emptyFavoritesText:
        "Aún no tienes tratamientos guardados en favoritos. Pulsa el corazón en cualquier tarjeta para compararlos.",
      emptyResetBtn: "Ver todos los tratamientos",
      detailsBtn: "Detalles",
      favoritesFilterLabel: "Favoritos",
      compareBtn: "Comparar favoritos",
      addFavoriteAria: "Guardar en favoritos",
      removeFavoriteAria: "Quitar de favoritos",
      comparator: {
        title: "Comparador de protocolos guardados",
        clearBtn: "Vaciar favoritos",
        emptyHint: "Guarda al menos 2 tratamientos para compararlos lado a lado.",
        areaLabel: "Área",
        goalLabel: "Objetivo",
        durationLabel: "Duración referencial",
        evalLabel: "Evaluación médica previa",
        requestBtn: "Solicitar evaluación",
      },
      modal: {
        closeBtn: "Cerrar",
        ctaBtn: "Solicitar evaluación (Demo)",
        whatItIsHeading: "¿En qué consiste?",
        evalHeading: "¿Requiere evaluación médica previa?",
        careHeading: "Cuidados básicos orientativos",
      },
      items: {},
    },

    advisor: {
      eyebrow: "Orientador interactivo • Nivel 3",
      title: "Test orientador de servicios",
      subtitle:
        "Responde 3 preguntas breves para descubrir qué protocolo referencial y paquete se alinean mejor con lo que buscas.",
      disclaimerTitle: "Aviso clínico importante:",
      disclaimerBody:
        "Este test es únicamente una herramienta orientativa de servicios y no constituye diagnóstico ni prescripción médica. La indicación final requiere evaluación presencial por un médico colegiado.",
      stepLabel: "Paso",
      ofLabel: "de",
      backBtn: "Volver",
      restartBtn: "Reiniciar",
      resultTitle: "Orientación referencial sugerida",
      primaryMatchLabel: "Tratamiento principal recomendado",
      packageMatchLabel: "Paquete del mes sugerido",
      requestTreatmentBtn: "Solicitar evaluación de este tratamiento",
      requestPackageBtn: "Solicitar este paquete (Demo)",
      steps: [
        {
          id: "area",
          question: "¿Qué zona deseas priorizar?",
          options: [
            {
              value: "facial",
              label: "Rostro y piel",
              hint: "Luminosidad, firmeza facial o equilibrio armónico",
            },
            {
              value: "corporal",
              label: "Contorno corporal",
              hint: "Tonificación cutánea y modelado no invasivo",
            },
            {
              value: "laser",
              label: "Depilación o renovación láser",
              hint: "Tecnología lumínica médica en piel o vello",
            },
          ],
        },
        {
          id: "goal",
          question: "¿Cuál es tu objetivo principal?",
          options: [
            {
              value: "luminosidad",
              label: "Luminosidad y textura",
              hint: "Unificar tono, suavizar manchas o poros",
            },
            {
              value: "firmeza",
              label: "Firmeza y rejuvenecimiento",
              hint: "Mejorar elasticidad y estimular colágeno propio",
            },
            {
              value: "contorno",
              label: "Modelado o reducción localizada",
              hint: "Definir proporciones o tensar zonas específicas",
            },
            {
              value: "depilacion",
              label: "Reducción progresiva del vello",
              hint: "Ciclo láser con cabezal refrigerado",
            },
          ],
        },
        {
          id: "availability",
          question: "¿Qué disponibilidad prefieres?",
          options: [
            {
              value: "puntual",
              label: "Sesión puntual rápida",
              hint: "Protocolo breve con retorno inmediato a tu rutina",
            },
            {
              value: "progresivo",
              label: "Protocolo progresivo de varias sesiones",
              hint: "Cambios graduales y seguimiento por etapas",
            },
            {
              value: "paquete",
              label: "Evaluación integral + paquete del mes",
              hint: "Combinar valoración médica con oferta referencial",
            },
          ],
        },
      ],
      reasons: {
        depilacion:
          "Encaja con tu búsqueda de reducción progresiva y segura del vello mediante tecnología láser médica con enfriamiento por contacto.",
        corporalFirmeza:
          "Combina energía focalizada no invasiva ideal para acompañar objetivos progresivos de firmeza y textura corporal sin incapacidad.",
        corporalContorno:
          "Se adapta a tu prioridad corporal mediante calor dérmico controlado para mejorar la firmeza en zonas localizadas.",
        laserLuminosidad:
          "Ofrece estimulación lumínica suave para revitalizar el tono y la luminosidad con rápida reincorporación diaria.",
        laserRenovacion:
          "Protocolo láser de precisión enfocado en textura irregular, poros y renovación cutánea controlada.",
        facialLuminosidad:
          "Renovación dérmica controlada orientada a emparejar el tono, atenuar manchas superficiales y aportar luminosidad.",
        facialContorno:
          "Brinda soporte y equilibrio sutil de proporciones faciales respetando tu expresión natural.",
        facialFirmeza:
          "Estimula de manera gradual tu propio colágeno para favorecer firmeza y calidad cutánea natural.",
      },
    },

    process: {
      eyebrow: "Proceso clínico",
      title: "Tu atención en 3 pasos",
      subtitle:
        "Cuidamos cada etapa antes, durante y después de tu procedimiento para priorizar tu seguridad médica.",
      steps: [
        {
          step: "01",
          phase: "Antes",
          title: "Evaluación médica previa",
          description:
            "Un médico especialista analiza tu piel, anatomía y expectativas para confirmar si el procedimiento es seguro e indicado para ti.",
        },
        {
          step: "02",
          phase: "Durante",
          title: "Plan personalizado con aparatología certificada",
          description:
            "Aplicamos protocolos graduales con insumos trazables y equipos médicos calibrados, priorizando tu comodidad y la naturalidad.",
        },
        {
          step: "03",
          phase: "Después",
          title: "Seguimiento post-tratamiento",
          description:
            "Recibes indicaciones claras de fotoprotección y cuidados en casa, además de control médico programado según el procedimiento.",
        },
      ],
    },

    promotions: {
      eyebrow: "Promociones referenciales",
      title: "Paquetes del mes (Valores de ejemplo)",
      subtitle:
        "Tarifas ilustrativas de demostración. Todo paquete se confirma únicamente tras la evaluación médica presencial.",
      badge: "PACK DEL MES • OFERTA REFERENCIAL",
      ctaBtn: "Consultar oferta",
      packagePrefix: "Paquete:",
      items: {},
    },

    staff: {
      eyebrow: "Equipo médico (Datos de ejemplo)",
      title: "Staff médico especialista",
      subtitle:
        "Perfiles ficticios de demostración con formato listo para mostrar nombres, especialidades y colegiaturas reales de tu clínica.",
      viewProfileBtn: "Ver perfil",
      closeProfileBtn: "Cerrar perfil",
      modal: {
        focusHeading: "Área de enfoque",
        trainingHeading: "Formación referencial",
        approachHeading: "Enfoque clínico",
      },
      members: {},
    },

    faqLocation: {
      eyebrow: "Información práctica",
      title: "Preguntas frecuentes, horarios y sede",
      subtitle:
        "Respuestas claras sobre nuestra modalidad de evaluación médica y datos de contacto referenciales.",
      locationAria: "Horarios y ubicación referencial",
      locationTitle: "Sede y horarios (Ejemplo)",
      address: "Av. Ejemplo Clínico 123, Of. 402 — Distrito Referencial, Lima",
      coverageNote:
        "Sede y cobertura ficticias de demostración. Reemplaza esta dirección por la ubicación real de tu consultorio.",
      hoursHeading: "Horarios de atención referenciales",
      hours: [
        { day: "Lunes a Viernes", time: "09:00 a. m. – 07:30 p. m." },
        { day: "Sábados", time: "09:00 a. m. – 02:00 p. m." },
        { day: "Domingos y feriados", time: "Cerrado (Horario referencial)" },
      ],
      mapTitle: "Mapa referencial de ubicación en Lima",
      mapUnlockBtn: "Toca para interactuar con el mapa",
      mapLockBtn: "Bloquear mapa",
      mapReferenceNote:
        "Ubicación referencial de demostración en Lima. Reemplaza las coordenadas o el enlace del mapa por la dirección real de tu consultorio.",
      socialAria: "Redes sociales referenciales de demostración",
      socialTooltipSuffix: "Ejemplo",
      faqs: [],
    },

    evaluationForm: {
      eyebrow: "Modo Demostración • Nivel 3",
      title: "Solicitar evaluación médica",
      subtitle:
        "Completa este formulario referencial para recibir una confirmación de seguimiento por correo. Por seguridad y cumplimiento de la Ley N.° 29733, no solicitamos historial clínico, alergias ni fotografías médicas por este medio.",
      demoBannerTitle: "Aviso de Modo Demostración:",
      demoBannerBodyStart:
        "El envío de correo electrónico funciona de forma real mediante EmailJS para fines académicos, pero esta plantilla no está conectada a una agenda médica real ni",
      demoBannerBodyStrong: "confirma una cita clínica",
      preselectedTreatmentLabel: "Tratamiento preseleccionado:",
      preselectedPackageLabel: "Paquete preseleccionado:",
      clearSelectionBtn: "Quitar selección",
      errorSummarySingular:
        "Revisa el campo marcado abajo antes de enviar la solicitud. Tus datos ingresados se han conservado.",
      errorSummaryPlural: (count) =>
        `Revisa los ${count} campos marcados abajo antes de enviar la solicitud. Tus datos ingresados se han conservado.`,
      submitNetworkError:
        "No se pudo enviar la solicitud en este momento. Verifica tu conexión o las credenciales de EmailJS e intenta nuevamente.",
      fields: {
        fullName: {
          label: "Nombre completo *",
          placeholder: "Ej. María Fernanda Torres",
          errorMin: "Ingresa tu nombre completo (mínimo 3 caracteres).",
          errorSensitive:
            "Por seguridad (Ley N.° 29733), no incluyas información clínica o médica en este campo.",
        },
        phone: {
          label: "Celular (Perú) *",
          placeholder: "Ej. 987 654 321 o +51 987 654 321",
          errorInvalid: "Ingresa un número celular válido de 9 dígitos, ej. 987 654 321",
        },
        email: {
          label: "Correo electrónico *",
          placeholder: "nombre@ejemplo.pe",
          errorInvalid: "Ingresa un correo electrónico válido.",
        },
        treatment: {
          label: "Tratamiento de interés *",
          placeholder: "Selecciona una opción",
          individualGroup: "Tratamientos individuales",
          packagesGroup: "Paquetes y promociones",
          generalOption: "Orientación médica general",
          errorRequired: "Selecciona un tratamiento de interés.",
        },
        preferredDate: {
          label: "Fecha preferida *",
          hintDefault:
            "Lunes a Viernes: 09:00 – 19:30 • Sábado: turno único 09:00 – 14:00",
          hintPast: "Selecciona una fecha desde hoy en adelante.",
          hintSunday: "Domingos y feriados permanecemos cerrados.",
          hintSaturday: "Sábado: turno único 09:00 – 14:00",
          hintWeekday: "Lunes a Viernes: 09:00 – 19:30",
          errorRequired: "Selecciona una fecha preferida.",
          errorPast: "La fecha elegida no puede ser anterior a hoy.",
          errorSunday: "Elige un día entre lunes y sábado.",
        },
        timeSlot: {
          label: "Franja horaria preferida *",
          placeholderReady: "Selecciona una franja",
          placeholderNeedDate: "Elige fecha primero",
          errorRequired: "Selecciona una franja horaria preferida.",
          slots: {
            morning: "Mañana (09:00 – 12:30)",
            "early-afternoon": "Tarde temprana (12:30 – 16:00)",
            evening: "Tarde / Noche (16:00 – 19:30)",
            saturday: "Sábado (09:00 – 14:00)",
          },
        },
        privacy: {
          prefix: "Acepto la",
          link: "Política de Privacidad (Demo)",
          suffix: ". *",
          errorRequired: "Debes aceptar la Política de Privacidad demo para continuar.",
        },
      },
      submitBtn: "Enviar solicitud de evaluación",
      submittingBtn: "Enviando solicitud...",
      resetBtn: "Limpiar formulario",
      successModal: {
        title: "Solicitud enviada (Modo Demostración)",
        alertPrefix: "Confirmación enviada a",
        alertSuffix: "Esta demostración no confirma una cita médica real.",
        summaryHeading: "Resumen de la solicitud",
        codeLabel: "Código de seguimiento:",
        nameLabel: "Nombre:",
        treatmentLabel: "Tratamiento de interés:",
        dateLabel: "Fecha preferida:",
        slotLabel: "Franja horaria preferida:",
        trackInPortalBtn: "Seguir solicitud en Portal N3",
        closeBtn: "Entendido",
      },
    },

    portalN3: {
      eyebrow: "Ecosistema Nivel 3 • Demostración Interactiva",
      title: "Portal N3: Seguimiento y Gestión",
      subtitle:
        "Consulta el estado de tu solicitud en tiempo real local, prueba el panel simulado de recepción y revisa los recursos técnicos para un despliegue productivo.",
      tabsAria: "Secciones del Portal N3",
      tabs: {
        tracker: "Rastreador de Solicitud",
        staff: "Portal Staff / Recepción (Demo)",
        architecture: "Recursos y Costos (Cliente Real)",
      },
      statuses: {
        pending: "Pendiente de evaluación",
        confirmed: "Confirmada",
        reschedule: "Reprogramación sugerida",
        completed: "Atendida",
      },
      staffStatusOptions: {
        pending: "Pendiente",
        confirmed: "Confirmada",
        reschedule: "Reprogramar",
        completed: "Atendida",
      },
      tracker: {
        searchLabel: "Código de solicitud",
        searchPlaceholder: "Ej. SOL-204819",
        searchBtn: "Consultar",
        quickLabel: "Códigos de demostración rápida:",
        trySample1: "Probar SOL-204819",
        trySample2: "Probar SOL-204905",
        idleHint:
          "Ingresa tu código SOL-XXXXXX o pulsa uno de los botones rápidos para revisar el estado referencial.",
        notFoundTitle: "No encontramos ese código en el navegador actual",
        notFoundBody:
          "Verifica el formato SOL-XXXXXX o recuerda que en Modo Demo las nuevas solicitudes se guardan únicamente en este navegador.",
        codeLabel: "Código:",
        patientLabel: "Paciente:",
        treatmentLabel: "Tratamiento / Paquete:",
        dateLabel: "Fecha preferida:",
        slotLabel: "Franja horaria:",
        noteHeading: "Observación de recepción / staff",
        noStaffNote:
          "Solicitud registrada en cola de revisión. Recepción añadirá indicaciones cuando corresponda.",
        rescheduleAlert:
          "Recepción sugiere coordinar una nueva fecha o franja horaria por WhatsApp o teléfono.",
        progressHeading: "Progreso de atención",
        steps: [
          "Solicitud recibida",
          "Revisión de recepción",
          "Fecha confirmada",
          "Evaluación atendida",
        ],
        sampleDefaultNotes: {
          "SOL-204819":
            "Evaluación médica confirmada (dato de ejemplo). Acudir con el rostro limpio y sin maquillaje.",
          "SOL-204905":
            "Solicitud recibida (dato de ejemplo). Pendiente de validación de disponibilidad y fototipo.",
        },
      },
      staff: {
        gateTitle: "Panel simulado de Recepción y Staff Clínico",
        gateDesc:
          "Esta vista simula cómo el personal administrativo actualiza estados y notas de seguimiento. No utiliza contraseñas ni conecta con historias clínicas reales.",
        activateBtn: "Activar vista Staff (Demo)",
        activeBannerTitle: "Vista Staff / Recepción activa (Modo Demostración):",
        activeBannerBody:
          "Los cambios realizados aquí se guardan en este navegador y actualizan al instante el Rastreador del paciente.",
        closeBtn: "Cerrar vista Staff",
        kpis: {
          total: "Total solicitudes",
          pending: "Pendientes",
          confirmed: "Confirmadas",
        },
        statusFieldLabel: "Estado de la solicitud",
        noteFieldLabel: "Nota clínica / administrativa",
        notePlaceholder:
          "Ej. Confirmado con Dra. Vega; recordar acudir sin maquillaje.",
        saveNoteBtn: "Guardar nota",
        savedFeedback: "Actualizado",
        viewTrackerBtn: "Ver en rastreador",
      },
      architecture: {
        bannerTitle: "Guía transparente de transición a producción:",
        bannerBody:
          "Comparativa entre el entorno demostrativo actual (React + almacenamiento local + EmailJS) y una arquitectura clínica real escalable. Los rangos de inversión son referenciales de proveedores externos.",
        columns: {
          pillar: "Pilar técnico",
          demo: "Entorno Demo Actual (N3)",
          production: "Cliente Real (Producción)",
          cost: "Costo referencial mensual",
        },
        pillars: [
          {
            id: "hosting",
            name: "Alojamiento y CDN",
            demo: "Build estático en Vercel / Netlify con HTTPS y cabeceras HTTP básicas.",
            production:
              "Hosting gestionado con CDN global, WAF, certificados SSL automáticos y copias de despliegue.",
            cost: "US$ 0 – 25 / mes",
          },
          {
            id: "database",
            name: "Base de datos clínica y agendas",
            demo: "Persistencia local en navegador (localStorage) con datos de ejemplo.",
            production:
              "Base de datos PostgreSQL gestionada con respaldo diario, bloqueo de cupos en tiempo real y auditoría.",
            cost: "US$ 25 – 75 / mes",
          },
          {
            id: "auth",
            name: "Autenticación y control de roles",
            demo: "Acceso Staff simulado en 1 clic sin credenciales reales.",
            production:
              "Autenticación MFA, sesiones JWT/HTTP-only y permisos RBAC (Recepción, Médico, Dirección).",
            cost: "US$ 0 – 35 / mes",
          },
          {
            id: "messaging",
            name: "Correo transaccional / WhatsApp API",
            demo: "EmailJS desde cliente con plantilla pública y enlace directo a WhatsApp.",
            production:
              "API transaccional backend (Resend/SES) + WhatsApp Business API oficial para recordatorios automáticos.",
            cost: "US$ 20 – 80 / mes",
          },
          {
            id: "security",
            name: "Seguridad y Ley N.° 29733 (Perú)",
            demo: "Minimización estricta: no captura historias clínicas ni fotos médicas.",
            production:
              "Cifrado TLS 1.3 en tránsito y AES-256 en reposo, registro RNPDP, consentimiento informado y flujo ARCO.",
            cost: "US$ 30 – 90 / mes",
          },
        ],
        totalTitle: "Estimación mensual referencial de infraestructura en la nube:",
        totalRange: "US$ 75 – 305 / mes aprox.",
        totalNote:
          "Varía según volumen de pacientes, número de sedes, envíos de WhatsApp API y almacenamiento multimedia o clínico.",
      },
    },

    privacyPolicy: {
      title: "Política de Privacidad y Protección de Datos (Demo — Ley N.° 29733)",
      updatedLabel: "Texto modelo referencial — Personalizar con razón social real",
      closeBtn: "Entendido",
      sections: [
        {
          heading: "1. Carácter demostrativo y envío de correo (Nivel 3)",
          body: "Esta web corresponde a una plantilla clínica interactiva de Nivel 3 en Modo Demostración. Los datos mínimos ingresados en el formulario se transmiten mediante EmailJS y se registran localmente en tu navegador únicamente para demostración de seguimiento, sin almacenar historiales clínicos.",
        },
        {
          heading: "2. Finalidad prevista en implementación real (Ley N.° 29733)",
          body: "En una implementación clínica real, los datos mínimos solicitados (nombre completo, teléfono, correo, tratamiento de interés, fecha y franja horaria) deberán emplearse exclusivamente para coordinar una evaluación médica informativa, conforme a la Ley N.° 29733 (Ley de Protección de Datos Personales del Perú) y su reglamento.",
        },
        {
          heading: "3. Principio de minimización de datos sensibles",
          body: "Por seguridad y privacidad del paciente, este formulario comercial no recopila historial clínico, diagnósticos, alergias, medicación ni fotografías médicas. Dichos antecedentes se evalúan únicamente en consulta presencial bajo secreto médico.",
        },
        {
          heading: "4. Derechos ARCO",
          body: "En un entorno productivo, el titular deberá habilitar un canal oficial (por ejemplo, su correo corporativo verificado) para atender solicitudes de Acceso, Rectificación, Cancelación y Oposición (ARCO).",
        },
      ],
    },

    complaintsBook: {
      buttonLabel: "Libro de Reclamaciones (Demo)",
      title: "Libro de Reclamaciones Virtual (Modo Demostración)",
      badge: "Ley N.° 29571 — Código de Protección y Defensa del Consumidor",
      closeBtn: "Entendido",
      sections: [
        {
          heading: "1. Carácter demostrativo (Nivel 3)",
          body: "Esta web corresponde a una plantilla clínica interactiva de Nivel 3 en Modo Demostración. Actualmente no registra, almacena ni tramita reclamos o quejas reales.",
        },
        {
          heading: "2. Implementación real en Perú (Ley N.° 29571)",
          body: "En una clínica operativa en el Perú, este acceso dirige al Libro de Reclamaciones Virtual oficial del establecimiento de salud, con razón social, RUC, dirección física y código de hoja de reclamación conforme al D. S. N.° 011-2011-PCM.",
        },
        {
          heading: "3. Datos referenciales de ejemplo",
          body: "Razón social referencial: Ahri Clinic S.A.C. (Ejemplo) • RUC referencial: 20000000000 • Dirección ficticia: Av. Ejemplo Clínico 123, Of. 402 — Lima.",
        },
      ],
    },

    footer: {
      phoneLabel: "Teléfono",
      emailLabel: "Correo",
      navHeading: "Navegación",
      hoursHeading: "Horarios y sede (Ejemplo)",
      navItems: [
        { label: "Inicio", href: "#inicio" },
        { label: "Catálogo de tratamientos", href: "#tratamientos" },
        { label: "Orientador de servicios", href: "#orientador" },
        { label: "Tu atención en 3 pasos", href: "#proceso" },
        { label: "Paquetes referenciales", href: "#promociones" },
        { label: "Staff médico", href: "#staff" },
        { label: "Preguntas frecuentes", href: "#faq" },
        { label: "Solicitud de evaluación (Demo)", href: "#evaluacion" },
        { label: "Portal N3: Seguimiento", href: "#seguimiento" },
      ],
      bottomTitle:
        "Ahri Clinic N3 — Plantilla comercial Nivel 3 (Web Clínica Interactiva).",
      bottomNote:
        "Nota: No almacena historias clínicas ni confirma citas automáticamente.",
    },

    whatsapp: {
      ariaLabel: "WhatsApp de ejemplo (Modo Demo)",
      title: "WhatsApp de ejemplo (Modo Demo)",
      prefill:
        "Hola, estoy probando la plantilla demo de Ahri Clinic y deseo información referencial sobre una evaluación.",
    },

    modalCloseAria: "Cerrar ventana",
  },

  en: {
    brand: {
      name: "Ahri Clinic N3",
      shortName: "Ahri Clinic",
      tagline: "Aesthetic Medicine & Laser",
      demoBadge: "Demo Template • Level 3 Customizable",
      demoRibbonNote: "Editable sample copy and placeholder data",
      demoNotice:
        "Commercial demonstration website (Level 3). All names, addresses, phone numbers, pricing, and medical license numbers shown are fictional and must be replaced prior to launch.",
      dataDisclaimer: "Sample data",
    },

    navbar: {
      menuLabel: "Main navigation",
      mobileMenuLabel: "Mobile menu",
      openMenuAria: "Open navigation menu",
      closeMenu: "Close",
      drawerSuffix: "Menu",
      switchToEnAria: "Switch language to English",
      switchToEsAria: "Cambiar idioma a español",
      themeToDarkAria: "Switch to dark mode",
      themeToLightAria: "Switch to light mode",
      themeToDarkTitle: "Dark mode",
      themeToLightTitle: "Light mode",
      ctaShort: "Request evaluation",
      ctaDemo: "Request Evaluation (Demo)",
      whatsappExample: "WhatsApp (Sample)",
      navItems: {
        inicio: "Home",
        tratamientos: "Treatments",
        orientador: "Advisor",
        proceso: "Process",
        promociones: "Packages",
        staff: "Staff",
        faq: "FAQ",
        seguimiento: "Portal N3",
      },
      treatmentDropdown: {
        Todas: "All Treatments",
        Facial: "Facial Treatments",
        Corporal: "Body Contouring",
        Láser: "Laser Technology",
      },
    },

    hero: {
      eyebrow: "PHYSICIAN-LED CARE • NATURAL RESULTS",
      title: "Evidence-based aesthetic medicine for refined, natural-looking results",
      subtitle:
        "Comprehensive medical assessment before every procedure, certified medical-grade technology, and attentive post-treatment follow-up.",
      primaryCta: "Request Evaluation (Demo)",
      secondaryCta: "Inquire via WhatsApp",
      imageAlt: "Referential clinical interior photograph of Ahri Clinic",
      statsAria: "Clinical care pillars",
      highlights: [
        { value: "Licensed Physicians", label: "Medical evaluation for every case" },
        { value: "Tailored Plans", label: "Subtle, progressive enhancements" },
        { value: "Medical Technology", label: "Sanitary-certified equipment" },
      ],
    },

    treatments: {
      eyebrow: "Treatment catalog",
      title: "Medical procedures organized by your aesthetic goals",
      subtitle:
        "Filter by clinical area or aesthetic goal to review how each protocol works and its essential aftercare.",
      filtersAria: "Treatment filters",
      searchLabel: "Search treatment",
      searchPlaceholder: "E.g. collagen, dark spots, laser, sunscreen...",
      searchClearAria: "Clear search",
      categoryGroupLabel: "Category",
      categoryGroupAria: "Filter by category",
      objectiveGroupLabel: "Aesthetic Goal",
      objectiveGroupAria: "Filter by aesthetic goal",
      categories: {
        Todas: "All",
        Facial: "Facial",
        Corporal: "Body",
        Láser: "Laser",
      },
      objectives: {
        Todos: "All",
        Rejuvenecimiento: "Rejuvenation",
        "Manchas y Piel": "Tone & Texture",
        Contorno: "Contouring",
        Depilación: "Hair Removal",
      },
      showingPrefix: "Showing",
      singularUnit: "treatment",
      pluralUnit: "treatments",
      resetBtn: "Show all",
      emptyText:
        "No sample treatments match your current search or selected filters.",
      emptyFavoritesText:
        "You have no saved favorite treatments yet. Tap the heart icon on any card to compare protocols.",
      emptyResetBtn: "Show all treatments",
      detailsBtn: "Details",
      favoritesFilterLabel: "Favorites",
      compareBtn: "Compare favorites",
      addFavoriteAria: "Save to favorites",
      removeFavoriteAria: "Remove from favorites",
      comparator: {
        title: "Saved Protocol Comparison",
        clearBtn: "Clear favorites",
        emptyHint: "Save at least 2 treatments to compare them side by side.",
        areaLabel: "Area",
        goalLabel: "Goal",
        durationLabel: "Referential duration",
        evalLabel: "Prior medical evaluation",
        requestBtn: "Request evaluation",
      },
      modal: {
        closeBtn: "Close",
        ctaBtn: "Request Evaluation (Demo)",
        whatItIsHeading: "How does it work?",
        evalHeading: "Is a prior medical evaluation required?",
        careHeading: "Essential aftercare guidelines",
      },
      items: {
        "bioestimulacion-colageno": {
          title: "Collagen Biostimulation",
          duration: "45 min (referential)",
          summary:
            "Progressive medical protocol that supports dermal firmness and skin quality while preserving your natural features.",
          details: {
            whatItIs:
              "Physician-administered placement in targeted dermal planes to stimulate your own collagen production gradually without artificial volume.",
            requiresMedicalEval:
              "Yes. A mandatory prior medical assessment determines dosing, treatment areas, and screens for contraindications.",
            basicCare:
              "Avoid direct sun exposure, saunas, and intense workouts during the first 24–48 hours; wear broad-spectrum SPF 50+ sunscreen.",
          },
        },
        "peeling-despigmentante": {
          title: "Medical Brightening Peel",
          duration: "35 min (referential)",
          summary:
            "Controlled resurfacing of superficial skin layers to unify tone and visibly soften hyperpigmentation.",
          details: {
            whatItIs:
              "Supervised medical chemical exfoliation formulated with melanin-regulating actives tailored to your specific skin phototype.",
            requiresMedicalEval:
              "Yes. Our specialist assesses pigmentation type (melasma, lentigines, or post-inflammatory marks) before selecting the formula.",
            basicCare:
              "Strict sun protection every 3 hours, barrier-repair moisturizer, and temporary pause of at-home exfoliating acids as directed.",
          },
        },
        "armonizacion-suave": {
          title: "Conservative Facial Harmonization",
          duration: "50 min (referential)",
          summary:
            "Subtle facial proportion balance using biocompatible, resorbable medical-grade hyaluronic acid.",
          details: {
            whatItIs:
              "Anatomical planning across facial thirds to hydrate, offer discreet structural support, and soften creases without freezing expression.",
            requiresMedicalEval:
              "Yes. In-person clinical evaluation is essential to analyze facial symmetry, tissue quality, and a staged plan.",
            basicCare:
              "Avoid massaging or pressing the treated area unless instructed; sleep face-up the first night and avoid high heat for 48 hours.",
          },
        },
        "radiofrecuencia-corporal": {
          title: "Medical Body Radiofrequency",
          duration: "50 min (referential)",
          summary:
            "Controlled non-invasive dermal warming designed to improve skin firmness on the abdomen, arms, or thighs.",
          details: {
            whatItIs:
              "Regulated thermal energy technology targeting deep collagen fibers to complement non-surgical body toning protocols.",
            requiresMedicalEval:
              "Yes. Skin integrity, lifestyle habits, and absence of implanted electronic devices or contraindications are verified first.",
            basicCare:
              "Maintain proper oral hydration before and after each session; apply a gentle, fragrance-free moisturizer on the area.",
          },
        },
        "remodelacion-no-invasiva": {
          title: "Combined Body Contouring",
          duration: "60 min (referential)",
          summary:
            "Combined non-surgical sessions targeting skin texture and mild laxity with zero clinical downtime.",
          details: {
            whatItIs:
              "Physician-guided combination of superficial focused ultrasound and assisted drainage to support skin elasticity.",
            requiresMedicalEval:
              "Yes. The estimated number of sessions is tailored around realistic goals and individual body composition.",
            basicCare:
              "Immediate return to daily routines; consistent hydration and moderate physical activity are recommended.",
          },
        },
        "laser-fraccionado-piel": {
          title: "Fractional Resurfacing Laser",
          duration: "40 min (referential)",
          summary:
            "Precision light-based technology for uneven texture, enlarged pores, and superficial skin marks.",
          details: {
            whatItIs:
              "Fractional laser emission creating controlled micro-thermal zones while leaving surrounding healthy tissue intact for faster recovery.",
            requiresMedicalEval:
              "Yes. Skin phototype, recent sun exposure, and pre-treatment skin preparation must be evaluated beforehand.",
            basicCare:
              "Avoid direct sunlight for 14 days, apply the prescribed soothing balm, and wear broad-spectrum mineral sunscreen.",
          },
        },
        "laser-rejuvenecimiento-luminoso": {
          title: "Gentle Laser Photorejuvenation",
          duration: "35 min (referential)",
          summary:
            "Non-ablative light stimulation designed to restore radiance and even tone without heavy peeling.",
          details: {
            whatItIs:
              "Calibrated light pulses targeting diffuse redness and dull complexion across the face, neck, or décolleté.",
            requiresMedicalEval:
              "Yes. Prior aesthetic-dermatological diagnosis is required to calibrate safe energy settings.",
            basicCare:
              "Apply daily sunscreen, avoid physical scrubs for 7 days, and keep skin gently hydrated.",
          },
        },
        "depilacion-laser-diodo": {
          title: "Medical Laser Hair Removal",
          duration: "25–45 min (referential)",
          summary:
            "Progressive hair reduction with a chilled contact tip for enhanced comfort and epidermal safety.",
          details: {
            whatItIs:
              "Selective wavelength targeting the hair follicle with integrated contact cooling to protect the skin surface.",
            requiresMedicalEval:
              "Yes. Skin tone, hair thickness, and photosensitizing medications are reviewed before starting your cycle.",
            basicCare:
              "Arrive shaved (no waxing or tweezing beforehand), avoid sun 7 days before and after, and soothe with calming gel.",
          },
        },
      },
    },

    advisor: {
      eyebrow: "Interactive Advisor • Level 3",
      title: "Service Advisor Quiz",
      subtitle:
        "Answer 3 quick questions to discover which referential protocol and package best match your priorities.",
      disclaimerTitle: "Important clinical notice:",
      disclaimerBody:
        "This quiz is strictly an orientational service guide and does not constitute a medical diagnosis or prescription. Final clinical indication requires an in-person assessment by a licensed physician.",
      stepLabel: "Step",
      ofLabel: "of",
      backBtn: "Back",
      restartBtn: "Restart",
      resultTitle: "Suggested referential guidance",
      primaryMatchLabel: "Recommended primary treatment",
      packageMatchLabel: "Suggested monthly package",
      requestTreatmentBtn: "Request evaluation for this treatment",
      requestPackageBtn: "Request this package (Demo)",
      steps: [
        {
          id: "area",
          question: "Which area would you like to prioritize?",
          options: [
            {
              value: "facial",
              label: "Face & skin",
              hint: "Radiance, facial firmness, or balanced harmony",
            },
            {
              value: "corporal",
              label: "Body contour",
              hint: "Skin toning and non-invasive sculpting",
            },
            {
              value: "laser",
              label: "Laser hair removal or resurfacing",
              hint: "Medical light-based care for skin or hair",
            },
          ],
        },
        {
          id: "goal",
          question: "What is your main aesthetic goal?",
          options: [
            {
              value: "luminosidad",
              label: "Radiance & texture",
              hint: "Even out skin tone, soften spots, or refine pores",
            },
            {
              value: "firmeza",
              label: "Firmness & rejuvenation",
              hint: "Support elasticity and stimulate natural collagen",
            },
            {
              value: "contorno",
              label: "Sculpting or targeted contouring",
              hint: "Define proportions or firm localized areas",
            },
            {
              value: "depilacion",
              label: "Progressive hair reduction",
              hint: "Laser cycle with chilled contact cooling",
            },
          ],
        },
        {
          id: "availability",
          question: "Which schedule format do you prefer?",
          options: [
            {
              value: "puntual",
              label: "Single quick session",
              hint: "Focused protocol with immediate return to daily life",
            },
            {
              value: "progresivo",
              label: "Progressive multi-session protocol",
              hint: "Gradual enhancements with staged follow-up",
            },
            {
              value: "paquete",
              label: "Full evaluation + monthly package",
              hint: "Combine medical assessment with a referential offer",
            },
          ],
        },
      ],
      reasons: {
        depilacion:
          "Matches your goal of progressive, comfortable hair reduction using medical-grade contact-cooled laser technology.",
        corporalFirmeza:
          "Combines non-invasive focused energy ideal for progressive body firmness and skin texture goals without downtime.",
        corporalContorno:
          "Aligns with your body priority using controlled dermal heating to support firmness in targeted areas.",
        laserLuminosidad:
          "Delivers gentle light stimulation to refresh dull tone and radiance with fast return to daily routines.",
        laserRenovacion:
          "Precision fractional laser protocol focused on uneven texture, visible pores, and controlled resurfacing.",
        facialLuminosidad:
          "Controlled dermal renewal designed to unify tone, soften superficial dark spots, and restore radiance.",
        facialContorno:
          "Offers discreet structural support and subtle facial balance while preserving your natural expression.",
        facialFirmeza:
          "Gradually stimulates your own collagen to promote natural dermal firmness and skin quality.",
      },
    },

    process: {
      eyebrow: "Clinical workflow",
      title: "Your care in 3 steps",
      subtitle:
        "We guide every stage before, during, and after your procedure with medical safety as our top priority.",
      steps: [
        {
          step: "01",
          phase: "Before",
          title: "Prior medical assessment",
          description:
            "A specialist physician evaluates your skin, anatomy, and goals to confirm whether the treatment is safe and right for you.",
        },
        {
          step: "02",
          phase: "During",
          title: "Tailored plan with certified devices",
          description:
            "We perform gradual protocols using traceable clinical supplies and calibrated medical systems, prioritizing comfort and natural balance.",
        },
        {
          step: "03",
          phase: "After",
          title: "Post-treatment follow-up",
          description:
            "You receive clear sun-protection and home-care guidance along with scheduled medical check-ins when indicated.",
        },
      ],
    },

    promotions: {
      eyebrow: "Referential promotions",
      title: "Monthly Packages (Sample Pricing)",
      subtitle:
        "Illustrative demonstration rates. Every package is confirmed solely after an in-person medical evaluation.",
      badge: "PACK OF THE MONTH • REFERENTIAL OFFER",
      ctaBtn: "Inquire about offer",
      packagePrefix: "Package:",
      items: {
        "pack-luminosidad-facial": {
          title: "Radiance & Tone Protocol",
          includes:
            "Medical evaluation + 1 Gentle brightening peel + Guided sun-care plan",
          priceNote: "Referential / sample price (Subject to medical evaluation)",
        },
        "pack-depilacion-inicio": {
          title: "Laser Hair Removal Starter (Small Area)",
          includes:
            "Phototype assessment + 3 referential sessions for a small body area",
          priceNote: "Referential / sample price (Not a final medical quote)",
        },
        "pack-firmeza-natural": {
          title: "Natural Firmness Plan",
          includes:
            "Facial medical assessment + Collagen biostimulation session + Follow-up",
          priceNote: "Referential / sample price (For demonstration purposes only)",
        },
      },
    },

    staff: {
      eyebrow: "Medical team (Sample data)",
      title: "Specialist Medical Team",
      subtitle:
        "Fictional demonstration profiles structured to showcase verifiable physician names, specialties, and medical licenses.",
      viewProfileBtn: "View profile",
      closeProfileBtn: "Close profile",
      modal: {
        focusHeading: "Clinical focus",
        trainingHeading: "Referential credentials",
        approachHeading: "Clinical approach",
      },
      members: {
        "dra-valeria-rojas": {
          specialty: "Facial Aesthetic Medicine",
          cmp: "CMP 00000 • Sample data",
          focus: "Dermal biostimulation and conservative facial harmonization",
          profile: {
            bio: "Fictional demonstration profile. In the client's final version, this section presents the treating physician's verifiable clinical background.",
            training:
              "Doctor of Medicine • Referential Master's in Aesthetic & Anti-Aging Medicine (Sample).",
            approach:
              "Prioritizes individualized diagnosis, gradual protocols, and preserving natural facial expressiveness.",
          },
        },
        "dr-diego-montesinos": {
          specialty: "Laser & Aesthetic Dermatology",
          cmp: "CMP 00000 • Sample data",
          focus: "Laser protocols for pigmentation, texture, and diverse phototypes",
          profile: {
            bio: "Fictional demonstration profile designed to display verifiable medical credentials in a Level 3 clinic site.",
            training:
              "Doctor of Medicine • Referential Specialization in Medical Laser Platforms (Sample).",
            approach:
              "Assesses baseline skin health and calibrates every energy parameter to each patient's true skin sensitivity.",
          },
        },
        "dra-camila-pinedo": {
          specialty: "Comprehensive Rejuvenation",
          cmp: "CMP 00000 • Sample data",
          focus: "Medical chemical peels, skin quality, and preventive care",
          profile: {
            bio: "Fictional demonstration profile. Replace with the authorized biography of your clinic's specialist.",
            training:
              "Doctor of Medicine • Referential Diploma in Cosmetic Medicine & Skin Care (Sample).",
            approach:
              "Combines in-clinic procedures with simple, evidence-based daily skincare routines.",
          },
        },
        "dr-andres-molina": {
          specialty: "Body Aesthetic Medicine",
          cmp: "CMP 00000 • Sample data",
          focus: "Non-invasive body technologies and skin tightening",
          profile: {
            bio: "Fictional demonstration profile reserved for presenting clinical experience and body aesthetic care areas.",
            training:
              "Doctor of Medicine • Referential Training in Non-Invasive Aesthetic Devices (Sample).",
            approach:
              "Sets realistic goals centered on tissue health and attentive support throughout every session.",
          },
        },
      },
    },

    faqLocation: {
      eyebrow: "Practical information",
      title: "Frequently asked questions, hours & location",
      subtitle:
        "Clear answers about our medical assessment process and referential clinic contact details.",
      locationAria: "Hours and referential location",
      locationTitle: "Location & hours (Sample)",
      address: "123 Sample Clinical Ave, Suite 402 — Referential District, Lima",
      coverageNote:
        "Fictional clinic address and service area for demonstration. Replace with your practice's actual address.",
      hoursHeading: "Referential clinic hours",
      hours: [
        { day: "Monday to Friday", time: "09:00 a.m. – 07:30 p.m." },
        { day: "Saturdays", time: "09:00 a.m. – 02:00 p.m." },
        { day: "Sundays & holidays", time: "Closed (Referential hours)" },
      ],
      mapTitle: "Referential clinic location map in Lima",
      mapUnlockBtn: "Tap to interact with map",
      mapLockBtn: "Lock map",
      mapReferenceNote:
        "Referential demonstration location in Lima. Replace the coordinates or map link with your clinic's real address.",
      socialAria: "Referential demonstration social links",
      socialTooltipSuffix: "Sample",
      faqs: [
        {
          id: "evaluacion-previa",
          question:
            "Why is a medical evaluation required before every treatment?",
          answer:
            "Aesthetic medicine works on living tissue. A prior medical assessment confirms that the procedure suits your skin type, screens out contraindications, and aligns realistic expectations.",
        },
        {
          id: "tiempo-recuperacion",
          question: "Do treatments require downtime or time off work?",
          answer:
            "Most gentle facial, body, and non-ablative laser protocols allow you to resume daily activities the same day, following basic aftercare such as avoiding direct sun exposure.",
        },
        {
          id: "sesiones-necesarias",
          question: "How many sessions are typically recommended?",
          answer:
            "It depends on your aesthetic goal and individual skin response. During your medical assessment, our physician outlines a staged plan without making unrealistic promises.",
        },
        {
          id: "formulario-demo",
          question:
            "Does submitting this web form automatically confirm an appointment?",
          answer:
            "No. This template runs in Demonstration Mode (Level 3): it sends an informational follow-up notification via EmailJS and stores the tracking code locally in your browser without booking real medical appointments.",
        },
        {
          id: "datos-sensibles",
          question:
            "Should I send medical photos or my clinical history through the web form?",
          answer:
            "No. To protect your privacy under Law No. 29733, the web form only requests minimal contact details. Medical history and diagnoses are reviewed strictly in person.",
        },
        {
          id: "preparacion-laser",
          question:
            "How should I prepare before a laser treatment session?",
          answer:
            "Avoid direct sun exposure or tanning for at least 7 days beforehand, pause self-tanners, and arrive with clean, makeup-free skin in the treatment area as advised by your physician.",
        },
        {
          id: "reprogramacion-evaluacion",
          question: "Can I reschedule my medical evaluation if needed?",
          answer:
            "Yes. In an active clinic setting, we recommend notifying at least 24 hours in advance by phone or WhatsApp so your time slot can be reassigned smoothly.",
        },
        {
          id: "paquetes-referenciales",
          question:
            "Are referential packages adjusted if the physician recommends another protocol?",
          answer:
            "Yes. Displayed packages are orientational; if your medical evaluation indicates a safer or more suitable procedure for your skin, the plan is tailored strictly to your clinical needs.",
        },
      ],
    },

    evaluationForm: {
      eyebrow: "Demo Mode • Level 3",
      title: "Request a medical evaluation",
      subtitle:
        "Complete this referential form to receive an email follow-up confirmation. To protect your privacy under Law No. 29733, we never request medical history, allergies, or clinical photos here.",
      demoBannerTitle: "Demonstration Mode Notice:",
      demoBannerBodyStart:
        "Email delivery runs live via EmailJS for academic demonstration, but this template is not connected to an active clinic calendar and",
      demoBannerBodyStrong: "never confirms a real medical appointment",
      preselectedTreatmentLabel: "Selected treatment:",
      preselectedPackageLabel: "Selected package:",
      clearSelectionBtn: "Clear selection",
      errorSummarySingular:
        "Please review the highlighted field below before submitting. Your entered information has been preserved.",
      errorSummaryPlural: (count) =>
        `Please review the ${count} highlighted fields below before submitting. Your entered information has been preserved.`,
      submitNetworkError:
        "Unable to send your request right now. Please check your internet connection or EmailJS credentials and try again.",
      fields: {
        fullName: {
          label: "Full name *",
          placeholder: "E.g. Maria Fernanda Torres",
          errorMin: "Please enter your full name (at least 3 characters).",
          errorSensitive:
            "For privacy (Law No. 29733), do not include clinical or medical details in this field.",
        },
        phone: {
          label: "Mobile phone (Peru) *",
          placeholder: "E.g. 987 654 321 or +51 987 654 321",
          errorInvalid:
            "Enter a valid 9-digit mobile number starting with 9, e.g. 987 654 321",
        },
        email: {
          label: "Email address *",
          placeholder: "name@example.pe",
          errorInvalid: "Please enter a valid email address.",
        },
        treatment: {
          label: "Treatment of interest *",
          placeholder: "Select an option",
          individualGroup: "Individual Treatments",
          packagesGroup: "Packages & Promotions",
          generalOption: "General medical consultation",
          errorRequired: "Please select a treatment or package of interest.",
        },
        preferredDate: {
          label: "Preferred date *",
          hintDefault:
            "Mon–Fri: 09:00 – 19:30 • Saturday single shift: 09:00 – 14:00",
          hintPast: "Please choose today or a future date.",
          hintSunday: "We are closed on Sundays and holidays.",
          hintSaturday: "Saturday single shift: 09:00 – 14:00",
          hintWeekday: "Monday to Friday: 09:00 – 19:30",
          errorRequired: "Please select a preferred date.",
          errorPast: "The selected date cannot be in the past.",
          errorSunday: "Please choose a day from Monday to Saturday.",
        },
        timeSlot: {
          label: "Preferred time slot *",
          placeholderReady: "Select a time slot",
          placeholderNeedDate: "Choose date first",
          errorRequired: "Please select a preferred time slot.",
          slots: {
            morning: "Morning (09:00 – 12:30)",
            "early-afternoon": "Early afternoon (12:30 – 16:00)",
            evening: "Afternoon (14:30 – 19:30)",
            saturday: "Saturday single shift (09:00 – 14:00)",
          },
        },
        privacy: {
          prefix: "I accept the",
          link: "Privacy Policy (Demo)",
          suffix: ". *",
          errorRequired:
            "You must accept the demo Privacy Policy to continue.",
        },
      },
      submitBtn: "Send evaluation request",
      submittingBtn: "Sending request...",
      resetBtn: "Clear form",
      successModal: {
        title: "Request sent (Demonstration Mode)",
        alertPrefix: "Confirmation sent to",
        alertSuffix: "This demonstration does not confirm a real medical appointment.",
        summaryHeading: "Request summary",
        codeLabel: "Reference code:",
        nameLabel: "Name:",
        treatmentLabel: "Treatment of interest:",
        dateLabel: "Preferred date:",
        slotLabel: "Preferred time slot:",
        trackInPortalBtn: "Track request in Portal N3",
        closeBtn: "Got it",
      },
    },

    portalN3: {
      eyebrow: "Level 3 Ecosystem • Interactive Demo",
      title: "Portal N3: Tracking & Management",
      subtitle:
        "Check your local request status in real time, test the simulated reception dashboard, and review the technical resources for a live clinic deployment.",
      tabsAria: "Portal N3 sections",
      tabs: {
        tracker: "Request Tracker",
        staff: "Staff / Reception Portal (Demo)",
        architecture: "Resources & Costs (Live Client)",
      },
      statuses: {
        pending: "Pending review",
        confirmed: "Confirmed",
        reschedule: "Rescheduling suggested",
        completed: "Completed",
      },
      staffStatusOptions: {
        pending: "Pending",
        confirmed: "Confirmed",
        reschedule: "Reschedule",
        completed: "Completed",
      },
      tracker: {
        searchLabel: "Request code",
        searchPlaceholder: "E.g. SOL-204819",
        searchBtn: "Look up",
        quickLabel: "Quick demo lookup:",
        trySample1: "Try SOL-204819",
        trySample2: "Try SOL-204905",
        idleHint:
          "Enter your SOL-XXXXXX code or click a quick demo button above to view its referential status.",
        notFoundTitle: "Code not found in this browser",
        notFoundBody:
          "Please verify the SOL-XXXXXX format or note that in Demo Mode newly submitted requests are stored only in your current browser.",
        codeLabel: "Code:",
        patientLabel: "Patient:",
        treatmentLabel: "Treatment / Package:",
        dateLabel: "Preferred date:",
        slotLabel: "Preferred time slot:",
        noteHeading: "Reception / staff note",
        noStaffNote:
          "Request queued for review. Reception will add scheduling notes once reviewed.",
        rescheduleAlert:
          "Reception suggests coordinating an alternate date or time slot via WhatsApp or phone.",
        progressHeading: "Care progress",
        steps: [
          "Request received",
          "Reception review",
          "Date confirmed",
          "Visit completed",
        ],
        sampleDefaultNotes: {
          "SOL-204819":
            "Medical evaluation confirmed (sample data). Please arrive with clean, makeup-free skin.",
          "SOL-204905":
            "Request received (sample data). Pending availability check and skin phototype review.",
        },
      },
      staff: {
        gateTitle: "Simulated Reception & Clinical Staff Dashboard",
        gateDesc:
          "This view simulates how administrative staff update request statuses and follow-up notes. It requires no login and stores no real clinical histories.",
        activateBtn: "Enable Staff View (Demo)",
        activeBannerTitle: "Staff / Reception View active (Demonstration Mode):",
        activeBannerBody:
          "Updates saved here persist locally in your browser and immediately update the patient Request Tracker.",
        closeBtn: "Exit Staff View",
        kpis: {
          total: "Total requests",
          pending: "Pending",
          confirmed: "Confirmed",
        },
        statusFieldLabel: "Request status",
        noteFieldLabel: "Clinical / administrative note",
        notePlaceholder:
          "E.g. Confirmed with Dr. Vega; arrive with makeup-free skin.",
        saveNoteBtn: "Save note",
        savedFeedback: "Updated",
        viewTrackerBtn: "View in tracker",
      },
      architecture: {
        bannerTitle: "Transparent production readiness roadmap:",
        bannerBody:
          "Side-by-side comparison between the current Level 3 demo setup (React + local storage + EmailJS) and a scalable live clinical deployment. Monthly estimates reflect third-party cloud infrastructure.",
        columns: {
          pillar: "Technical pillar",
          demo: "Current Demo Setup (N3)",
          production: "Live Client (Production)",
          cost: "Referential monthly cost",
        },
        pillars: [
          {
            id: "hosting",
            name: "Hosting & CDN",
            demo: "Static build on Vercel / Netlify with HTTPS and basic HTTP security headers.",
            production:
              "Managed hosting with global CDN, WAF protection, automated SSL, and atomic rollbacks.",
            cost: "US$ 0 – 25 / mo",
          },
          {
            id: "database",
            name: "Clinical database & scheduling",
            demo: "Browser-local persistence (localStorage) seeded with sample records.",
            production:
              "Managed PostgreSQL database with daily backups, real-time slot locking, and audit logs.",
            cost: "US$ 25 – 75 / mo",
          },
          {
            id: "auth",
            name: "Authentication & role-based access",
            demo: "One-click simulated Staff view with no live credentials.",
            production:
              "MFA login, HTTP-only session tokens, and strict RBAC roles (Reception, Physician, Admin).",
            cost: "US$ 0 – 35 / mo",
          },
          {
            id: "messaging",
            name: "Transactional email / WhatsApp API",
            demo: "Client-side EmailJS public template plus standard WhatsApp link.",
            production:
              "Server-side transactional email (Resend/SES) + official WhatsApp Business API reminders.",
            cost: "US$ 20 – 80 / mo",
          },
          {
            id: "security",
            name: "Security & Law No. 29733 (Peru)",
            demo: "Strict data minimization: no medical history or clinical photo uploads.",
            production:
              "TLS 1.3 in transit & AES-256 encryption at rest, RNPDP registration, consent logs, and ARCO workflow.",
            cost: "US$ 30 – 90 / mo",
          },
        ],
        totalTitle: "Estimated referential monthly cloud infrastructure:",
        totalRange: "Approx. US$ 75 – 305 / month",
        totalNote:
          "Scales with patient volume, number of clinic branches, WhatsApp Business conversation volume, and encrypted record storage.",
      },
    },

    privacyPolicy: {
      title: "Privacy & Data Protection Policy (Demo — Law No. 29733)",
      updatedLabel: "Sample template text — Customize with real legal entity",
      closeBtn: "Got it",
      sections: [
        {
          heading: "1. Demonstration scope and email transmission (Level 3)",
          body: "This website is an interactive Level 3 clinical template running in Demonstration Mode. Minimal contact details submitted through the form are transmitted via EmailJS and stored locally in your browser solely for tracking demonstration, without storing clinical records.",
        },
        {
          heading: "2. Intended purpose in live deployment (Law No. 29733)",
          body: "In a live clinical implementation, minimal requested data (full name, mobile phone, email, treatment of interest, preferred date, and time slot) must be used exclusively to coordinate an informational medical assessment in compliance with Peru's Personal Data Protection Law (Law No. 29733).",
        },
        {
          heading: "3. Data minimization principle for sensitive information",
          body: "For patient privacy and security, this commercial form never collects medical histories, diagnoses, allergies, medications, or clinical photographs. Those details are reviewed strictly during an in-person consultation under medical confidentiality.",
        },
        {
          heading: "4. ARCO rights",
          body: "In production, the clinic must provide an official contact channel (such as its verified corporate email) to handle Access, Rectification, Cancellation, and Opposition (ARCO) requests.",
        },
      ],
    },

    complaintsBook: {
      buttonLabel: "Complaints Book (Demo)",
      title: "Virtual Complaints Book (Demonstration Mode)",
      badge: "Law No. 29571 — Consumer Protection and Defense Code",
      closeBtn: "Got it",
      sections: [
        {
          heading: "1. Demonstration notice (Level 3)",
          body: "This website is an interactive Level 3 clinical template running in Demonstration Mode. It currently does not register, store, or process real complaints or claims.",
        },
        {
          heading: "2. Live deployment in Peru (Law No. 29571)",
          body: "In an operating healthcare facility in Peru, this link directs patients to the clinic's official Virtual Complaints Book, displaying corporate name, RUC tax ID, physical address, and numbered claim receipt per Supreme Decree No. 011-2011-PCM.",
        },
        {
          heading: "3. Sample placeholder clinic details",
          body: "Sample corporate name: Ahri Clinic S.A.C. (Sample) • Sample RUC: 20000000000 • Fictional address: 123 Sample Clinical Ave, Suite 402 — Lima.",
        },
      ],
    },

    footer: {
      phoneLabel: "Phone",
      emailLabel: "Email",
      navHeading: "Navigation",
      hoursHeading: "Hours & location (Sample)",
      navItems: [
        { label: "Home", href: "#inicio" },
        { label: "Treatment catalog", href: "#tratamientos" },
        { label: "Service advisor", href: "#orientador" },
        { label: "Your care in 3 steps", href: "#proceso" },
        { label: "Referential packages", href: "#promociones" },
        { label: "Medical team", href: "#staff" },
        { label: "Frequently asked questions", href: "#faq" },
        { label: "Request evaluation (Demo)", href: "#evaluacion" },
        { label: "Portal N3: Tracking", href: "#seguimiento" },
      ],
      bottomTitle:
        "Ahri Clinic N3 — Level 3 Commercial Template (Interactive Clinical Web).",
      bottomNote:
        "Note: Does not store clinical histories or automatically confirm appointments.",
    },

    whatsapp: {
      ariaLabel: "Sample WhatsApp link (Demo Mode)",
      title: "Sample WhatsApp link (Demo Mode)",
      prefill:
        "Hello, I am testing the Ahri Clinic demo template and would like referential information about a medical evaluation.",
    },

    modalCloseAria: "Close dialog",
  },
};
