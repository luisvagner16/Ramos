import { cache } from "react";
import { db } from "@/lib/db";

export type Field = {
  key: string;
  label: string;
  type: "text" | "textarea" | "image";
  value: string; // valor por omissão
  hint?: string;
};
export type Group = { id: string; title: string; fields: Field[] };

/**
 * Todos os textos e imagens editáveis do site.
 * O admin gera os formulários a partir desta lista; a base de dados só guarda o que for alterado.
 */
export const GROUPS: Group[] = [
  {
    id: "hero",
    title: "Início — Destaque",
    fields: [
      { key: "hero_title", label: "Título", type: "text", value: "Espaços que respiram" },
      { key: "hero_title_accent", label: "Título (continuação)", type: "text", value: "vida." },
      {
        key: "hero_subtitle",
        label: "Subtítulo",
        type: "textarea",
        value: "Criamos e cuidamos de paisagens excepcionais, pensadas para o clima, a cultura e o futuro de Angola.",
      },
      { key: "hero_cta", label: "Texto do segundo botão", type: "text", value: "Conheça o nosso trabalho" },
      { key: "hero_image", label: "Fotografia", type: "image", value: "", hint: "Mínimo 1920 px de largura, formato horizontal. O texto cobre o canto inferior esquerdo: deixe o essencial à direita." },
      { key: "hero_since_label", label: "Antiguidade — legenda", type: "text", value: "Desde" },
      { key: "hero_since", label: "Antiguidade — ano", type: "text", value: "2017" },
      { key: "hero_place", label: "Local", type: "text", value: "Luanda, Angola" },
    ],
  },
  {
    id: "about",
    title: "A nossa essência",
    fields: [
      { key: "about_tagline", label: "Frase de abertura", type: "text", value: "Raízes firmes. Visão de futuro." },
      { key: "about_title", label: "Título", type: "text", value: "Transformamos espaços verdes em" },
      { key: "about_title_accent", label: "Título (continuação)", type: "text", value: "lugares memoráveis." },
      {
        key: "about_p1",
        label: "Parágrafo 1",
        type: "textarea",
        value: "A Ramos & Cunha nasceu em Luanda com uma visão clara: transformar Angola numa referência de excelência em paisagismo e jardinagem profissional.",
      },
      {
        key: "about_p2",
        label: "Parágrafo 2",
        type: "textarea",
        value: "Acreditamos que os espaços verdes são essenciais à qualidade de vida e à identidade estética das cidades modernas. Por isso, cada projecto combina conhecimento técnico, sensibilidade e profundo respeito pela natureza.",
      },
      { key: "about_link", label: "Texto da ligação", type: "text", value: "Conheça a nossa história" },
    ],
  },
  {
    id: "services",
    title: "Serviços — Cabeçalho",
    fields: [
      { key: "services_title", label: "Título", type: "text", value: "Soluções completas," },
      { key: "services_title_accent", label: "Título (continuação)", type: "text", value: "cuidado contínuo." },
      {
        key: "services_intro",
        label: "Texto de apoio",
        type: "textarea",
        value: "Uma abordagem integrada para criar, implementar e preservar espaços verdes que evoluem com o tempo.",
      },
      { key: "services_image", label: "Imagem", type: "image", value: "", hint: "Formato horizontal. Aparece ao lado da lista de serviços." },
    ],
  },
  {
    id: "experience",
    title: "Experiência",
    fields: [
      { key: "exp_title", label: "Título", type: "text", value: "Conhecimento local." },
      { key: "exp_title_accent", label: "Título (continuação)", type: "text", value: "Excelência sem fronteiras." },
      {
        key: "exp_text",
        label: "Texto",
        type: "textarea",
        value: "Desde os primeiros projectos, distinguimo-nos pelo rigor técnico e pelo uso criterioso de espécies vegetais adaptadas ao clima angolano.\nA nossa equipa multidisciplinar combina experiência, equipamento moderno e metodologias próprias para entregar resultados que resistem ao tempo.",
        hint: "Cada linha nova vira um parágrafo.",
      },
      { key: "exp_image", label: "Imagem", type: "image", value: "", hint: "Formato vertical ou quadrado funciona melhor." },
      { key: "stat1_value", label: "Número 1 — valor", type: "text", value: "+50", hint: "Exemplo: confirme os números reais." },
      { key: "stat1_label", label: "Número 1 — legenda", type: "text", value: "Projectos concluídos" },
      { key: "stat2_value", label: "Número 2 — valor", type: "text", value: "+9" },
      { key: "stat2_label", label: "Número 2 — legenda", type: "text", value: "Anos de experiência" },
      { key: "stat3_value", label: "Número 3 — valor", type: "text", value: "100%" },
      { key: "stat3_label", label: "Número 3 — legenda", type: "text", value: "Espécies adaptadas ao clima" },
    ],
  },
  {
    id: "projects",
    title: "Projectos — Cabeçalho",
    fields: [
      { key: "projects_title", label: "Título", type: "text", value: "Paisagens com" },
      { key: "projects_title_accent", label: "Título (continuação)", type: "text", value: "propósito." },
      {
        key: "projects_intro",
        label: "Texto de apoio (página Projectos)",
        type: "textarea",
        value: "Uma selecção de jardins, pátios e espaços verdes que projectámos e cuidamos.",
      },
      { key: "projects_link", label: "Texto da ligação", type: "text", value: "Ver todos os projectos" },
    ],
  },
  {
    id: "sectors",
    title: "Para quem trabalhamos",
    fields: [
      { key: "sectors_title", label: "Título", type: "text", value: "Para quem trabalhamos", hint: "Apague o título de um tipo de cliente para o esconder." },
      { key: "sectors_image", label: "Imagem", type: "image", value: "", hint: "Formato horizontal." },
      { key: "sector1_title", label: "Cliente 1 — título", type: "text", value: "Residências" },
      { key: "sector1_text", label: "Cliente 1 — texto", type: "textarea", value: "Jardins, pátios e zonas de piscina de moradias." },
      { key: "sector2_title", label: "Cliente 2 — título", type: "text", value: "Condomínios" },
      { key: "sector2_text", label: "Cliente 2 — texto", type: "textarea", value: "Zonas comuns, alamedas e relvados com manutenção regular." },
      { key: "sector3_title", label: "Cliente 3 — título", type: "text", value: "Empresas e hotelaria" },
      { key: "sector3_text", label: "Cliente 3 — texto", type: "textarea", value: "Entradas, esplanadas e espaços de recepção cuidados todo o ano." },
      { key: "sector4_title", label: "Cliente 4 — título", type: "text", value: "Instituições" },
      { key: "sector4_text", label: "Cliente 4 — texto", type: "textarea", value: "Escolas, edifícios públicos e espaços abertos à comunidade." },
    ],
  },
  {
    id: "process",
    title: "Como trabalhamos",
    fields: [
      { key: "process_title", label: "Título", type: "text", value: "Como trabalhamos", hint: "Apague o título de um passo para o esconder." },
      { key: "step1_title", label: "Passo 1 — título", type: "text", value: "Conversa inicial" },
      { key: "step1_text", label: "Passo 1 — texto", type: "textarea", value: "Ouvimos o que pretende para o espaço, o uso que vai ter e o prazo que tem em mente." },
      { key: "step2_title", label: "Passo 2 — título", type: "text", value: "Estudo do terreno" },
      { key: "step2_text", label: "Passo 2 — texto", type: "textarea", value: "Avaliamos o solo, a exposição solar e o acesso à água antes de escolher as espécies." },
      { key: "step3_title", label: "Passo 3 — título", type: "text", value: "Projecto e proposta" },
      { key: "step3_text", label: "Passo 3 — texto", type: "textarea", value: "Apresentamos o desenho do espaço, as plantas previstas e o orçamento para aprovação." },
      { key: "step4_title", label: "Passo 4 — título", type: "text", value: "Execução e manutenção" },
      { key: "step4_text", label: "Passo 4 — texto", type: "textarea", value: "Implantamos o jardim e acompanhamos o seu crescimento com um plano regular." },
    ],
  },
  {
    id: "cta",
    title: "Chamada final",
    fields: [
      { key: "cta_title", label: "Título", type: "text", value: "O seu próximo espaço começa com uma" },
      { key: "cta_title_accent", label: "Título (continuação)", type: "text", value: "conversa." },
      {
        key: "cta_text",
        label: "Texto",
        type: "textarea",
        value: "Conte-nos a sua visão. A nossa equipa está pronta para a transformar em paisagem.",
      },
      { key: "cta_button", label: "Texto do botão", type: "text", value: "Fale com a nossa equipa" },
    ],
  },
  {
    id: "contact",
    title: "Contactos e rodapé",
    fields: [
      { key: "contact_email", label: "Email", type: "text", value: "geral@ramosecunha.ao" },
      { key: "contact_phone", label: "Telefone", type: "text", value: "+244 900 000 000" },
      { key: "contact_address", label: "Morada", type: "text", value: "Luanda, Angola" },
      { key: "contact_whatsapp", label: "WhatsApp", type: "text", value: "", hint: "Número com indicativo, por exemplo 244 9XX XXX XXX. Vazio não aparece no site." },
      { key: "facebook_url", label: "Facebook (URL)", type: "text", value: "" },
      { key: "instagram_url", label: "Instagram (URL)", type: "text", value: "" },
      { key: "linkedin_url", label: "LinkedIn (URL)", type: "text", value: "" },
      { key: "footer_copy", label: "Linha de direitos", type: "text", value: "Ramos & Cunha, Lda. Todos os direitos reservados." },
    ],
  },
  {
    id: "seo",
    title: "Pesquisa (SEO)",
    fields: [
      { key: "seo_title", label: "Título da página", type: "text", value: "Ramos & Cunha — Paisagismo em Angola" },
      {
        key: "seo_description",
        label: "Descrição",
        type: "textarea",
        value: "Projectos de paisagismo, jardinagem profissional e manutenção de espaços verdes em Luanda e em toda Angola.",
      },
    ],
  },
];

export type Content = Record<string, string>;

export const DEFAULTS: Content = Object.fromEntries(GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.value])));

/** Uma só leitura por pedido, mesmo quando a página e os metadados a chamam. */
export const getContent = cache(async (): Promise<Content> => {
  const rows = await db.setting.findMany();
  const out: Content = { ...DEFAULTS };
  for (const r of rows) if (r.key in out) out[r.key] = r.value;
  return out;
});

/** Entradas numeradas (`step1_title`, `step1_text`, ...) com título preenchido. */
export const listFrom = (c: Content, prefix: "step" | "sector") =>
  [1, 2, 3, 4].map((n) => ({ title: c[`${prefix}${n}_title`], text: c[`${prefix}${n}_text`] })).filter((i) => i.title);
