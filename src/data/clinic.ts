import heroClinicImg from "@/assets/hero-clinic.jpg";
import heroClinicAltImg from "@/assets/hero-clinic.jpeg";
import heroClinicOldImg from "@/assets/hero-clinic_old.jpg";
import chamarizImg from "@/assets/chamariz.jpg";

export const CLINIC_INFO = {
  name: "Espaço Pés",
  fullName: "Espaço Pés - Podologia, Especialização e Saúde",
  specialist: "Dayane Camarinha",
  phoneDisplay: "(11) 94757-8967",
  whatsappNumber: "5511947578967",
  email: "espacopes1@gmail.com",
  instagramHandle: "@espacopes.podologia",
  instagramUrl: "https://www.instagram.com/espacopes.podologia",
  addressLine1: "Rua Senador Dantas, 484 (Sala 6A)",
  addressLine2: "Casarão Maestro Berti - Centro",
  addressCity: "Mogi das Cruzes - SP",
  fullAddress: "Rua Senador Dantas, 484 (Sala 6A) - Casarão Maestro Berti - Centro, Mogi das Cruzes - SP",
  hoursWeek: "Segunda a sexta: 08h às 18h",
  hoursSaturday: "Sábado: 09h às 17h",
  lat: -23.52367,
  lng: -46.18803,
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Rua%20Senador%20Dantas%2C%20484%20-%20Centro%2C%20Mogi%20das%20Cruzes%20-%20SP&t=m&z=16&output=embed&iwloc=near",
  mapsUrl:
    "https://maps.google.com/?q=Rua+Senador+Dantas,+484+-+Centro,+Mogi+das+Cruzes+-+SP",
  wazeUrl:
    "https://www.waze.com/ul?ll=-23.52367%2C-46.18803&navigate=yes",
  uberUrl:
    "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=-23.52367&dropoff[longitude]=-46.18803&dropoff[nickname]=Espa%C3%A7o%20P%C3%A9s&dropoff[formatted_address]=Rua%20Senador%20Dantas%2C%20484%20-%20Centro%2C%20Mogi%20das%20Cruzes%20-%20SP"
};

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Venho do site e gostaria de agendar uma consulta.";

export function getWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`;
}

export const CLINIC_PHOTOS = [
  {
    src: heroClinicImg,
    alt: "Consultório Espaço Pés preparado para atendimento podológico em Mogi das Cruzes",
    caption: "Consultório clínico equipado no Casarão Maestro Berti"
  },
  {
    src: chamarizImg,
    alt: "Instrumentais podológicos esterilizados com rigorosa biossegurança",
    caption: "Instrumentais esterilizados e protocolo de biossegurança hospitalar"
  },
  {
    src: heroClinicOldImg,
    alt: "Maca podológica confortável e bancada higienizada no Espaço Pés",
    caption: "Ambiente reservado, higienizado e climatizado para atendimento individual"
  },
  {
    src: heroClinicAltImg,
    alt: "Vista interna da sala de podologia da especialista Dayane Camarinha",
    caption: "Estrutura acolhedora no Centro de Mogi das Cruzes"
  }
];

export const TESTIMONIALS = [
  {
    name: "Mariana Mercês",
    text: "Excelente atendimento da podóloga Dayane! Muito atenciosa, cuidadosa e profissional! A clínica é aconchegante, limpa e organizada. Tem minha indicação para qualquer pessoa!",
    link: "https://share.google/W81tvY69ZkHnvhbSc"
  },
  {
    name: "Elton Silva",
    text: "Fui e sou muito bem atendido pela profissional de podologia Dayane. O ambiente é limpo, organizado e acolhedor, transmitindo confiança e cuidado com o cliente. O procedimento é feito com muita técnica e atenção!",
    link: "https://share.google/Kk9wcoCUGLP4ZJ8AZ"
  },
  {
    name: "Raquel Kell",
    text: "Excelente profissional, espaço maravilhoso, acolhedor, super indico para quem tiver qualquer problema em unhas e nos pés, venha conhecer!",
    link: "https://share.google/b8ADLbisbFHrgMn7F"
  },
  {
    name: "Sabrina Oliveira",
    text: "A Dayane é uma excelente profissional! O procedimento feito em minha unha encravada foi impressionante, sempre com muita atenção e técnica. Recomendo de olhos fechados!",
    link: "https://share.google/FTcswisTbPToJTXgR"
  },
  {
    name: "Robert Brito",
    text: "Resolvido! Micoses devido a natação. Obrigado Dayane!",
    link: "https://share.google/ATmn3WGNM4I9bpc3w"
  },
  {
    name: "Hermana Santos",
    text: "Gostei muito do atendimento da Dayane, muito atenciosa e uma excelente profissional.",
    link: "https://share.google/MChCAhRedwc6basBS"
  }
];

export const HOME_FAQS = [
  {
    question: "Como funciona a primeira consulta e quanto tempo dura?",
    answer:
      "A consulta inicia com avaliação clínica dos seus pés, unhas e histórico de saúde. Em seguida realizamos o procedimento indicado com duração média de 40 a 60 minutos, de forma tranquila e sem pressa."
  },
  {
    question: "O tratamento de podologia é doloroso?",
    answer:
      "A maioria dos tratamentos são indolor e os procedimentos são realizados com técnica delicadas e equipamentos adequados para reduzir ao máximo o desconforto. Situações como unha encravada com infecção tendem a aliviar a dor já na primeiro atendimento."
  },
  {
    question: "A clínica aceita convênios médicos?",
    answer:
      "No momento não, trabalhamos exclusivamente com atendimento particular com hora marcada. Isso garante tempo dedicado, ambiente organizado, biossegurança rigorosa e acompanhamento."
  },
  {
    question: "Vocês atendem pessoas com diabetes?",
    answer:
      "Sim. é altamente recomendado. O pé diabético exige cuidado preventivo e técnico especializado seguindo protocolos seguros para evitar lesões e infecções. A avaliação é criteriosa e os protocolos são personalizados para cada paciente com esse perfil."
  },
  {
    question: "Com que frequência devo retornar ao podólogo?",
    answer:
      "Para prevenção (podoprofilaxia), o intervalo recomendado é de 30 a 45 dias. Casos como órteses ungueais, micoses ou pé diabético recebem um cronograma personalizado."
  },
  {
    question: "Os materiais são esterilizados?",
    answer:
      "Sim. Protocolos rigorosos de biossegurança, todos os instrumentais metálicos passam por limpeza ultrassônica, embalagem individual e esterilização em autoclave hospitalar. Lâminas e insumos de contato são 100% descartáveis."
  }
];

export const LANDMARKS = [
  { place: "Praça Oswaldo Cruz", time: "2 min a pé" },
  { place: "Estação Mogi das Cruzes (CPTM)", time: "5 min" },
  { place: "Mogi Shopping", time: "8 min" },
  { place: "Parque Centenário", time: "10 min" }
];
