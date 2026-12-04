import podologiaImg from "@/assets/tratamentos/1-podologia-normal.jpg";
import peDiabeticoImg from "@/assets/tratamentos/2-pe-diabetico.jpg";
import podogeriatriaImg from "@/assets/tratamentos/3-podogeriatria.jpg";
import micoseImg from "@/assets/tratamentos/4-micose.jpg";
import podopediatriaImg from "@/assets/tratamentos/6-podopediatria.jpg";
import reflexologiaSpaImg from "@/assets/tratamentos/8-reflexologia-spa.jpg";
import podologiaDesportivaImg from "@/assets/tratamentos/9-podologia-desportiva.jpg";
import verrugaPlantarImg from "@/assets/tratamentos/10-verruga-plantar.jpg";
import calosImg from "@/assets/tratamentos/11-calos-calosidades.jpg";
import fissurasImg from "@/assets/tratamentos/12-fissuras-rachaduras.jpg";
import onicoDepoisImg from "@/assets/pes/1-Onicocriptose-depois.jpeg";
import orteseDepoisImg from "@/assets/pes/4-Ortese-depois.jpeg";

export interface ProcedureFaq {
  question: string;
  answer: string;
}

export interface ProcedureItem {
  slug: string;
  title: string;
  shortDesc: string;
  heroSummary: string;
  image: string;
  duration: string;
  about: string[];
  symptoms: string[];
  steps: { title: string; description: string }[];
  careTips: string[];
  faqs: ProcedureFaq[];
  whatsappMessage: string;
}

export const PROCEDURES: ProcedureItem[] = [
  {
    slug: "podologia-completa",
    title: "Podologia Completa",
    shortDesc: "Prevenção, corte técnico e bem-estar.",
    heroSummary:
      "Cuidado preventivo completo para manter seus pés saudáveis, confortáveis e livres de incômodos antes que se tornem dores.",
    image: podologiaImg,
    duration: "Cerca de 50 a 60 minutos",
    about: [
      "A Podologia Completa (podoprofilaxia) é o atendimento preventivo essencial para a saúde das unhas e da pele dos pés.",
      "Durante a consulta, realizamos inspeção clínica detalhada, corte técnico adequado para evitar encravamentos, limpeza dos sulcos ungueais, remoção cuidadosa de calosidades e finalização com hidratação e massagem relaxante."
    ],
    symptoms: [
      "Unhas com crescimento irregular ou desconforto ao usar calçados fechados",
      "Ressecamento plantar e acúmulo leve de queratina",
      "Prevenção periódica recomendada a cada 30 ou 45 dias",
      "Sensação de peso, cansaço ou ardência nos pés ao fim do dia"
    ],
    steps: [
      { title: "Avaliação podológica", description: "Inspeção da pele, lâminas ungueais, pontos de pressão e histórico clínico." },
      { title: "Assepsia inicial", description: "Higienização completa dos pés com solução antisséptica segura." },
      { title: "Corte técnico e limpeza", description: "Corte anatômico das unhas e limpeza dos cantos sem agressão." },
      { title: "Desbaste e lixamento", description: "Remoção suave de asperezas e nivelamento com micromotor e brocas esterilizadas." },
      { title: "Hidratação e relaxamento", description: "Aplicação de hidratante específico seguida de massagem podal relaxante." }
    ],
    careTips: [
      "Seque bem entre os dedos após o banho para evitar umidade excessiva.",
      "Evite cortar os cantos das unhas profundamente em casa.",
      "Prefira meias de algodão e alterne os calçados ao longo da semana."
    ],
    faqs: [
      {
        question: "Com que frequência devo fazer podologia completa?",
        answer: "O intervalo ideal para prevenção costuma ser entre 30 e 45 dias, conforme o crescimento das unhas e sua rotina."
      },
      {
        question: "Os materiais são esterilizados?",
        answer: "Sim. Seguimos biossegurança rigorosa com esterilização em autoclave hospitalar e insumos descartáveis."
      },
      {
        question: "O procedimento causa dor?",
        answer: "Não. A podoprofilaxia é um procedimento suave, indolor e focado no alívio e bem-estar."
      }
    ],
    whatsappMessage: "Olá! Gostaria de agendar uma Podologia Completa no Espaço Pés."
  },
  {
    slug: "unha-encravada",
    title: "Unhas Encravadas e Infecções",
    shortDesc: "Sem cirurgia. Alívio rápido e curativos.",
    heroSummary:
      "Alívio rápido e seguro para unhas encravadas (onicocriptose) e infecções locais, com remoção técnica, alta frequência e curativos assépticos.",
    image: onicoDepoisImg,
    duration: "Cerca de 40 a 60 minutos",
    about: [
      "A onicocriptose ocorre quando a borda da unha pressiona ou perfura a pele lateral do dedo, causando dor intensa, vermelhidão, infecção local e até granuloma.",
      "No Espaço Pés, removemos a espícula causadora da dor de forma técnica e cuidadosa, controlamos a inflamação com alta frequência ou laserterapia, aplicamos curativo apropriado e orientamos sobre prevenção."
    ],
    symptoms: [
      "Dor pulsante ao calçar sapatos ou ao tocar a lateral do dedo",
      "Inchaço, calor local, vermelhidão ou secreção na dobra da unha",
      "Presença de tecido esponjoso inflamado (granuloma)",
      "Histórico de unhas que encravam repetidamente após cortes inadequados"
    ],
    steps: [
      { title: "Inspeção da lesão", description: "Avaliação do grau de encravamento, sensibilidade e eventual processo inflamatório ou infeccioso." },
      { title: "Assepsia e preparo", description: "Limpeza antisséptica cuidadosa e amolecimento da área para máximo conforto." },
      { title: "Espiculectomia técnica", description: "Remoção precisa da ponta de unha que está pressionando ou ferindo a pele." },
      { title: "Controle infeccioso e curativo", description: "Aplicação de alta frequência ou laserterapia quando indicado, além de curativo protetor." },
      { title: "Acompanhamento", description: "Orientações de retorno para acompanhar a cicatrização e reeducar o crescimento." }
    ],
    careTips: [
      "Não tente desencravar com alicates comuns ou objetos pontiagudos.",
      "Use calçados de bico largo até a completa desinflamação do dedo.",
      "Considere órteses corretivas caso o formato da unha favoreça recidivas."
    ],
    faqs: [
      {
        question: "Preciso tomar anestesia ou fazer cirurgia?",
        answer: "Na grande maioria dos casos clínicos não há necessidade de cirurgia. Utilizamos técnicas conservadoras e delicadas para aliviar a dor já na primeira sessão."
      },
      {
        question: "E se a unha estiver inflamada ou infeccionada?",
        answer: "Atendemos casos com inflamação e infecção realizando higienização, remoção da espícula, uso de alta frequência/laser e curativo adequado."
      },
      {
        question: "A unha volta a encravar depois?",
        answer: "Quando associamos o corte correto e, se necessário, a aplicação de órtese ungueal, corrigimos a curvatura para evitar que volte a encravar."
      }
    ],
    whatsappMessage: "Olá! Estou com unha encravada ou infecção e preciso de atendimento no Espaço Pés."
  },
  {
    slug: "calos-e-calosidades",
    title: "Calos e Calosidades",
    shortDesc: "Desbaste seguro e alívio imediato.",
    heroSummary:
      "Remoção precisa de calos e calosidades plantares ou nos dedos, reduzindo a pressão dolorosa e orientando sobre a causa do atrito.",
    image: calosImg,
    duration: "Cerca de 45 minutos",
    about: [
      "Calos e calosidades são respostas naturais da pele ao atrito ou pressão contínua causada por calçados inadequados ou alterações na pisada.",
      "Realizamos o desbaste técnico com lâminas e brocas estéreis específicas, retirando apenas o excesso de queratina endurecida sem ferir o tecido saudável."
    ],
    symptoms: [
      "Espessamento rígido ou amarelado na sola dos pés ou sobre os dedos",
      "Dor localizada em ponto específico ao pisar (núcleo de calo / heloma)",
      "Sensação de pedrinha ou queimação sob o antepé e calcanhar"
    ],
    steps: [
      { title: "Mapeamento de atrito", description: "Identificação das áreas de sobrecarga, calosidades difusas ou helomas com núcleo." },
      { title: "Emoliência localizada", description: "Aplicação de produto emoliente para facilitar a remoção sem agredir a pele." },
      { title: "Desbaste técnico", description: "Retirada precisa do excesso queratinizado e enucleação quando há calo profundo." },
      { title: "Polimento e hidratação", description: "Acabamento suave com lixa/broca e hidratação protetora." }
    ],
    careTips: [
      "Evite lixas agressivas ou removedores químicos ácidos vendidos em farmácia.",
      "Observe o desgaste dos seus calçados e dê preferência a solados anatômicos."
    ],
    faqs: [
      {
        question: "Posso usar lixa de pé todo dia em casa?",
        answer: "O lixamento frequente estimula a pele a produzir ainda mais queratina como defesa, agravando o espessamento."
      },
      {
        question: "O desbaste dói?",
        answer: "Não. Removemos apenas a camada superficial sem terminações nervosas, gerando alívio imediato."
      }
    ],
    whatsappMessage: "Olá! Gostaria de agendar atendimento para calos e calosidades."
  },
  {
    slug: "micose-de-unha-laser",
    title: "Micoses e Laserterapia",
    shortDesc: "Tratamento a laser da unha afetada.",
    heroSummary:
      "Protocolo podológico moderno que combina limpeza técnica da lâmina, terapia antifúngica e laserterapia para tratar onicomicoses.",
    image: micoseImg,
    duration: "Cerca de 40 a 50 minutos",
    about: [
      "A onicomicose é uma infecção causada por fungos que altera a coloração, espessura e aderência da unha.",
      "O tratamento associa o desbaste periódico da parte afetada — facilitando a penetração dos ativos — ao uso de laserterapia e orientações diárias até o crescimento completo de uma lâmina saudável."
    ],
    symptoms: [
      "Unhas amareladas, esbranquiçadas ou escurecidas",
      "Espessamento, esfarelamento ou descolamento da borda da unha",
      "Alteração de formato acompanhada de odor ou fragilidade"
    ],
    steps: [
      { title: "Avaliação micológica", description: "Análise visual e, se necessário, coleta de material para exame laboratorial." },
      { title: "Debridamento da lâmina", description: "Limpeza e redução segura da espessura contaminada com brocas diamantadas." },
      { title: "Laserterapia / Alta frequência", description: "Aplicação de luz terapêutica para auxiliar no controle microbiano e estímulo celular." },
      { title: "Plano domiciliar", description: "Orientação sobre aplicação tópica diária e higienização dos calçados." }
    ],
    careTips: [
      "Mantenha regularidade nas sessões até a renovação completa da unha.",
      "Higienize meias e calçados e evite compartilhar alicates ou lixas."
    ],
    faqs: [
      {
        question: "Quanto tempo leva para curar micose de unha?",
        answer: "Como a unha cresce lentamente, o acompanhamento costuma durar alguns meses até a substituição total da lâmina comprometida."
      },
      {
        question: "A laserterapia é dolorosa?",
        answer: "Não. O laser terapêutico é indolor, seguro e não invasivo."
      }
    ],
    whatsappMessage: "Olá! Quero agendar avaliação para tratamento de micose / laserterapia."
  },
  {
    slug: "pe-diabetico",
    title: "Pé Diabético",
    shortDesc: "Cuidado preventivo pela Facuminas.",
    heroSummary:
      "Atendimento especializado e seguro para pessoas com diabetes, focado na prevenção de lesões, avaliação de sensibilidade e tratamento de feridas.",
    image: peDiabeticoImg,
    duration: "Cerca de 60 minutos",
    about: [
      "Pessoas com diabetes exigem cuidados redobrados nos pés devido à possível redução de sensibilidade (neuropatia) e alterações circulatórias.",
      "Dayane Camarinha possui pós-graduação em Podologia com ênfase em Pé Diabético pela Universidade Facuminas e pós-graduação em Diabetes e Feridas, seguindo protocolos seguros para prevenir complicações."
    ],
    symptoms: [
      "Formigamento, dormência ou perda de sensibilidade nos pés",
      "Pele muito seca com tendência a rachaduras",
      "Alterações de coloração, temperatura ou pequenas feridas de cicatrização lenta",
      "Necessidade de corte seguro de unhas sem risco de cortes na pele"
    ],
    steps: [
      { title: "Anamnese e triagem", description: "Avaliação do histórico glicêmico, pulsos, integridade cutânea e sensibilidade." },
      { title: "Corte seguro atraumático", description: "Ajuste cuidadoso das unhas e cantos sem instrumentos perfurocortantes agressivos." },
      { title: "Tratamento preventivo", description: "Remoção suave de hiperqueratoses e cuidado de eventuais fissuras ou lesões." },
      { title: "Educação em autocuidado", description: "Orientações práticas sobre inspeção diária, hidratação e escolha de calçados." }
    ],
    careTips: [
      "Inspecione a planta e entre os dedos diariamente (use um espelho se precisar).",
      "Nunca use bolsas de água quente ou ande descalço.",
      "Hidrate os pés diariamente, evitando passar creme entre os dedos."
    ],
    faqs: [
      {
        question: "Por que diabéticos não devem ir a pedicures comuns?",
        answer: "Pequenos cortes ou remoção de cutículas podem evoluir para infecções graves em quem tem diabetes. O podólogo habilitado usa técnicas seguras e não invasivas."
      },
      {
        question: "Vocês tratam feridas em pé diabético?",
        answer: "Sim. Contamos com capacitação específica em dermatologia, tratamento de feridas e laserterapia para auxiliar na cicatrização."
      }
    ],
    whatsappMessage: "Olá! Gostaria de agendar atendimento especializado em Pé Diabético."
  },
  {
    slug: "orteses-ungueais",
    title: "Órteses Ungueais",
    shortDesc: "Aparelho discreto. Sem cirurgia.",
    heroSummary:
      "Aplicação de dispositivos ortopédicos discretos sobre a unha para reeducar sua curvatura e eliminar a pressão lateral de forma definitiva.",
    image: orteseDepoisImg,
    duration: "Cerca de 45 minutos",
    about: [
      "A ortoniquia utiliza pequenas órteses (fibra de memória molecular, metálica ou elástica) fixadas sobre a lâmina ungueal.",
      "A tração leve e contínua corrige gradualmente o formato de unhas em telha, funil ou caracol, impedindo que pressionem as dobras laterais."
    ],
    symptoms: [
      "Unha com curvatura acentuada apertando os cantos do dedo",
      "Episódios recorrentes de unha encravada no mesmo dedo",
      "Desconforto lateral mesmo quando a unha está curta"
    ],
    steps: [
      { title: "Preparo da lâmina", description: "Limpeza, nivelamento e desengorduramento da superfície da unha." },
      { title: "Escolha da órtese", description: "Seleção do dispositivo ideal conforme espessura e grau de curvatura." },
      { title: "Fixação precisa", description: "Aplicação indolor com resina específica, discreta no uso diário." },
      { title: "Manutenção mensal", description: "Acompanhamento do avanço da correção conforme o crescimento da unha." }
    ],
    careTips: [
      "Evite remover a órtese por conta própria.",
      "Mantenha as revisões mensais até concluir a correção da matriz."
    ],
    faqs: [
      {
        question: "A órtese incomoda para usar tênis ou sapato fechado?",
        answer: "Não. O dispositivo é fino, liso e fica rente à superfície da unha."
      },
      {
        question: "Dói para colocar a órtese?",
        answer: "Não dói. A fixação é externa e proporciona alívio progressivo da pressão nos cantos."
      }
    ],
    whatsappMessage: "Olá! Gostaria de saber mais e agendar aplicação de Órtese Ungueal."
  },
  {
    slug: "fissuras-e-rachaduras",
    title: "Fissuras e Rachaduras",
    shortDesc: "Assepsia e hidratação profunda.",
    heroSummary:
      "Recuperação da integridade da pele dos calcanhares e região plantar, evitando sangramentos, dor ao pisar e porta de entrada para infecções.",
    image: fissurasImg,
    duration: "Cerca de 50 minutos",
    about: [
      "As fissuras calcâneas acontecem quando a pele excessivamente seca e espessada perde elasticidade e se rompe com o peso do corpo.",
      "Realizamos o nivelamento cuidadoso das bordas da rachadura, assepsia e protocolos de hidratação profunda com oclusão para acelerar a regeneração cutânea."
    ],
    symptoms: [
      "Calcanhares ásperos com linhas brancas ou cortes profundos",
      "Dor ao pisar descalço ou sensação de repuxamento",
      "Eventual sangramento nas rachaduras mais profundas"
    ],
    steps: [
      { title: "Higienização e avaliação", description: "Verificação da profundidade das fissuras e presença de sinais infecciosos." },
      { title: "Nivelamento seguro", description: "Redução das bordas endurecidas para permitir que a pele volte a fechar." },
      { title: "Hidratação intensiva", description: "Aplicação de ativos umectantes e reparadores com técnica oclusiva ou parafina." },
      { title: "Orientação preventiva", description: "Recomendação do hidratante ideal e cuidados com calçados abertos." }
    ],
    careTips: [
      "Reduza o uso contínuo de rasteirinhas e chinelos duros sem apoio no calcanhar.",
      "Aplique creme específico para os pés todas as noites."
    ],
    faqs: [
      {
        question: "Quantas sessões são necessárias para fechar rachaduras?",
        answer: "O alívio já ocorre na primeira sessão; fissuras profundas costumam apresentar ótima melhora em 2 a 4 sessões associadas ao cuidado diário."
      }
    ],
    whatsappMessage: "Olá! Quero agendar tratamento para fissuras e rachaduras nos pés."
  },
  {
    slug: "verruga-plantar",
    title: "Verruga Plantar",
    shortDesc: "Extração segura para olho de peixe.",
    heroSummary:
      "Procedimento seguro com eletrocautério e alta frequência para remover verrugas plantares (olho de peixe) e evitar recorrência.",
    image: verrugaPlantarImg,
    duration: "Cerca de 45 minutos",
    about: [
      "A verruga plantar (popularmente chamada de olho de peixe) é uma lesão causada pelo vírus HPV na sola dos pés, frequentemente confundida com um calo comum.",
      "Realizamos o diagnóstico diferencial clínico e aplicamos o tratamento seguro — incluindo desbaste superficial, eletrocautério e alta frequência — eliminando a lesão e aliviando a dor ao pisar."
    ],
    symptoms: [
      "Lesão áspera na sola do pé com pequenos pontinhos escuros no centro",
      "Dor aguda ao apertar lateralmente a lesão",
      "Sensação de corpo estranho ao caminhar descalço ou com sapatos"
    ],
    steps: [
      { title: "Diagnóstico diferencial", description: "Distinção precisa entre calo plantar e verruga viral (olho de peixe)." },
      { title: "Assepsia rigorosa", description: "Preparação da região com materiais estéreis e descartáveis." },
      { title: "Remoção segura", description: "Aplicação de eletrocautério, cauterização segura e alta frequência." },
      { title: "Monitoramento", description: "Retornos programados para garantir a eliminação completa sem cicatrizes dolorosas." }
    ],
    careTips: [
      "Evite andar descalço em vestiários, piscinas e áreas úmidas compartilhadas.",
      "Não manipule ou tente cortar a lesão em casa para não espalhar o vírus."
    ],
    faqs: [
      {
        question: "Como diferenciar calo de olho de peixe?",
        answer: "O calo dói mais à pressão direta de baixo para cima; a verruga plantar costuma doer mais ao pinçamento lateral e apresenta pontinhos escuros."
      }
    ],
    whatsappMessage: "Olá! Preciso de avaliação para verruga plantar no Espaço Pés."
  },
  {
    slug: "reflexologia-e-spa",
    title: "Reflexologia e SPA dos Pés",
    shortDesc: "Relaxamento e hidratação com parafina.",
    heroSummary:
      "Equilíbrio, alívio do estresse e nutrição intensa da pele combinando Reflexologia Podal e SPA com parafina aquecida.",
    image: reflexologiaSpaImg,
    duration: "Cerca de 50 a 60 minutos",
    about: [
      "A Reflexologia Podal estimula pontos específicos nos pés conectados a diferentes sistemas do corpo, auxiliando na redução do estresse, dores tensionais e melhora do sono.",
      "Associada ao SPA com hidratação profunda de parafina quente, promove maciez extrema, alívio articular e bem-estar imediato."
    ],
    symptoms: [
      "Estresse acumulado, tensão muscular e cansaço nas pernas e pés",
      "Pele extremamente ressecada precisando de nutrição profunda",
      "Busca por relaxamento, equilíbrio e cuidado preventivo"
    ],
    steps: [
      { title: "Higienização e esfoliação", description: "Preparação suave da pele removendo células mortas." },
      { title: "Imersão / Hidratação com parafina", description: "Aplicação de parafina aquecida e oclusão térmica para retenção hídrica." },
      { title: "Reflexologia podal", description: "Pressões terapêuticas rítmicas nos pontos reflexos da planta e dorso." },
      { title: "Finalização relaxante", description: "Toque restaurador com óleos ou cremes hidratantes." }
    ],
    careTips: [
      "Indicado para quem passa muitas horas em pé ou usa calçados sociais diariamente.",
      "Contraindicado apenas em casos de feridas abertas ou infecções ativas até a cicatrização."
    ],
    faqs: [
      {
        question: "Posso combinar o SPA dos pés com a podologia completa?",
        answer: "Sim! É a combinação perfeita para sair da clínica com as unhas cuidadas, pés lisos e totalmente relaxados."
      }
    ],
    whatsappMessage: "Olá! Quero agendar uma sessão de Reflexologia e SPA dos Pés."
  },
  {
    slug: "podopediatria",
    title: "Podopediatria",
    shortDesc: "Cuidados suaves para crianças e adolescentes.",
    heroSummary:
      "Atendimento especializado e acolhedor para os pés de bebês, crianças e adolescentes, com técnicas delicadas e preventivas.",
    image: podopediatriaImg,
    duration: "Cerca de 40 a 50 minutos",
    about: [
      "Os pés infantis e juvenis estão em constante desenvolvimento e merecem acompanhamento podológico preventivo desde os primeiros anos de vida.",
      "Na Podopediatria, utilizamos técnicas suaves e lúdicas para corrigir o corte das unhas, prevenir unhas encravadas e orientar pais sobre calçados adequados."
    ],
    symptoms: [
      "Unhas encravadas ou inflamadas em bebês, crianças e jovens",
      "Dificuldade no corte seguro das unhas em casa",
      "Bolhas, verrugas plantares ou alterações na pele dos pés",
      "Dúvidas sobre escolha de tênis e meias na fase de crescimento"
    ],
    steps: [
      { title: "Acolhimento infantil", description: "Abordagem calma e respeitosa para a criança se sentir confortável e segura." },
      { title: "Avaliação dos pés", description: "Inspeção das unhas, pele, pontos de apoio e orientação sobre calçados." },
      { title: "Corte técnico suave", description: "Corte anatômico sem agressão para prevenir encravamentos futuros." },
      { title: "Orientação aos pais", description: "Dicas práticas de higiene diária e cuidados em casa." }
    ],
    careTips: [
      "Observe se o calçado aperta os dedos conforme o crescimento rápido da criança.",
      "Evite meias apertadas e seque bem os pés após banho e piscina."
    ],
    faqs: [
      {
        question: "A partir de qual idade a criança pode passar no podólogo?",
        answer: "Desde bebê, especialmente caso haja desconforto nas unhas ou orientação preventiva para o corte adequado."
      },
      {
        question: "O atendimento infantil causa dor?",
        answer: "Não. Utilizamos técnicas extremamente delicadas, adaptadas à sensibilidade da criança."
      }
    ],
    whatsappMessage: "Olá! Gostaria de agendar uma consulta de Podopediatria."
  },
  {
    slug: "podologia-desportiva",
    title: "Podologia Desportiva",
    shortDesc: "Cuidado dos pés de quem treina forte.",
    heroSummary:
      "Prevenção e tratamento de unhas traumatizadas, bolhas, calosidades e sobrecargas para corredores, atletas e praticantes de atividade física.",
    image: podologiaDesportivaImg,
    duration: "Cerca de 50 minutos",
    about: [
      "A prática intensa de corrida, futebol, academia e esportes de impacto submete unhas e pele dos pés a atritos repetitivos e microtraumas constantes.",
      "A Podologia Desportiva prepara e recupera os pés do atleta, tratando hematomas subungueais, unhas encravadas, fissuras e calosidades sem comprometer os treinos."
    ],
    symptoms: [
      "Unhas escurecidas, espessadas ou descoladas por impacto nos treinos",
      "Bolhas recorrentes, calosidades e atrito nos dedos",
      "Frieiras e micoses comuns em ambientes esportivos e piscinas",
      "Prevenção pré-prova e recuperação pós-competição"
    ],
    steps: [
      { title: "Avaliação biomecânica clínica", description: "Mapeamento de áreas de impacto, atrito com tênis e integridade das unhas." },
      { title: "Corte esportivo técnico", description: "Nivelamento estratégico das lâminas para suportar o impacto dentro do calçado." },
      { title: "Tratamento de lesões", description: "Desbaste suave de calos, alívio de pressão e proteção contra bolhas." },
      { title: "Recomendações de treino", description: "Orientações sobre meias esportivas, amarração do tênis e secagem." }
    ],
    careTips: [
      "Realize a podologia esportiva alguns dias antes de provas importantes.",
      "Alterne seus pares de tênis entre treinos para permitir ventilação completa."
    ],
    faqs: [
      {
        question: "Quando devo agendar antes de uma corrida ou campeonato?",
        answer: "O ideal é fazer o atendimento de 5 a 7 dias antes da prova, permitindo que os pés estejam totalmente adaptados."
      },
      {
        question: "Vocês tratam unha preta de corredor?",
        answer: "Sim. Avaliamos o hematoma, aliviamos a pressão quando indicado e acompanhamos a regeneração saudável da unha."
      }
    ],
    whatsappMessage: "Olá! Gostaria de agendar um atendimento de Podologia Desportiva."
  },
  {
    slug: "podogeriatria",
    title: "Podogeriatria",
    shortDesc: "Cuidado adaptado à terceira idade.",
    heroSummary:
      "Atendimento especializado e acolhedor para os pés de idosos, com atenção à sensibilidade, mobilidade, prevenção de quedas e bem-estar.",
    image: podogeriatriaImg,
    duration: "Cerca de 50 a 60 minutos",
    about: [
      "Com o passar dos anos, a pele e as unhas dos pés passam por alterações naturais como ressecamento, espessamento ungueal e redução do coxim plantar.",
      "Na Podogeriatria, realizamos um atendimento gentil, seguro e adaptado às limitações de mobilidade da terceira idade, prevenindo dores, ferimentos e quedas."
    ],
    symptoms: [
      "Unhas espessas, rígidas ou difíceis de cortar em casa",
      "Calosidades dolorosas, fissuras e pele sensível",
      "Desconforto ao caminhar ou dificuldade para alcançar os pés",
      "Prevenção contínua para maior autonomia e conforto no dia a dia"
    ],
    steps: [
      { title: "Avaliação geriátrica podal", description: "Verificação cuidadosa da circulação, sensibilidade, unhas e pele." },
      { title: "Higienização e emoliência", description: "Preparo suave para amolecer áreas rígidas sem agressão." },
      { title: "Corte e desbaste seguro", description: "Nivelamento técnico de unhas espessas e remoção indolor de calosidades." },
      { title: "Hidratação protetora", description: "Nutrição profunda da pele e orientações de cuidado aos familiares ou cuidadores." }
    ],
    careTips: [
      "Prefira calçados estáveis, antiderrapantes e com espaço confortável para os dedos.",
      "Mantenha acompanhamento periódico a cada 30 ou 45 dias para prevenir complicações."
    ],
    faqs: [
      {
        question: "O consultório oferece conforto para pessoas com mobilidade reduzida?",
        answer: "Sim. O atendimento é particular, com horário reservado e sem pressa, garantindo total acolhimento e segurança."
      },
      {
        question: "Vocês tratam unhas muito grossas e difíceis de cortar?",
        answer: "Sim. Utilizamos micromotor com brocas diamantadas estéreis para nivelar e reduzir a espessura com suavidade e sem dor."
      }
    ],
    whatsappMessage: "Olá! Gostaria de agendar um atendimento de Podogeriatria."
  }
];

export const ADDITIONAL_SPECIALTIES = [
  {
    title: "Podopediatria",
    description: "Cuidados suaves e preventivos para os pés de bebês, crianças e adolescentes.",
    image: podopediatriaImg
  },
  {
    title: "Podogeriatria",
    description: "Atendimento adaptado às necessidades e conforto da terceira idade.",
    image: podogeriatriaImg
  }
];
