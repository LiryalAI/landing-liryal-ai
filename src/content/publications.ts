/** Publicaciones del equipo (fuente: ORCID 0009-0008-1414-9398). */
export const ORCID_URL = "https://orcid.org/0009-0008-1414-9398";

export type Publication = {
  id: string;
  year: number;
  title: string;
  venue: string;
  type: "journal" | "conference";
  area: { es: string; en: string };
  url?: string;
  doi?: string;
};

export const PUBLICATIONS: Publication[] = [
  {
    id: "lung-cancer-kd",
    year: 2026,
    title:
      "Improving Lightweight Models for Lung Cancer Detection via Two-Stage Knowledge Distillation",
    venue: "International Conference on Information Management and Big Data",
    type: "conference",
    area: { es: "Cáncer de pulmón", en: "Lung cancer" },
  },
  {
    id: "anemia-vit-cnn",
    year: 2026,
    title:
      "Benchmarking Vision Transformers and CNNs for Detection of Anemia in Peripheral Blood Smear Images",
    venue: "International Journal of Online and Biomedical Engineering (iJOE)",
    type: "journal",
    area: { es: "Anemia · Hematología", en: "Anemia · Hematology" },
    url: "https://online-journals.org/index.php/i-joe/article/view/62470",
  },
  {
    id: "malnutrition-xai",
    year: 2026,
    title:
      "An Explainable Artificial Intelligence Framework for Chronic Malnutrition Surveillance in a National Health Information System: A CatBoost-SHAP Approach in Peru",
    venue: "Ingénierie des Systèmes d'Information",
    type: "journal",
    area: { es: "Salud pública · IA explicable", en: "Public health · Explainable AI" },
    doi: "10.18280/isi.310716",
    url: "https://doi.org/10.18280/isi.310716",
  },
  {
    id: "avocado-dl",
    year: 2026,
    title:
      "Lightweight Deep Learning Architectures for Avocado Disease and Pest Recognition: Two Case Studies with Laboratory Fruit and Field Leaf Images",
    venue: "Agriculture (MDPI)",
    type: "journal",
    area: { es: "Visión computacional · Agro", en: "Computer vision · Agriculture" },
    doi: "10.3390/agriculture16222524",
    url: "https://doi.org/10.3390/agriculture16222524",
  },
];
