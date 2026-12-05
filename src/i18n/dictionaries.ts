/**
 * Textos de la interfaz en español e inglés.
 * `es` define la forma; `en` debe tener exactamente las mismas claves.
 */

const es = {
  nav: {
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
    freeDiagnosis: "Agenda una demo gratuita",
    productsNote: "IA médica para el flujo clínico: detección temprana y priorización de casos.",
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
      "Health tech especializada en salud. Inteligencia artificial médica para detectar antes y tratar a tiempo.",
    products: "Productos",
    company: "Empresa",
    contact: "Contacto",
    rights: "Todos los derechos reservados.",
  },
  home: {
    hero: {
      line1: [{ t: "Inteligencia" }, { t: "artificial" }],
      line2: [{ t: "para" }, { t: "la" }, { t: "salud.", b: true, blue: true }],
      lead: "Somos una health tech especializada en salud: IA médica que ayuda a detectar cáncer, tumores, anemia y TBC a tiempo.",
      cta: "Solicita una demo",
      secondary: "Ver soluciones",
      scroll: "Bajar a soluciones",
      stats: [
        { value: "3", label: "Proyectos de IA en salud" },
        { value: "1.5M+", label: "Datos médicos" },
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
        nodule: "Cáncer",
        tb: "TBC",
        anemia: "Anemia",
        tumors: "Tumores",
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
      } as Record<string, { title: string; tagline: string; alt: string; label: string; status: string }>,
    },
    impact: {
      eyebrow: "Impacto",
      title: "Nuestro impacto,",
      highlight: "cuantificado",
      description: "IA médica entrenada y validada con datos clínicos reales.",
      stats: [
        "Proyectos de IA en salud",
        "Datos médicos",
        "Monitoreo de modelos en producción",
        "Para priorizar un estudio",
      ],
    },
    platform: {
      eyebrow: "Plataforma",
      title: "Plataforma clínica,",
      highlight: "rendimiento real",
      description:
        "IA médica integrada al flujo de trabajo del hospital, del estudio al informe.",
      items: [
        {
          title: "Visión clínica",
          desc: "Visor radiológico con detección asistida de tuberculosis y anemia, mapas de atención explicables y reportes listos para el médico.",
        },
        { title: "Cáncer de pulmón", desc: "Señala nódulos sospechosos en radiografías de tórax y prioriza los casos." },
        { title: "Anemia", desc: "Análisis hematológico asistido por inteligencia artificial." },
        { title: "AI Adoption Platform", desc: "Aprendizaje aplicado, mentoría y agentes para equipos de salud." },
        { title: "Integración clínica", desc: "Conexión con PACS, HIS y los sistemas de tu hospital." },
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
          lead: "Menos tiempo por estudio",
          desc: "La IA prioriza los casos urgentes para que el equipo médico se enfoque en el paciente.",
        },
        {
          title: "Acceso a diagnóstico",
          lead: "Detección temprana donde más se necesita",
          desc: "Llevamos apoyo diagnóstico a centros con pocos especialistas.",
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
        { value: "3", label: "Proyectos de IA en salud" },
        { value: "1.5M+", label: "Datos médicos" },
        { value: "12 s", label: "Para priorizar un estudio" },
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
        { title: "Datos", desc: "Estudios médicos anonimizados y anotados por especialistas." },
        { title: "Entrenamiento", desc: "Modelos de visión entrenados para cada patología." },
        { title: "Validación", desc: "Pruebas clínicas junto a médicos especialistas." },
        { title: "Despliegue", desc: "Integración en el flujo del hospital y monitoreo." },
        { title: "Evolución", desc: "Mejora continua con nuevos datos y patologías." },
      ],
      taglineA: "Donde otros empiezan amplio,",
      taglineB: "nosotros empezamos profundo.",
      paragraph:
        "Nos dedicamos solo a la salud. Entendemos a fondo la patología, los datos clínicos y el día a día del médico para construir IA que funciona en el hospital.",
      areas: ["Tuberculosis", "Cáncer de pulmón", "Anemia"],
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
          industry: "Radiología",
          title: "Detección de tuberculosis",
          result: "Modelo validado clínicamente con médicos especialistas.",
          metric: "Tuberculosis",
        },
        {
          industry: "Radiología",
          title: "Detección de cáncer de pulmón",
          result: "Señala nódulos sospechosos y prioriza los casos urgentes.",
          metric: "Cáncer de pulmón",
        },
        {
          industry: "Hematología",
          title: "Detección de anemia",
          result: "Análisis hematológico asistido por IA en tiempo real.",
          metric: "Anemia",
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
          q: "¿La IA reemplaza al médico?",
          a: "No. Nuestros modelos son apoyo al diagnóstico: señalan hallazgos y priorizan casos, y la decisión final siempre es del médico.",
        },
        {
          q: "¿Con qué datos se entrenan los modelos?",
          a: "Con más de 1.5 millones de datos médicos anonimizados, anotados y revisados por especialistas.",
        },
        {
          q: "¿Se integra con los sistemas de mi hospital?",
          a: "Sí. Nos conectamos con PACS, HIS y visores DICOM para que la IA trabaje dentro del flujo clínico existente.",
        },
        {
          q: "¿Cómo protegen los datos de los pacientes?",
          a: "Trabajamos con datos anonimizados, cifrado en tránsito y en reposo, y control de acceso por rol.",
        },
        {
          q: "¿Cómo empiezo?",
          a: "Agenda una demo: te mostramos el modelo con estudios reales y definimos juntos un piloto en tu centro.",
        },
      ],
    },
    cta: {
      titleA: "¿Listo para ver la",
      highlight: "diferencia",
      titleB: "?",
      description: "En una demo gratuita te mostramos la IA de Liryal con estudios reales y planificamos un piloto en tu centro.",
      primary: "Solicita una demo",
      secondary: "Conoce al equipo",
    },
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  nav: {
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
    freeDiagnosis: "Book a free demo",
    productsNote: "Medical AI for clinical workflows: early detection and case prioritization.",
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
      "Health tech focused on healthcare. Medical AI to detect earlier and treat in time.",
    products: "Products",
    company: "Company",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  home: {
    hero: {
      line1: [{ t: "Artificial" }, { t: "intelligence" }],
      line2: [{ t: "for" }, { t: "healthcare.", b: true, blue: true }],
      lead: "We are a health tech focused on healthcare: medical AI that helps detect cancer, tumors, anemia and TB in time.",
      cta: "Request a demo",
      secondary: "See solutions",
      scroll: "Scroll to solutions",
      stats: [
        { value: "3", label: "Healthcare AI projects" },
        { value: "1.5M+", label: "Medical data points" },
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
        nodule: "Cancer",
        tb: "TB",
        anemia: "Anemia",
        tumors: "Tumors",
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
      },
    },
    impact: {
      eyebrow: "Impact",
      title: "Our impact,",
      highlight: "quantified",
      description: "Medical AI trained and validated on real clinical data.",
      stats: [
        "Healthcare AI projects",
        "Medical data points",
        "Model monitoring in production",
        "To prioritize a study",
      ],
    },
    platform: {
      eyebrow: "Platform",
      title: "Clinical platform,",
      highlight: "real performance",
      description:
        "Medical AI built into the hospital workflow, from study to report.",
      items: [
        {
          title: "Clinical vision",
          desc: "Radiology viewer with assisted tuberculosis and anemia detection, explainable attention maps and physician-ready reports.",
        },
        { title: "Lung cancer", desc: "Flags suspicious nodules on chest X-rays and prioritizes cases." },
        { title: "Anemia", desc: "AI-assisted hematology analysis." },
        { title: "AI Adoption Platform", desc: "Applied learning, mentoring and agents for healthcare teams." },
        { title: "Clinical integration", desc: "Connects with PACS, HIS and your hospital systems." },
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
          lead: "Less time per study",
          desc: "AI prioritizes urgent cases so the medical team can focus on the patient.",
        },
        {
          title: "Access to diagnosis",
          lead: "Early detection where it is needed most",
          desc: "We bring diagnostic support to centers with few specialists.",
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
        { value: "3", label: "Healthcare AI projects" },
        { value: "1.5M+", label: "Medical data points" },
        { value: "12 s", label: "To prioritize a study" },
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
        { title: "Data", desc: "Anonymized medical studies annotated by specialists." },
        { title: "Training", desc: "Vision models trained for each condition." },
        { title: "Validation", desc: "Clinical testing alongside specialist physicians." },
        { title: "Deployment", desc: "Integration into the hospital workflow, with monitoring." },
        { title: "Evolve", desc: "Continuous improvement with new data and conditions." },
      ],
      taglineA: "Where others start broad,",
      taglineB: "we start deep.",
      paragraph:
        "We work only in healthcare. We deeply understand the condition, the clinical data and the physician's day to day to build AI that works in the hospital.",
      areas: ["Tuberculosis", "Lung cancer", "Anemia"],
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
          industry: "Radiology",
          title: "Tuberculosis detection",
          result: "Model clinically validated with specialist physicians.",
          metric: "Tuberculosis",
        },
        {
          industry: "Radiology",
          title: "Lung cancer detection",
          result: "Flags suspicious nodules and prioritizes urgent cases.",
          metric: "Lung cancer",
        },
        {
          industry: "Hematology",
          title: "Anemia detection",
          result: "Real-time AI-assisted hematology analysis.",
          metric: "Anemia",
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
          q: "Does the AI replace the physician?",
          a: "No. Our models are decision support: they flag findings and prioritize cases, and the final decision always belongs to the physician.",
        },
        {
          q: "What data are the models trained on?",
          a: "On more than 1.5 million anonymized medical data points, annotated and reviewed by specialists.",
        },
        {
          q: "Does it integrate with my hospital systems?",
          a: "Yes. We connect with PACS, HIS and DICOM viewers so the AI works inside the existing clinical workflow.",
        },
        {
          q: "How do you protect patient data?",
          a: "We work with anonymized data, encryption in transit and at rest, and role-based access control.",
        },
        {
          q: "How do I get started?",
          a: "Book a demo: we show you the model on real studies and plan a pilot at your center together.",
        },
      ],
    },
    cta: {
      titleA: "Ready to see the",
      highlight: "difference",
      titleB: "?",
      description: "In a free demo we show you Liryal's AI on real studies and plan a pilot at your center.",
      primary: "Request a demo",
      secondary: "Meet the team",
    },
  },
};

export const dictionaries = { es, en } as const;
