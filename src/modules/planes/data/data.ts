import type { Plan } from "./model";

interface PlanFeature {
  type: string;
  features: {
    name: string;
    expoSur: boolean;
    business: boolean;
    stand: boolean;
  }[];
}

export const planFeatures: PlanFeature[] = [
  {
    type: "Espacio y Ubicación",
    features: [
      {
        name: "Ubicación preferencial en la entrada",
        expoSur: false,
        business: true,
        stand: true,
      },
      {
        name: "Tamaño estándar del stand (3x3m)",
        expoSur: true,
        business: true,
        stand: true,
      },
      {
        name: "Diseño personalizable del stand",
        expoSur: false,
        business: false,
        stand: true,
      },
    ],
  },
  {
    type: "Marketing y Promoción",
    features: [
      {
        name: "Inclusión en el folleto del evento",
        expoSur: true,
        business: true,
        stand: true,
      },
      {
        name: "Promoción en redes sociales",
        expoSur: true,
        business: true,
        stand: true,
      },
      {
        name: "Logo en pancartas del evento",
        expoSur: false,
        business: true,
        stand: true,
      },
      {
        name: "Campaña exclusiva de email marketing",
        expoSur: false,
        business: false,
        stand: true,
      },
    ],
  },
  {
    type: "Servicios y Soporte",
    features: [
      {
        name: "Equipo de soporte en el lugar",
        expoSur: true,
        business: true,
        stand: true,
      },
      {
        name: "Refrescos de cortesía",
        expoSur: false,
        business: true,
        stand: true,
      },
      {
        name: "Área de almacenamiento dedicada",
        expoSur: false,
        business: false,
        stand: true,
      },
      {
        name: "Wi-Fi de alta velocidad",
        expoSur: true,
        business: true,
        stand: true,
      },
    ],
  },
  {
    type: "Oportunidades de Networking",
    features: [
      {
        name: "Acceso al salón VIP",
        expoSur: false,
        business: false,
        stand: true,
      },
      {
        name: "Eventos exclusivos de networking",
        expoSur: false,
        business: true,
        stand: true,
      },
      {
        name: "Espacio para ponencias",
        expoSur: false,
        business: false,
        stand: true,
      },
      {
        name: "Acceso a la base de datos de participantes",
        expoSur: true,
        business: true,
        stand: true,
      },
    ],
  },
];

export const plans: Plan[] = [
  {
    slug: "empresas",
    title: "Empresas Participantes EXPOSUR",
    price: 100,
    description: "Participa en la Rueda de Negocios",
    features: [
      "Acceso a todas las conferencias",
      "Networking básico",
      "Material promocional",
    ],
    populate: false,
  },
  {
    slug: "publico-general",
    title: "Empresas en General",
    price: 200,
    description: "Plan ideal para negocios emergentes",
    features: [
      "Acceso a todas las conferencias y paneles",
      "Networking avanzado",
      "Asesoría personalizada",
    ],
    populate: false,
  },
  {
    slug: "empresa-stand",
    title: "Empresa con stand Rueda de Negocios",
    price: 400,
    description: "Perfecto para empresas en expansión",
    features: [
      "Espacio para un stand de promoción",
      "Acceso VIP a eventos",
      "Promoción en material oficial",
    ],
    populate: false,
  },
];
