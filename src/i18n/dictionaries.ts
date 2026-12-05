/**
 * Textos de la interfaz en español e inglés.
 * `es` define la forma; `en` debe tener exactamente las mismas claves.
 */

const es = {
  nav: {
    services: "Servicios",
    products: "Productos",
    about: "Nosotros",
    blog: "Blog",
    contact: "Hablemos",
    main: "Principal",
    mobile: "Móvil",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    learnMore: "Conoce más",
    notSure: "¿No sabes por dónde empezar?",
    freeDiagnosis: "Agenda un diagnóstico gratuito",
    productsNote: "Productos de IA para el flujo clínico y la adopción en tu organización.",
    serviceItems: {
      "desarrollo-de-software-a-medida": {
        title: "Desarrollo a medida",
        desc: "Productos, plataformas y MVPs construidos con arquitectura escalable y entregas iterativas.",
      },
      "ia-y-automatizacion": {
        title: "IA y Automatización",
        desc: "Agentes, modelos y flujos automatizados en producción, no en demos.",
      },
    } as Record<string, { title: string; desc: string }>,
    productItems: {
      "reconocimiento-tuberculosis": {
        title: "Detección de Tuberculosis",
        desc: "Apoyo al diagnóstico médico con modelos de visión computacional.",
      },
      "deteccion-cancer-pulmon": {
        title: "Detección de Cáncer de Pulmón",
        desc: "Señala nódulos sospechosos en radiografías de tórax y prioriza los casos.",
      },
      "reconocimiento-anemia": {
        title: "Detección de Anemia",
        desc: "Análisis hematológico asistido por inteligencia artificial.",
      },
      "ai-adoption-platform": {
        title: "AI Adoption Platform",
        desc: "Aprendizaje aplicado, mentoría continua y agentes listos para adoptar IA.",
      },
    } as Record<string, { title: string; desc: string }>,
    theme: { toLight: "Cambiar a modo claro", toDark: "Cambiar a modo oscuro" },
    language: "Idioma",
    whatsapp: "Hola, quiero conversar con Liryal.",
  },
  footer: {
    tagline:
      "Consultora de software. Desarrollo a medida, IA en producción y productos digitales que impulsan tu negocio.",
    services: "Servicios",
    products: "Productos",
    company: "Empresa",
    contact: "Contacto",
    rights: "Todos los derechos reservados.",
  },
  home: {
    hero: {
      line1: [{ t: "Inteligencia" }, { t: "artificial" }],
      line2: [{ t: "que" }, { t: "transforma", b: true, blue: true }, { t: "decisiones." }],
      lead: "Desarrollo a medida, IA en producción y soluciones de visión clínica que convierten datos en decisiones.",
      cta: "Solicita una demo",
      secondary: "Ver soluciones",
      scroll: "Bajar a soluciones",
      stats: [
        { value: "100+", label: "Proyectos en producción" },
        { value: "15+", label: "Industrias atendidas" },
        { value: "3 sem", label: "Para un MVP funcional" },
      ],
      visual: {
        xray: "Radiografía de tórax con regiones marcadas por la IA",
        xrayTag: "Rx tórax · PA",
        doctor: "Radióloga revisando un estudio",
        heatmap: "Mapa de atención ViT sobre radiografía",
        monitor: "Radiografía de tórax en la estación de trabajo",
        alert: "Hallazgo sugestivo de TB",
        alertSub: "Caso priorizado · 12 s",
        action: "Acción recomendada",
        actionText: "Revisión por neumología en menos de 24 h",
        overlay: "Radiografía de tórax con mapa Grad-CAM superpuesto",
        relevance: "Relevancia",
        patient: "Paciente acompañado por la IA de Liryal",
        triage: "Triaje IA",
        nodule: "Nódulo pulmonar",
        tb: "Tuberculosis",
        report: "Informe listo",
        score: "Puntuación",
      },
    },
    quick: {
      aria: "Secciones de la página",
      items: {
        soluciones: "Soluciones",
        impacto: "Impacto",
        plataforma: "Plataforma",
        "ia-profunda": "IA profunda",
        casos: "Casos",
        contacto: "Contacto",
      } as Record<string, string>,
    },
    solutions: {
      title: "Soluciones de",
      highlight: "vanguardia",
      result: "Resultado",
      footnote: "Apoyo al diagnóstico",
      see: "Ver",
      items: {
        tuberculosis: {
          title: "Tuberculosis",
          tagline: "Detección asistida en radiografías de tórax",
          alt: "Radiografía de tórax con regiones de atención marcadas por la IA",
          label: "Rx tórax PA",
          status: "TB sospechosa",
        },
        anemia: {
          title: "Anemia",
          tagline: "Análisis hematológico apoyado por IA",
          alt: "Médica revisando un estudio en la estación de trabajo",
          label: "Hemograma",
          status: "Hb baja",
        },
        "ai-adoption": {
          title: "AI Adoption",
          tagline: "Aprendizaje, mentoría y agentes para tu equipo",
          alt: "Plataforma de Liryal con herramientas de análisis asistido",
          label: "Ruta de adopción",
          status: "En curso",
        },
        automatizacion: {
          title: "IA y Automatización",
          tagline: "Agentes y flujos en producción, no en demos",
          alt: "Flujo automatizado de revisión de estudios",
          label: "Flujo activo",
          status: "Completado",
        },
      } as Record<string, { title: string; tagline: string; alt: string; label: string; status: string }>,
    },
    impact: {
      eyebrow: "Impacto",
      title: "Nuestro impacto,",
      highlight: "cuantificado",
      description: "Resultados medibles en cada proyecto que llevamos a producción.",
      stats: [
        "Proyectos entregados",
        "Años de experiencia combinada",
        "Industrias atendidas",
        "Clientes satisfechos",
        "Monitoreo de modelos en producción",
        "Para un MVP típico",
        "Ahorradas al mes por cliente",
        "Consultas resueltas por agentes",
      ],
      weeks: " sem",
    },
    platform: {
      eyebrow: "Plataforma",
      title: "Plataforma integral,",
      highlight: "rendimiento real",
      description:
        "Un solo socio tecnológico para diseñar, construir y operar software inteligente de punta a punta.",
      items: [
        {
          title: "Visión clínica",
          desc: "Visor radiológico con detección asistida de tuberculosis y anemia, mapas de atención explicables y reportes listos para el médico.",
        },
        { title: "IA y Automatización", desc: "Agentes, modelos y flujos automatizados en producción." },
        { title: "Desarrollo a medida", desc: "Plataformas y MVPs con arquitectura escalable." },
        { title: "AI Adoption Platform", desc: "Aprendizaje aplicado, mentoría y agentes para tu equipo." },
        { title: "Consultoría e integración", desc: "Diagnóstico, roadmap e integración con tus sistemas." },
      ],
      tags: ["Tuberculosis", "Anemia", "Mapas ViT", "Reportes"],
    },
    value: {
      eyebrow: "Valor",
      title: "Líneas de valor",
      highlight: "optimizadas",
      description:
        "Tecnología diseñada para mover los indicadores que tu organización realmente necesita.",
      lines: [
        {
          title: "Mejores resultados",
          lead: "Decisiones más rápidas y precisas",
          desc: "Modelos validados que apoyan a tu equipo donde más importa.",
        },
        {
          title: "Eficiencia operativa",
          lead: "Menos tareas manuales",
          desc: "Automatizamos flujos repetitivos para que tu equipo se enfoque en lo estratégico.",
        },
        {
          title: "Viabilidad financiera",
          lead: "Retorno medible desde el primer sprint",
          desc: "Priorizamos por impacto y medimos cada entrega contra objetivos de negocio.",
        },
      ],
    },
    deep: {
      eyebrow: "Tecnología",
      title: "IA",
      highlight: "profunda",
      tabs: ["Validación", "Capacidades", "Proceso"],
      validationTitle: "Resultados probados en entornos reales, no solo en laboratorio.",
      validation: [
        { value: "15+", label: "Industrias atendidas" },
        { value: "100+", label: "Proyectos en producción" },
        { value: "3 sem", label: "Del diagnóstico al MVP" },
        { value: "24/7", label: "Monitoreo de modelos" },
      ],
      capabilities: [
        { title: "Priorización", desc: "Ordena casos y tareas por urgencia." },
        { title: "Localización", desc: "Señala dónde está el hallazgo." },
        { title: "Cuantificación", desc: "Mide y entrega métricas objetivas." },
        { title: "Caracterización", desc: "Clasifica patrones y anomalías." },
        { title: "Visualización", desc: "Mapas de atención explicables." },
        { title: "Seguimiento", desc: "Compara la evolución en el tiempo." },
      ],
      steps: [
        { title: "Diagnóstico", desc: "Entendemos el negocio, el stack y las prioridades." },
        { title: "Diseño", desc: "Arquitectura, UX y roadmap con entregas claras." },
        { title: "Desarrollo", desc: "Sprints ágiles con demos frecuentes." },
        { title: "Lanzamiento", desc: "Deploy, monitoreo y handoff sin sorpresas." },
        { title: "Evolución", desc: "Mejora continua y nuevas capacidades." },
      ],
      taglineA: "Donde otros empiezan amplio,",
      taglineB: "nosotros empezamos profundo.",
      paragraph:
        "Antes de escribir código entendemos a fondo el problema, los datos y el contexto operativo. Así construimos soluciones que funcionan en el día a día.",
      areas: ["Visión clínica", "Automatización", "Software a medida"],
    },
    trust: { title: "Con la confianza de", highlight: "organizaciones líderes" },
    cases: {
      eyebrow: "Casos",
      title: "Liryal en el",
      highlight: "mundo real",
      all: "Ver todos los casos",
      detail: "Ver detalle",
      items: [
        {
          industry: "Fintech",
          title: "Plataforma de pagos B2B",
          result: "Reducción del 40% en tiempo de onboarding de comercios.",
          metric: "-40% onboarding",
        },
        {
          industry: "Salud",
          title: "Motor de diagnóstico asistido",
          result: "Modelo en producción validado clínicamente con médicos especialistas.",
          metric: "Validación clínica",
        },
        {
          industry: "Retail",
          title: "Automatización de inventario",
          result: "Ahorro de 120 horas mensuales en operaciones manuales.",
          metric: "120h/mes",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonios",
      title: "Lo que dicen",
      highlight: "nuestros clientes",
      label: "Testimonio",
      items: [
        {
          quote:
            "Liryal entendió nuestro negocio desde el día uno. El MVP estuvo en producción en tres semanas y el equipo siguió iterando sin fricción.",
          role: "CTO",
        },
        {
          quote:
            "Pasamos de pruebas de IA en laboratorio a un agente que atiende el 60% de consultas internas. Eso es valor real.",
          role: "Director de Operaciones",
        },
        {
          quote:
            "La calidad del código y la comunicación técnica son de nivel senior. Recomendados para proyectos que no pueden fallar.",
          role: "Fundadora",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Lo que más",
      highlight: "nos preguntan",
      description: "¿No encuentras tu respuesta? Escríbenos y te respondemos en menos de 24 horas.",
      items: [
        {
          q: "¿Cuánto tarda un proyecto típico?",
          a: "Un MVP funcional suele estar listo en 3–6 semanas según alcance. Proyectos enterprise pueden extenderse con entregas por fases.",
        },
        {
          q: "¿Con qué tecnologías trabajan?",
          a: "Next.js, React, Node.js, Python, bases de datos SQL/NoSQL, cloud (AWS, GCP, Azure) y pipelines de IA (OpenAI, Anthropic, modelos open-source).",
        },
        {
          q: "¿Trabajan con equipos internos o reemplazan al equipo?",
          a: "Nos integramos con tu equipo: podemos liderar el desarrollo, reforzar capacidades o actuar como squad dedicado según la etapa del proyecto.",
        },
        {
          q: "¿Cómo estructuran los precios?",
          a: "Ofrecemos proyectos a precio fijo, time & material y squads mensuales. Definimos el modelo en el diagnóstico inicial según claridad del alcance.",
        },
        {
          q: "¿Ofrecen soporte post-lanzamiento?",
          a: "Sí. Incluimos planes de mantenimiento, monitoreo y evolución del producto para que el software siga aportando valor después del go-live.",
        },
      ],
    },
    cta: {
      titleA: "¿Listo para ver la",
      highlight: "diferencia",
      titleB: "?",
      description: "En una sesión gratuita definimos alcance, stack y el camino más rápido a valor.",
      primary: "Solicita una demo",
      secondary: "Conoce al equipo",
    },
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  nav: {
    services: "Services",
    products: "Products",
    about: "About",
    blog: "Blog",
    contact: "Let's talk",
    main: "Main",
    mobile: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    learnMore: "Learn more",
    notSure: "Not sure where to start?",
    freeDiagnosis: "Book a free assessment",
    productsNote: "AI products for clinical workflows and adoption across your organization.",
    serviceItems: {
      "desarrollo-de-software-a-medida": {
        title: "Custom software",
        desc: "Products, platforms and MVPs built on scalable architecture with iterative delivery.",
      },
      "ia-y-automatizacion": {
        title: "AI & Automation",
        desc: "Agents, models and automated workflows in production, not in demos.",
      },
    },
    productItems: {
      "reconocimiento-tuberculosis": {
        title: "Tuberculosis Detection",
        desc: "Clinical decision support powered by computer vision models.",
      },
      "deteccion-cancer-pulmon": {
        title: "Lung Cancer Detection",
        desc: "Flags suspicious nodules on chest X-rays and prioritizes cases.",
      },
      "reconocimiento-anemia": {
        title: "Anemia Detection",
        desc: "AI-assisted hematology analysis.",
      },
      "ai-adoption-platform": {
        title: "AI Adoption Platform",
        desc: "Applied learning, ongoing mentoring and ready-to-use agents to adopt AI.",
      },
    },
    theme: { toLight: "Switch to light mode", toDark: "Switch to dark mode" },
    language: "Language",
    whatsapp: "Hi, I would like to talk with Liryal.",
  },
  footer: {
    tagline:
      "Software consultancy. Custom development, AI in production and digital products that grow your business.",
    services: "Services",
    products: "Products",
    company: "Company",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  home: {
    hero: {
      line1: [{ t: "Artificial" }, { t: "intelligence" }],
      line2: [{ t: "that" }, { t: "transforms", b: true, blue: true }, { t: "decisions." }],
      lead: "Custom development, AI in production and clinical vision solutions that turn data into decisions.",
      cta: "Request a demo",
      secondary: "See solutions",
      scroll: "Scroll to solutions",
      stats: [
        { value: "100+", label: "Projects in production" },
        { value: "15+", label: "Industries served" },
        { value: "3 wks", label: "To a working MVP" },
      ],
      visual: {
        xray: "Chest X-ray with AI-highlighted regions",
        xrayTag: "Chest X-ray · PA",
        doctor: "Radiologist reviewing a study",
        heatmap: "ViT attention map over an X-ray",
        monitor: "Chest X-ray on the workstation",
        alert: "Finding suggestive of TB",
        alertSub: "Case prioritized · 12 s",
        action: "Recommended action",
        actionText: "Pulmonology review within 24 h",
        overlay: "Chest X-ray with Grad-CAM overlay",
        relevance: "Relevance",
        patient: "Patient supported by Liryal AI",
        triage: "AI triage",
        nodule: "Lung nodule",
        tb: "Tuberculosis",
        report: "Report ready",
        score: "Score"
      },
    },
    quick: {
      aria: "Page sections",
      items: {
        soluciones: "Solutions",
        impacto: "Impact",
        plataforma: "Platform",
        "ia-profunda": "Deep AI",
        casos: "Cases",
        contacto: "Contact",
      },
    },
    solutions: {
      title: "Cutting-edge",
      highlight: "solutions",
      result: "Result",
      footnote: "Decision support",
      see: "See",
      items: {
        tuberculosis: {
          title: "Tuberculosis",
          tagline: "Assisted detection on chest X-rays",
          alt: "Chest X-ray with AI attention regions",
          label: "Chest X-ray PA",
          status: "TB suspected",
        },
        anemia: {
          title: "Anemia",
          tagline: "AI-supported hematology analysis",
          alt: "Physician reviewing a study at the workstation",
          label: "Blood count",
          status: "Low Hb",
        },
        "ai-adoption": {
          title: "AI Adoption",
          tagline: "Learning, mentoring and agents for your team",
          alt: "Liryal platform with assisted analysis tools",
          label: "Adoption path",
          status: "In progress",
        },
        automatizacion: {
          title: "AI & Automation",
          tagline: "Agents and workflows in production, not in demos",
          alt: "Automated study review workflow",
          label: "Active flow",
          status: "Completed",
        },
      },
    },
    impact: {
      eyebrow: "Impact",
      title: "Our impact,",
      highlight: "quantified",
      description: "Measurable results in every project we take to production.",
      stats: [
        "Projects delivered",
        "Years of combined experience",
        "Industries served",
        "Satisfied clients",
        "Model monitoring in production",
        "For a typical MVP",
        "Hours saved per client each month",
        "Requests resolved by agents",
      ],
      weeks: " wks",
    },
    platform: {
      eyebrow: "Platform",
      title: "End-to-end platform,",
      highlight: "real performance",
      description:
        "One technology partner to design, build and run intelligent software end to end.",
      items: [
        {
          title: "Clinical vision",
          desc: "Radiology viewer with assisted tuberculosis and anemia detection, explainable attention maps and physician-ready reports.",
        },
        { title: "AI & Automation", desc: "Agents, models and automated workflows in production." },
        { title: "Custom software", desc: "Platforms and MVPs on scalable architecture." },
        { title: "AI Adoption Platform", desc: "Applied learning, mentoring and agents for your team." },
        { title: "Consulting & integration", desc: "Assessment, roadmap and integration with your systems." },
      ],
      tags: ["Tuberculosis", "Anemia", "ViT maps", "Reports"],
    },
    value: {
      eyebrow: "Value",
      title: "Optimized",
      highlight: "value lines",
      description: "Technology designed to move the metrics your organization really needs.",
      lines: [
        {
          title: "Better outcomes",
          lead: "Faster, more accurate decisions",
          desc: "Validated models that support your team where it matters most.",
        },
        {
          title: "Operational efficiency",
          lead: "Fewer manual tasks",
          desc: "We automate repetitive workflows so your team can focus on strategy.",
        },
        {
          title: "Financial viability",
          lead: "Measurable return from the first sprint",
          desc: "We prioritize by impact and measure every delivery against business goals.",
        },
      ],
    },
    deep: {
      eyebrow: "Technology",
      title: "Deep",
      highlight: "AI",
      tabs: ["Validation", "Capabilities", "Process"],
      validationTitle: "Results proven in real-world settings, not just in the lab.",
      validation: [
        { value: "15+", label: "Industries served" },
        { value: "100+", label: "Projects in production" },
        { value: "3 wks", label: "From assessment to MVP" },
        { value: "24/7", label: "Model monitoring" },
      ],
      capabilities: [
        { title: "Triage", desc: "Ranks cases and tasks by urgency." },
        { title: "Localization", desc: "Pinpoints where the finding is." },
        { title: "Quantification", desc: "Measures and delivers objective metrics." },
        { title: "Characterization", desc: "Classifies patterns and anomalies." },
        { title: "Visualization", desc: "Explainable attention maps." },
        { title: "Tracking", desc: "Compares changes over time." },
      ],
      steps: [
        { title: "Discovery", desc: "We understand the business, the stack and the priorities." },
        { title: "Design", desc: "Architecture, UX and a roadmap with clear deliverables." },
        { title: "Build", desc: "Agile sprints with frequent demos." },
        { title: "Launch", desc: "Deploy, monitoring and a smooth handoff." },
        { title: "Evolve", desc: "Continuous improvement and new capabilities." },
      ],
      taglineA: "Where others start broad,",
      taglineB: "we start deep.",
      paragraph:
        "Before writing code we deeply understand the problem, the data and the operational context. That is how we build solutions that work day to day.",
      areas: ["Clinical vision", "Automation", "Custom software"],
    },
    trust: { title: "Trusted by", highlight: "leading organizations" },
    cases: {
      eyebrow: "Cases",
      title: "Liryal in the",
      highlight: "real world",
      all: "See all cases",
      detail: "See details",
      items: [
        {
          industry: "Fintech",
          title: "B2B payments platform",
          result: "40% reduction in merchant onboarding time.",
          metric: "-40% onboarding",
        },
        {
          industry: "Healthcare",
          title: "Assisted diagnosis engine",
          result: "Model in production, clinically validated with specialist physicians.",
          metric: "Clinical validation",
        },
        {
          industry: "Retail",
          title: "Inventory automation",
          result: "120 hours saved every month on manual operations.",
          metric: "120h/month",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What our",
      highlight: "clients say",
      label: "Testimonial",
      items: [
        {
          quote:
            "Liryal understood our business from day one. The MVP was in production in three weeks and the team kept iterating without friction.",
          role: "CTO",
        },
        {
          quote:
            "We went from AI lab experiments to an agent that handles 60% of internal requests. That is real value.",
          role: "Head of Operations",
        },
        {
          quote:
            "Senior-level code quality and technical communication. Highly recommended for projects that cannot fail.",
          role: "Founder",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently",
      highlight: "asked questions",
      description: "Can't find your answer? Write to us and we'll reply within 24 hours.",
      items: [
        {
          q: "How long does a typical project take?",
          a: "A working MVP is usually ready in 3–6 weeks depending on scope. Enterprise projects can extend with phased deliveries.",
        },
        {
          q: "Which technologies do you work with?",
          a: "Next.js, React, Node.js, Python, SQL/NoSQL databases, cloud (AWS, GCP, Azure) and AI pipelines (OpenAI, Anthropic, open-source models).",
        },
        {
          q: "Do you work with in-house teams or replace them?",
          a: "We integrate with your team: we can lead development, reinforce capabilities or act as a dedicated squad depending on the project stage.",
        },
        {
          q: "How is pricing structured?",
          a: "We offer fixed-price projects, time & materials and monthly squads. We define the model during the initial assessment based on scope clarity.",
        },
        {
          q: "Do you offer post-launch support?",
          a: "Yes. We include maintenance, monitoring and product evolution plans so the software keeps delivering value after go-live.",
        },
      ],
    },
    cta: {
      titleA: "Ready to see the",
      highlight: "difference",
      titleB: "?",
      description: "In a free session we define scope, stack and the fastest path to value.",
      primary: "Request a demo",
      secondary: "Meet the team",
    },
  },
};

export const dictionaries = { es, en } as const;
