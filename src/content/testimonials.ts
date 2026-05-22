export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Liryal entendió nuestro negocio desde el día uno. El MVP estuvo en producción en tres semanas y el equipo siguió iterando sin fricción.",
    author: "María González",
    role: "CTO",
    company: "NovaPay",
  },
  {
    id: "2",
    quote:
      "Pasamos de pruebas de IA en laboratorio a un agente que atiende el 60% de consultas internas. Eso es valor real.",
    author: "Carlos Ruiz",
    role: "Director de Operaciones",
    company: "RetailPro",
  },
  {
    id: "3",
    quote:
      "La calidad del código y la comunicación técnica son de nivel senior. Recomendados para proyectos que no pueden fallar.",
    author: "Ana Martínez",
    role: "Fundadora",
    company: "MediScan",
  },
];
