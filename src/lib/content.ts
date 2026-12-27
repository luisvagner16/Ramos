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
      { key: "hero_eyebrow", label: "Linha acima do título", type: "text", value: "Paisagismo com identidade angolana" },
      { key: "hero_title", label: "Título", type: "text", value: "Espaços que respiram" },
      { key: "hero_title_accent", label: "Título (parte em itálico)", type: "text", value: "vida." },
      {
        key: "hero_subtitle",
        label: "Subtítulo",
        type: "textarea",
        value: "Criamos e cuidamos de paisagens excepcionais, pensadas para o clima, a cultura e o futuro de Angola.",
      },
      { key: "hero_cta", label: "Texto do botão", type: "text", value: "Conheça o nosso trabalho" },
      { key: "hero_image", label: "Imagem de fundo", type: "image", value: "", hint: "Formato horizontal, mínimo 1920 px de largura." },
      { key: "hero_since_label", label: "Selo — legenda", type: "text", value: "Desde" },
      { key: "hero_since", label: "Selo — ano", type: "text", value: "2017" },
      { key: "hero_place", label: "Selo — local", type: "text", value: "Luanda, Angola" },
    ],
  },
  {
    id: "about",
    title: "A nossa essência",
    fields: [
      { key: "about_label", label: "Etiqueta da secção", type: "text", value: "A nossa essência" },
      { key: "about_tagline", label: "Frase lateral", type: "text", value: "Raízes firmes. Visão de futuro." },
      { key: "about_title", label: "Título", type: "text", value: "Transformamos espaços verdes em" },
      { key: "about_title_accent", label: "Título (parte em itálico)", type: "text", value: "lugares memoráveis." },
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
      { key: "services_label", label: "Etiqueta da secção", type: "text", value: "O que fazemos" },
      { key: "services_eyebrow", label: "Linha acima do título", type: "text", value: "Da ideia à paisagem" },
      { key: "services_title", label: "Título", type: "text", value: "Soluções completas," },
      { key: "services_title_accent", label: "Título (parte em itálico)", type: "text", value: "cuidado contínuo." },
      {
        key: "services_intro",
        label: "Texto de apoio",
        type: "textarea",
        value: "Uma abordagem integrada para criar, implementar e preservar espaços verdes que evoluem com o tempo.",
      },
    ],
  },
  {
    id: "experience",
    title: "Experiência",
    fields: [
      { key: "exp_eyebrow", label: "Linha acima do título", type: "text", value: "Experiência que se cultiva" },
      { key: "exp_title", label: "Título", type: "text", value: "Conhecimento local." },
      { key: "exp_title_accent", label: "Título (parte em itálico)", type: "text", value: "Excelência sem fronteiras." },
      {
        key: "exp_text",
        label: "Texto",
        type: "textarea",
        value: "Desde os primeiros projectos, distinguimo-nos pelo rigor técnico e pelo uso criterioso de espécies vegetais adaptadas ao clima angolano.\nA nossa equipa multidisciplinar combina experiência, equipamento moderno e metodologias próprias para entregar resultados que resistem ao tempo.",
        hint: "Cada linha nova vira um parágrafo.",
      },
      { key: "exp_image", label: "Imagem", type: "image", value: "", hint: "Formato vertical funciona melhor." },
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
      { key: "projects_label", label: "Etiqueta da secção", type: "text", value: "Projectos seleccionados" },
      { key: "projects_eyebrow", label: "Linha acima do título", type: "text", value: "O nosso trabalho" },
      { key: "projects_title", label: "Título", type: "text", value: "Paisagens com" },
      { key: "projects_title_accent", label: "Título (parte em itálico)", type: "text", value: "propósito." },
      { key: "projects_link", label: "Texto da ligação", type: "text", value: "Ver todos os projectos" },
    ],
  },
  {
    id: "cta",
    title: "Chamada final",
    fields: [
      { key: "cta_eyebrow", label: "Linha acima do título", type: "text", value: "Vamos criar juntos" },
      { key: "cta_title", label: "Título", type: "text", value: "O seu próximo espaço começa com uma" },
      { key: "cta_title_accent", label: "Título (parte em itálico)", type: "text", value: "conversa." },
      {
        key: "cta_text",
        label: "Texto",
        type: "textarea",
        value: "Conte-nos a sua visão. A nossa equipa está pronta para a transformar em paisagem.",
      },
      { key: "cta_button", label: "Texto do botão", type: "text", value: "Fale com a nossa equipa" },
      { key: "cta_image", label: "Imagem de fundo", type: "image", value: "" },
    ],
  },
  {
    id: "contact",
    title: "Contactos e rodapé",
    fields: [
      { key: "contact_email", label: "Email", type: "text", value: "geral@ramosecunha.ao" },
      { key: "contact_phone", label: "Telefone", type: "text", value: "+244 900 000 000" },
      { key: "contact_address", label: "Morada", type: "text", value: "Luanda, Angola" },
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

export async function getContent(): Promise<Content> {
  const rows = await db.setting.findMany();
  const out: Content = { ...DEFAULTS };
  for (const r of rows) if (r.key in out) out[r.key] = r.value;
  return out;
}
