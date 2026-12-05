export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "doctor",
    question: "¿La IA reemplaza al médico?",
    answer:
      "No. Nuestros modelos son apoyo al diagnóstico: señalan hallazgos y priorizan casos, y la decisión final siempre es del médico.",
  },
  {
    id: "data",
    question: "¿Con qué datos se entrenan los modelos?",
    answer:
      "Con más de 1.5 millones de datos médicos anonimizados, anotados y revisados por especialistas.",
  },
  {
    id: "integration",
    question: "¿Se integra con los sistemas de mi hospital?",
    answer:
      "Sí. Nos conectamos con PACS, HIS y visores DICOM para que la IA trabaje dentro del flujo clínico existente.",
  },
  {
    id: "privacy",
    question: "¿Cómo protegen los datos de los pacientes?",
    answer:
      "Trabajamos con datos anonimizados, cifrado en tránsito y en reposo, y control de acceso por rol.",
  },
  {
    id: "start",
    question: "¿Cómo empiezo?",
    answer:
      "Agenda una demo: te mostramos el modelo con estudios reales y definimos juntos un piloto en tu centro.",
  },
];
