import { useState, useEffect, useMemo, useRef } from "react";
import { Plus, Pencil, Trash2, X, Check, Filter, Search, Sparkles, Link as LinkIcon, RotateCcw, Loader2 } from "lucide-react";

/* ---------- Tokens visuais ---------- */
const FONT_DISPLAY = "'Space Grotesk', sans-serif";
const FONT_BODY = "'Inter', sans-serif";
const FONT_MONO = "'IBM Plex Mono', monospace";
const BG = "#EEF1F4";
const HEADER_BG = "#101826";
const ACCENT_BLUE = "#2451B3";
const ACCENT_AMBER = "#F5A524";

/* ---------- Dados fixos ---------- */
const TIPOS = [
  "Thumbnail", "Diagramação", "Tabela/Gráfico", "Edição de imagem",
  "Arte para matéria", "Infográfico", "FlippingBook", "Codificação",
  "Animação", "Vídeo", "Design de impressos", "Alteração ou adaptação",
];

const TIPO_CORES = {
  "Thumbnail": "#2451B3",
  "Diagramação": "#7C3AED",
  "Tabela/Gráfico": "#0E7490",
  "Edição de imagem": "#BE185D",
  "Arte para matéria": "#C2410C",
  "Infográfico": "#15803D",
  "FlippingBook": "#4338CA",
  "Codificação": "#334155",
  "Animação": "#A16207",
  "Vídeo": "#B91C1C",
  "Design de impressos": "#0F766E",
  "Alteração ou adaptação": "#6B7280",
};

const RESPONSAVEIS = ["Daniel Pedrosa", "Juliana Bezerra"];
const RESP_CORES = {
  "Daniel Pedrosa": "#2451B3",
  "Juliana Bezerra": "#BE185D",
};

const MESES = [
  { v: "01", l: "Janeiro" }, { v: "02", l: "Fevereiro" }, { v: "03", l: "Março" },
  { v: "04", l: "Abril" }, { v: "05", l: "Maio" }, { v: "06", l: "Junho" },
  { v: "07", l: "Julho" }, { v: "08", l: "Agosto" }, { v: "09", l: "Setembro" },
  { v: "10", l: "Outubro" }, { v: "11", l: "Novembro" }, { v: "12", l: "Dezembro" },
];

/* ---------- Dados iniciais (a partir da planilha enviada) ---------- */
const SEED_DATA = [{"id": "a1", "dataInicio": "01/04/2026", "dataFim": "01/04/2026", "tipo": "Thumbnail", "quantidade": 2, "sobre": "Vagas pascoa thumb estagio", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/"}, {"id": "a2", "dataInicio": "02/04/2026", "dataFim": "02/04/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Equipe canva", "responsavel": "", "ia": "Não", "link": "https://www.canva.com/design/DAHFtQCV5wE/cI0CVJNOj3vZfankaS-4eg/edit?utm_content=DAHFtQCV5wE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"}, {"id": "a3", "dataInicio": "13/02/2026", "dataFim": "02/04/2026", "tipo": "Diagramação", "quantidade": 4, "sobre": "Relatório jornada", "responsavel": "", "ia": "Não", "link": "Anexo email"}, {"id": "a4", "dataInicio": "16/04/2026", "dataFim": "16/04/2026", "tipo": "Tabela/Gráfico", "quantidade": 1, "sobre": "Tabela informe conjuntural", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p77yejml3q9vvfzlnp2k5v3k6sner9q6pn"}, {"id": "a5", "dataInicio": "16/04/2026", "dataFim": "16/04/2026", "tipo": "Edição de imagem", "quantidade": 1, "sobre": "Sara - arte canal whatsapp", "responsavel": "", "ia": "Não", "link": "Anexo email"}, {"id": "a6", "dataInicio": "24/04/2026", "dataFim": "24/04/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Amanda - congresso de inovaçao", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p3e2yxkrm1ydls0m9z09g23x7ud5dqwmle"}, {"id": "a7", "dataInicio": "22/04/2026", "dataFim": "22/04/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Sara - economia verde", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pd3qrw791wnkecmw931dgzzk7ikn7l7xex"}, {"id": "a8", "dataInicio": "24/04/2026", "dataFim": "24/04/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Sara - resumo hannover", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a9", "dataInicio": "30/04/2026", "dataFim": "30/04/2026", "tipo": "Arte para matéria", "quantidade": 3, "sobre": "Sara - cards FTC FLL FRC", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1py1erl2q9dqwzt3mgvnj3k226aypy5gw0y"}, {"id": "a10", "dataInicio": "05/05/2026", "dataFim": "05/05/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Nath - territorios", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pv001mk0xy100bx0l01xzemz0hryd7x06n"}, {"id": "a11", "dataInicio": "05/05/2026", "dataFim": "05/05/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Nath - territorios", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1ppm33dq73kv3pir3elnd25jeec127pnz1"}, {"id": "a12", "dataInicio": "11/05/2026", "dataFim": "11/05/2026", "tipo": "Thumbnail", "quantidade": 2, "sobre": "Nathalia - icei e dialogo territorios", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a13", "dataInicio": "11/05/2026", "dataFim": "11/05/2026", "tipo": "FlippingBook", "quantidade": 5, "sobre": "Clarissa - BUID NY", "responsavel": "", "ia": "Não", "link": "https://jornalismo.portaldaindustria.com.br/cni/brasil-us/2026-Brasil-US-Industry-Awards-PT/"}, {"id": "a14", "dataInicio": "01/04/2026", "dataFim": "13/05/2026", "tipo": "Thumbnail", "quantidade": 3, "sobre": "Luane - thumb estagio", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/"}, {"id": "a15", "dataInicio": "14/05/2026", "dataFim": "14/05/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Camila - PIB construçao civil", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pz1eg03e9lv5kf2595pnn1125s19nzrjrz"}, {"id": "a16", "dataInicio": "15/05/2026", "dataFim": "15/05/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Nathalia - Pint of science", "responsavel": "", "ia": "Não", "link": "https://infogram.com/15052026-programacao-pint-of-science-sesi-lab-1hnp27e08pvqn4g"}, {"id": "a17", "dataInicio": "18/05/2026", "dataFim": "18/05/2026", "tipo": "Thumbnail", "quantidade": 10, "sobre": "THUMBS JORNADA INOVAÇAO", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@senaibrasil"}, {"id": "a18", "dataInicio": "18/05/2026", "dataFim": "18/05/2026", "tipo": "Edição de imagem", "quantidade": 1, "sobre": "Pedro - atualização posicionamento", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pp2y0ex7m93m6fr6x09rv1pdyaz55wgyly"}, {"id": "a19", "dataInicio": "15/05/2026", "dataFim": "22/05/2026", "tipo": "Codificação", "quantidade": 3, "sobre": "Sara - elementos dia da industria", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/dia-da-industria-industria-brasileira-movimenta-economia-inovacao-e-empregos/"}, {"id": "a20", "dataInicio": "15/05/2026", "dataFim": "22/05/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Sara - elementos dia da industria", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/dia-da-industria-industria-brasileira-movimenta-economia-inovacao-e-empregos/"}, {"id": "a21", "dataInicio": "15/05/2026", "dataFim": "22/05/2026", "tipo": "Arte para matéria", "quantidade": 3, "sobre": "Sara - elementos dia da industria", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/dia-da-industria-industria-brasileira-movimenta-economia-inovacao-e-empregos/"}, {"id": "a22", "dataInicio": "15/05/2026", "dataFim": "22/05/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Sara - página dia da industria", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/dia-da-industria-industria-brasileira-movimenta-economia-inovacao-e-empregos/"}, {"id": "a23", "dataInicio": "25/05/2026", "dataFim": "25/05/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nath - indicadores", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a24", "dataInicio": "25/05/2026", "dataFim": "25/05/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Mari - encontro internacional constru", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a25", "dataInicio": "01/07/2026", "dataFim": "01/07/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Luane - Força do estágio", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/educacao/hora-de-iniciar-sua-jornada-profissional-iel-oferece-mais-de-17-mil-vagas-de-estagio/"}, {"id": "a26", "dataInicio": "01/07/2026", "dataFim": "01/07/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Iuri - Atualização Brinca+", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pddjx5p193jv0bmp0lv5e65r2cknxynwd6"}, {"id": "a27", "dataInicio": "01/07/2026", "dataFim": "01/07/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nathalia - Sesi 80 Anos", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/watch?v=Hpv6Tsr32bU"}, {"id": "a28", "dataInicio": "01/07/2026", "dataFim": "01/07/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Mariana - Redução Jornada de Trabalho", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/watch?v=Y5COldOutp4"}, {"id": "a29", "dataInicio": "01/07/2026", "dataFim": "01/07/2026", "tipo": "Thumbnail", "quantidade": 2, "sobre": "Sara - Sesi 80 anos regiões", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/watch?v=9xfJ5APCcTI"}, {"id": "a30", "dataInicio": "06/07/2026", "dataFim": "06/07/2026", "tipo": "Tabela/Gráfico", "quantidade": 1, "sobre": "Nathalia - taxações", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p9zzk2n20rrkra7qkkqj2nvlpa3612v3dn"}, {"id": "a31", "dataInicio": "06/07/2026", "dataFim": "06/07/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Nathalia - depoimentos", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pj6vwzlm05p2es6g3d7rznepkimyvjp9rw"}, {"id": "a32", "dataInicio": "30/06/2026", "dataFim": "30/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Mariana - Alban", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/watch?v=9Q68i44nrFc"}, {"id": "a33", "dataInicio": "30/06/2026", "dataFim": "30/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nathalia - Sesi 80 Anos", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/watch?v=m1utDMaKZ8g"}, {"id": "a34", "dataInicio": "30/06/2026", "dataFim": "30/06/2026", "tipo": "Infográfico", "quantidade": 2, "sobre": "Sara - Números Sesi", "responsavel": "", "ia": "Não", "link": "Arte 1: https://infogram.com/1pyy6rqed2p7r3i3963lwmmqw7u16k0knm\nArte 2: https://infogram.com/1pw250w0exxvp2iv72yd5pg06jf939z2j2g"}, {"id": "a35", "dataInicio": "30/06/2026", "dataFim": "30/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Sara - Thumb números SESI", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/institucional/sesi-completa-80-anos-oferecendo-educacao-saude-e-cultura-aos-brasileiros/"}, {"id": "a36", "dataInicio": "26/06/2026", "dataFim": "26/06/2026", "tipo": "Animação", "quantidade": 1, "sobre": "Gabriel - Gravação de tela", "responsavel": "", "ia": "Não", "link": "Arquivo email"}, {"id": "a37", "dataInicio": "25/06/2026", "dataFim": "25/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Mariana - Hábitos saudáveis", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@sesi/videos"}, {"id": "a38", "dataInicio": "25/06/2026", "dataFim": "25/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Luane - Currículo on", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/educacao/o-glow-up-do-seu-curriculo-senai-oferece-mais-de-36-mil-vagas-em-diversas-areas/"}, {"id": "a39", "dataInicio": "25/06/2026", "dataFim": "25/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nathalia - confiança em queda", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a40", "dataInicio": "23/06/2026", "dataFim": "24/06/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Sara - Hub Junino", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/como-a-industria-movimenta-as-festas-juninas-no-brasil/"}, {"id": "a41", "dataInicio": "23/07/2026", "dataFim": "24/07/2026", "tipo": "Codificação", "quantidade": 4, "sobre": "Sara - Códigos na página", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/como-a-industria-movimenta-as-festas-juninas-no-brasil/"}, {"id": "a42", "dataInicio": "23/06/2026", "dataFim": "24/06/2026", "tipo": "Arte para matéria", "quantidade": 4, "sobre": "Sara - Artes hub junino", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/como-a-industria-movimenta-as-festas-juninas-no-brasil/"}, {"id": "a43", "dataInicio": "24/06/2026", "dataFim": "24/06/2026", "tipo": "Thumbnail", "quantidade": 3, "sobre": "Mari/Sara - presidenciaveis", "responsavel": "", "ia": "Não", "link": ""}, {"id": "a44", "dataInicio": "23/06/2026", "dataFim": "23/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nath - otimismo construçao", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a45", "dataInicio": "23/06/2026", "dataFim": "23/06/2026", "tipo": "Arte para matéria", "quantidade": 6, "sobre": "Nath - artes cultiva lab", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/sesi-lab/sesi-lab-cria-sistema-agroecologico-educativo-no-coracao-de-brasilia/"}, {"id": "a46", "dataInicio": "23/06/2026", "dataFim": "23/06/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Nath - diagramação página cultiva lab", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/sesi-lab/sesi-lab-cria-sistema-agroecologico-educativo-no-coracao-de-brasilia/"}, {"id": "a47", "dataInicio": "17/06/2026", "dataFim": "19/06/2026", "tipo": "Thumbnail", "quantidade": 8, "sobre": "Mari/camila - presidenciaveis", "responsavel": "", "ia": "Não", "link": ""}, {"id": "a48", "dataInicio": "19/06/2026", "dataFim": "19/06/2026", "tipo": "Codificação", "quantidade": 3, "sobre": "Sara - atualizações presidenciaveis", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/industria-na-agenda-dos-presidenciaveis/"}, {"id": "a49", "dataInicio": "19/06/2026", "dataFim": "19/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nath - tarifas preocupam empresarios", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a50", "dataInicio": "17/06/2026", "dataFim": "17/06/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Mari - acordeon em html", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/cni-pede-simplificacao-de-acesso-aos-recursos-de-apoio-a-inovacao-e-perenidade-dos-investimentos/"}, {"id": "a51", "dataInicio": "17/06/2026", "dataFim": "17/06/2026", "tipo": "Arte para matéria", "quantidade": 2, "sobre": "Sara - artes água", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pw0lvp5krp0prtvjjelvr09m7a979mjzwy%20https://infogram.com/1prm975v0eqk23hg1297xxmnzpum155r0lj"}, {"id": "a52", "dataInicio": "17/06/2026", "dataFim": "17/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Luane - Vagas iel", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/"}, {"id": "a53", "dataInicio": "17/06/2026", "dataFim": "17/06/2026", "tipo": "Infográfico", "quantidade": 2, "sobre": "Sara - infos presidenciáveis", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pd3nrn6p66dvqump9p2jmj0e5tkekvr3ev%20https://infogram.com/1plxg0dvlnqp3ghqp023z0xnzphz99jenrj"}, {"id": "a54", "dataInicio": "17/06/2026", "dataFim": "17/06/2026", "tipo": "Tabela/Gráfico", "quantidade": 3, "sobre": "Nathalia - infraestrutura", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/infraestrutura/politica-de-pisos-minimos-eleva-em-16-os-custos-do-frete-para-a-industria-aponta-cni/"}, {"id": "a55", "dataInicio": "16/06/2026", "dataFim": "16/06/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Sara - quiz e interação", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/reportagens-especiais/industria-na-agenda-dos-presidenciaveis/"}, {"id": "a56", "dataInicio": "16/06/2026", "dataFim": "16/06/2026", "tipo": "Arte para matéria", "quantidade": 2, "sobre": "Nathalia - infraestrutura luz", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/infraestrutura/cni-propoe-reducao-de-encargos-e-tributos-da-conta-de-luz-a-pre-candidatos-ao-planalto/"}, {"id": "a57", "dataInicio": "16/06/2026", "dataFim": "16/06/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Camila - carrossel presidenciaveis", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p3eyv0eegl7lma0gz5nk33z9vsd7gymz31"}, {"id": "a58", "dataInicio": "16/06/2026", "dataFim": "16/06/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Mariana - botão", "responsavel": "", "ia": "Sim", "link": "https://nam10.safelinks.protection.outlook.com/?url=https%3A%2F%2Fnoticias.portaldaindustria.com.br%2Fnoticias%2Fsustentabilidade%2Findustria-propoe-regulamentacao-do-reuso-de-agua-e-lei-de-economia-circular-em-documento-a-pre-candidatos-a-presidencia%2F&data=05%7C02%7Cjuliana.bezerra%40ielcni.com.br%7C13567ee6c0ce40751a5708decbaf8c96%7C6d6bcc3fbda14f54af1d86d4b7d4e6b8%7C0%7C0%7C639172152030632425%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zMiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=XnWlq9BKvEArlhw62jgc%2FlN65V%2FplOU98CPjX5%2FyjUM%3D&reserved=0"}, {"id": "a59", "dataInicio": "15/06/2026", "dataFim": "15/06/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Nathalia - galeria sesi 80 anos", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/institucional/80-anos-do-sesi-fotografias-de-uma-historia-em-movimento/"}, {"id": "a60", "dataInicio": "15/06/2026", "dataFim": "15/06/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Nathalia - efeito confetes", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/institucional/80-anos-do-sesi-fotografias-de-uma-historia-em-movimento/"}, {"id": "a61", "dataInicio": "12/06/2026", "dataFim": "12/06/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Bia - doaçao sangue", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pj9mlrv5wxqvjb6712e5nyv93fmrd9323e"}, {"id": "a62", "dataInicio": "12/06/2026", "dataFim": "12/06/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Iuri - release cultivalab ", "responsavel": "", "ia": "Não", "link": "PDF no email"}, {"id": "a63", "dataInicio": "11/06/2026", "dataFim": "11/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Luane - vagas senai", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/"}, {"id": "a64", "dataInicio": "09/06/2026", "dataFim": "09/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Sara - thumb alban", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a65", "dataInicio": "08/06/2026", "dataFim": "08/06/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Camila - bioeconomia", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p1xy7j6nx2p16bmydz73976j6t6evq5vl1"}, {"id": "a66", "dataInicio": "08/06/2026", "dataFim": "08/06/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Luane - corações caindo", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/educacao/senai-oferta-mais-de-200-mil-vagas-para-cursos-pagos-e-gratuitos/"}, {"id": "a67", "dataInicio": "03/06/2026", "dataFim": "03/06/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Nath - retratos da sociedade brasileira", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a68", "dataInicio": "02/06/2026", "dataFim": "02/06/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Nath - prioridades emprego", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pr92ymvqnxjvycg2ky9vw5j6ytm95xd0d6"}, {"id": "a69", "dataInicio": "01/06/2026", "dataFim": "01/06/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Camila - meio ambiente e susten", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pgp57jxrgwxz7f9pmx66ep71viwn9xkpd5"}, {"id": "a70", "dataInicio": "29/05/2026", "dataFim": "29/05/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Sara - reuniao de diretoria", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a71", "dataInicio": "28/05/2026", "dataFim": "28/05/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Anna - release bioconomia", "responsavel": "", "ia": "Não", "link": "PDF no email"}, {"id": "a72", "dataInicio": "28/05/2026", "dataFim": "28/05/2026", "tipo": "Arte para matéria", "quantidade": 4, "sobre": "Anna - painel observatorio", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/internacional/navegue-pelo-novo-painel-interativo-sobre-comercio-e-integracao-internacional-da-cni/"}, {"id": "a73", "dataInicio": "28/05/2026", "dataFim": "28/05/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Anna - botão observatorio", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/internacional/navegue-pelo-novo-painel-interativo-sobre-comercio-e-integracao-internacional-da-cni/"}, {"id": "a74", "dataInicio": "28/05/2026", "dataFim": "28/05/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Nathalia - galeria UNISS", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p0yz9yrjzk5qxte695njwxe7zhnzvgkyym"}, {"id": "a75", "dataInicio": "28/05/2026", "dataFim": "28/05/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Sara - thumb WS", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@senaibrasil"}, {"id": "a76", "dataInicio": "27/05/2026", "dataFim": "27/05/2026", "tipo": "Thumbnail", "quantidade": 2, "sobre": "Luane - convocação IEL", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/"}, {"id": "a77", "dataInicio": "26/05/2026", "dataFim": "26/05/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Camila - ilícitos na indústria", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1py212p511ey3ns3lv1zz53jmwty6e97rkx"}, {"id": "a78", "dataInicio": "26/05/2026", "dataFim": "26/05/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Beatriz - saúde mental no trabalho", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pjzee7jg5pzr0c6yygvjpwydkamx2r56lx"}, {"id": "a79", "dataInicio": "26/05/2026", "dataFim": "26/05/2026", "tipo": "Thumbnail", "quantidade": 2, "sobre": "Michele - sonora Alban", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a80", "dataInicio": "31/03/2026", "dataFim": "31/03/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Carrossel Meu Lugar", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pnjk2y55w7ggzfzkxwqgnvewecm0me96x5"}, {"id": "a81", "dataInicio": "25/03/2026", "dataFim": "25/03/2026", "tipo": "Animação", "quantidade": 2, "sobre": "lettering inovaçao", "responsavel": "", "ia": "Não", "link": "Anexo email"}, {"id": "a82", "dataInicio": "23/03/2026", "dataFim": "23/03/2026", "tipo": "Infográfico", "quantidade": 1, "sobre": "Pesquisa inovaçao", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pj602lv22dpnpu6ym675rgygruqd75g1e"}, {"id": "a83", "dataInicio": "23/03/2026", "dataFim": "23/03/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Agenda congresso", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/tudo-o-que-voce-vai-encontrar-no-11o-congresso-de-inovacao-da-industria/"}, {"id": "a84", "dataInicio": "23/03/2026", "dataFim": "23/03/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Thumb CII", "responsavel": "", "ia": "Não", "link": "Anexo email"}, {"id": "a85", "dataInicio": "19/03/2026", "dataFim": "19/03/2026", "tipo": "Diagramação", "quantidade": 1, "sobre": "Página jornada ", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/e-possivel-serie-documental-retrata-desafios-para-inovar-no-pais/"}, {"id": "a86", "dataInicio": "19/03/2026", "dataFim": "19/03/2026", "tipo": "Codificação", "quantidade": 1, "sobre": "Bullets points", "responsavel": "", "ia": "Sim", "link": "https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/e-possivel-serie-documental-retrata-desafios-para-inovar-no-pais/"}, {"id": "a87", "dataInicio": "19/03/2026", "dataFim": "19/03/2026", "tipo": "Edição de imagem", "quantidade": 3, "sobre": "Imagens ponta a ponta", "responsavel": "", "ia": "Não", "link": "https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/e-possivel-serie-documental-retrata-desafios-para-inovar-no-pais/"}, {"id": "a88", "dataInicio": "19/03/2026", "dataFim": "19/03/2026", "tipo": "Thumbnail", "quantidade": 40, "sobre": "Playlist thumbs é possivel", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@senaibrasil"}, {"id": "a89", "dataInicio": "16/03/2026", "dataFim": "16/03/2026", "tipo": "Thumbnail", "quantidade": 1, "sobre": "Investindo marcelo", "responsavel": "", "ia": "Não", "link": "https://www.youtube.com/@cniweb"}, {"id": "a90", "dataInicio": "16/03/2026", "dataFim": "16/03/2026", "tipo": "Edição de imagem", "quantidade": 1, "sobre": "Dessalinização", "responsavel": "", "ia": "Sim", "link": "Anexo e-mail"}, {"id": "a91", "dataInicio": "12/03/2026", "dataFim": "12/03/2026", "tipo": "Tabela/Gráfico", "quantidade": 1, "sobre": "Nitidez grafico", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1p0y0en7ggdxzqaex0mqjnmwqjtn2lrqjnq"}, {"id": "a92", "dataInicio": "12/03/2026", "dataFim": "12/03/2026", "tipo": "Arte para matéria", "quantidade": 5, "sobre": "Aspas alban ", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1plr5wy3mgyzzrsqevlm21qz3jszedk6z99 e +"}, {"id": "a93", "dataInicio": "03/03/2026", "dataFim": "03/03/2026", "tipo": "Arte para matéria", "quantidade": 1, "sobre": "Aspas Sheilla", "responsavel": "", "ia": "Não", "link": "https://infogram.com/1pk2myk121nm7pt9x90n50p15ns33gjw0zg"}];

/* ---------- Utilidades de data (formato brasileiro DD/MM/AAAA) ---------- */
/* IMPORTANTE: nunca usamos `new Date("DD/MM/AAAA")` pois o parser nativo do
   JS interpreta como MM/DD/AAAA (ou falha), o que quebra filtros de mês/ano.
   Por isso o dia, mês e ano são extraídos manualmente. */
function parseDataBR(str) {
  if (!str) return null;
  const partes = String(str).trim().split("/");
  if (partes.length !== 3) return null;
  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10);
  const ano = parseInt(partes[2], 10);
  if (!dia || !mes || !ano) return null;
  return { dia, mes, ano };
}

function brParaIso(str) {
  const p = parseDataBR(str);
  if (!p) return "";
  return `${p.ano}-${String(p.mes).padStart(2, "0")}-${String(p.dia).padStart(2, "0")}`;
}

function isoParaBr(iso) {
  if (!iso) return "";
  const [ano, mes, dia] = iso.split("-");
  if (!ano || !mes || !dia) return "";
  return `${dia}/${mes}/${ano}`;
}

function gerarId() {
  return "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function hojeIso() {
  const hoje = new Date();
  return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
}

function formVazio() {
  return { dataInicio: hojeIso(), dataFim: "", tipo: "", quantidade: 1, sobre: "", responsavel: "", ia: "Não", link: "" };
}

const CHAVE_STORAGE = "registro-atividades-v1";

/* ---------- Cartão de estatística ---------- */
function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div style={{ fontFamily: FONT_DISPLAY }} className="text-xl font-semibold text-slate-800 mt-0.5 truncate">{value}</div>
    </div>
  );
}

/* ---------- Componente principal ---------- */
export default function RegistroAtividades() {
  const [entries, setEntries] = useState([]);
  const [carregado, setCarregado] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  const [filtroAno, setFiltroAno] = useState("todos");
  const [filtroMes, setFiltroMes] = useState("todos");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroResp, setFiltroResp] = useState("todos");
  const [filtroIA, setFiltroIA] = useState("todos");
  const [busca, setBusca] = useState("");

  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState(formVazio());
  const [formErro, setFormErro] = useState("");
  const [confirmarExclusao, setConfirmarExclusao] = useState(null);

  const formRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(CHAVE_STORAGE, false);
        if (res && res.value) {
          setEntries(JSON.parse(res.value));
        } else {
          setEntries(SEED_DATA);
          await window.storage.set(CHAVE_STORAGE, JSON.stringify(SEED_DATA), false);
        }
      } catch (e) {
        setEntries(SEED_DATA);
        try {
          await window.storage.set(CHAVE_STORAGE, JSON.stringify(SEED_DATA), false);
        } catch (e2) { /* segue com dados em memória */ }
      }
      setCarregado(true);
    })();
  }, []);

  async function persistir(novasEntries) {
    setEntries(novasEntries);
    setSalvando(true);
    setErro("");
    try {
      await window.storage.set(CHAVE_STORAGE, JSON.stringify(novasEntries), false);
    } catch (e) {
      setErro("Não foi possível salvar agora. Suas alterações podem não persistir.");
    }
    setSalvando(false);
  }

  const anosDisponiveis = useMemo(() => {
    const set = new Set();
    entries.forEach((e) => {
      const p = parseDataBR(e.dataInicio);
      if (p) set.add(p.ano);
    });
    return Array.from(set).sort((a, b) => b - a);
  }, [entries]);

  const filtradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return entries
      .filter((e) => {
        const p = parseDataBR(e.dataInicio);
        if (filtroAno !== "todos") {
          if (!p || String(p.ano) !== filtroAno) return false;
        }
        if (filtroMes !== "todos") {
          if (!p || String(p.mes).padStart(2, "0") !== filtroMes) return false;
        }
        if (filtroTipo !== "todos" && e.tipo !== filtroTipo) return false;
        if (filtroResp !== "todos" && e.responsavel !== filtroResp) return false;
        if (filtroIA !== "todos" && e.ia !== filtroIA) return false;
        if (q && !(e.sobre || "").toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const pa = parseDataBR(a.dataInicio);
        const pb = parseDataBR(b.dataInicio);
        const ta = pa ? pa.ano * 10000 + pa.mes * 100 + pa.dia : -1;
        const tb = pb ? pb.ano * 10000 + pb.mes * 100 + pb.dia : -1;
        return tb - ta;
      });
  }, [entries, filtroAno, filtroMes, filtroTipo, filtroResp, filtroIA, busca]);

  const stats = useMemo(() => {
    const total = filtradas.length;
    const itens = filtradas.reduce((s, e) => s + (Number(e.quantidade) || 0), 0);
    const comIA = filtradas.filter((e) => e.ia === "Sim").length;
    const pctIA = total > 0 ? Math.round((comIA / total) * 100) : 0;
    const porTipo = {};
    filtradas.forEach((e) => {
      if (e.tipo) porTipo[e.tipo] = (porTipo[e.tipo] || 0) + 1;
    });
    let tipoTop = "—";
    let tipoTopCount = 0;
    Object.entries(porTipo).forEach(([t, c]) => {
      if (c > tipoTopCount) { tipoTop = t; tipoTopCount = c; }
    });
    return { total, itens, pctIA, tipoTop };
  }, [filtradas]);

  const filtrosAtivos =
    filtroAno !== "todos" || filtroMes !== "todos" || filtroTipo !== "todos" ||
    filtroResp !== "todos" || filtroIA !== "todos" || busca.trim() !== "";

  function limparFiltros() {
    setFiltroAno("todos");
    setFiltroMes("todos");
    setFiltroTipo("todos");
    setFiltroResp("todos");
    setFiltroIA("todos");
    setBusca("");
  }

  function abrirNovo() {
    setForm(formVazio());
    setEditandoId(null);
    setFormErro("");
    setMostrarForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function abrirEdicao(entry) {
    setForm({
      dataInicio: brParaIso(entry.dataInicio),
      dataFim: brParaIso(entry.dataFim),
      tipo: entry.tipo || "",
      quantidade: entry.quantidade || 1,
      sobre: entry.sobre || "",
      responsavel: entry.responsavel || "",
      ia: entry.ia || "Não",
      link: entry.link || "",
    });
    setEditandoId(entry.id);
    setFormErro("");
    setMostrarForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function fecharForm() {
    setMostrarForm(false);
    setEditandoId(null);
    setFormErro("");
    setForm(formVazio());
  }

  function salvarForm() {
    try {
      const faltando = [];
      if (!form.dataInicio) faltando.push("Data de início");
      if (!form.tipo) faltando.push("Tipo de trabalho");
      if (faltando.length > 0) {
        setFormErro(`Preencha: ${faltando.join(" e ")}.`);
        return;
      }
      setFormErro("");
      const novaEntry = {
        id: editandoId || gerarId(),
        dataInicio: isoParaBr(form.dataInicio),
        dataFim: isoParaBr(form.dataFim) || isoParaBr(form.dataInicio),
        tipo: form.tipo,
        quantidade: Number(form.quantidade) || 1,
        sobre: (form.sobre || "").trim(),
        responsavel: form.responsavel,
        ia: form.ia,
        link: (form.link || "").trim(),
      };
      let novas;
      if (editandoId) {
        novas = entries.map((e2) => (e2.id === editandoId ? novaEntry : e2));
      } else {
        novas = [...entries, novaEntry];
      }
      persistir(novas);
      fecharForm();
    } catch (err) {
      setFormErro("Erro ao salvar: " + (err && err.message ? err.message : String(err)));
    }
  }

  function excluir(id) {
    persistir(entries.filter((e) => e.id !== id));
    setConfirmarExclusao(null);
  }

  return (
    <div style={{ background: BG, minHeight: "100vh", fontFamily: FONT_BODY, color: "#111827" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        select, input { outline: none; }
        select:focus, input:focus { border-color: ${ACCENT_BLUE} !important; box-shadow: 0 0 0 3px rgba(36,81,179,0.12); }
      `}</style>

      <header style={{ background: HEADER_BG }} className="px-5 py-6 sm:px-8 sm:py-7">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="15" height="15" rx="3.5" fill={ACCENT_AMBER} />
              <rect x="21" y="2" width="17" height="10" rx="3.5" fill="#ffffff" opacity="0.9" />
              <rect x="2" y="21" width="17" height="17" rx="3.5" fill="#ffffff" opacity="0.55" />
              <rect x="23" y="16" width="15" height="22" rx="3.5" fill={ACCENT_BLUE} />
            </svg>
            <div>
              <h1 style={{ fontFamily: FONT_DISPLAY }} className="text-white text-xl sm:text-2xl font-semibold tracking-tight leading-tight">
                Registro de Atividades
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">Painel de produção — comunicação visual</p>
            </div>
          </div>
          <button
            onClick={abrirNovo}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-white shrink-0"
            style={{ background: ACCENT_BLUE }}
          >
            <Plus size={16} /> Nova atividade
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-6 space-y-5">
        {!carregado ? (
          <div className="flex items-center gap-2 text-slate-500 text-sm py-10 justify-center">
            <Loader2 size={16} className="animate-spin" /> Carregando registro...
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <StatCard label="Atividades" value={stats.total} />
              <StatCard label="Itens produzidos" value={stats.itens} />
              <StatCard label="Uso de IA" value={`${stats.pctIA}%`} />
              <StatCard label="Tipo mais frequente" value={stats.tipoTop} />
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Filter size={15} className="text-slate-400" />
                <span className="text-xs uppercase tracking-wide text-slate-500 font-medium">Filtros</span>
                {filtrosAtivos && (
                  <button onClick={limparFiltros} className="ml-auto text-xs flex items-center gap-1 text-slate-500 hover:text-slate-800">
                    <RotateCcw size={12} /> Limpar filtros
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Ano</label>
                  <select value={filtroAno} onChange={(e) => setFiltroAno(e.target.value)} className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm bg-white">
                    <option value="todos">Todos</option>
                    {anosDisponiveis.map((a) => <option key={a} value={String(a)}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Mês</label>
                  <select value={filtroMes} onChange={(e) => setFiltroMes(e.target.value)} className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm bg-white">
                    <option value="todos">Todos</option>
                    {MESES.map((m) => <option key={m.v} value={m.v}>{m.l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Tipo de trabalho</label>
                  <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)} className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm bg-white">
                    <option value="todos">Todos</option>
                    {TIPOS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Responsável</label>
                  <select value={filtroResp} onChange={(e) => setFiltroResp(e.target.value)} className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm bg-white">
                    <option value="todos">Todos</option>
                    {RESPONSAVEIS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">IA</label>
                  <select value={filtroIA} onChange={(e) => setFiltroIA(e.target.value)} className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm bg-white">
                    <option value="todos">Todos</option>
                    <option value="Sim">Sim</option>
                    <option value="Não">Não</option>
                  </select>
                </div>
                <div className="flex-1" style={{ minWidth: "180px" }}>
                  <label className="block text-xs text-slate-500 mb-1">Buscar em "Sobre"</label>
                  <div className="relative">
                    <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={busca}
                      onChange={(e) => setBusca(e.target.value)}
                      placeholder="Buscar..."
                      className="w-full border border-slate-200 rounded-lg pl-8 pr-2.5 py-1.5 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {mostrarForm && (
              <div ref={formRef} className="bg-white rounded-xl p-5 shadow-sm" style={{ border: `2px solid ${ACCENT_BLUE}` }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 style={{ fontFamily: FONT_DISPLAY }} className="text-base font-semibold">
                    {editandoId ? "Editar atividade" : "Nova atividade"}
                  </h2>
                  <button onClick={fecharForm} className="p-1.5 rounded hover:bg-slate-100 text-slate-400"><X size={18} /></button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Data de início *</label>
                    <input type="date" value={form.dataInicio} onChange={(e) => setForm({ ...form, dataInicio: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Data de término</label>
                    <input type="date" value={form.dataFim} onChange={(e) => setForm({ ...form, dataFim: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Tipo de trabalho *</label>
                    <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white">
                      <option value="">Selecione</option>
                      {TIPOS.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Quantidade</label>
                    <input type="number" min="1" value={form.quantidade} onChange={(e) => setForm({ ...form, quantidade: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div className="sm:col-span-2 md:col-span-2">
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Sobre</label>
                    <input type="text" value={form.sobre} onChange={(e) => setForm({ ...form, sobre: e.target.value })} placeholder="Descrição breve da atividade" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Responsável</label>
                    <select value={form.responsavel} onChange={(e) => setForm({ ...form, responsavel: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white">
                      <option value="">Não definido</option>
                      {RESPONSAVEIS.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Uso de IA</label>
                    <select value={form.ia} onChange={(e) => setForm({ ...form, ia: e.target.value })} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white">
                      <option value="Não">Não</option>
                      <option value="Sim">Sim</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 md:col-span-4">
                    <label className="block text-xs uppercase tracking-wide text-slate-500 mb-1">Link do trabalho</label>
                    <input type="text" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder={'https://... ou "Anexo email"'} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  {formErro && (
                    <div className="sm:col-span-2 md:col-span-4 text-sm px-3 py-2 rounded-lg" style={{ background: "#FEF2F2", color: "#B91C1C" }}>
                      {formErro}
                    </div>
                  )}
                  <div className="sm:col-span-2 md:col-span-4 flex items-center gap-3 pt-1">
                    <button type="button" onClick={salvarForm} className="px-4 py-2 rounded-lg text-white text-sm font-medium" style={{ background: ACCENT_BLUE }}>
                      {editandoId ? "Salvar alterações" : "Adicionar atividade"}
                    </button>
                    <button type="button" onClick={fecharForm} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr style={{ background: "#F8FAFC" }} className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-3 py-2.5 whitespace-nowrap">Ações</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">Data de início</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">Data de término</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">Tipo de trabalho</th>
                    <th className="px-3 py-2.5 whitespace-nowrap text-right">Qtde.</th>
                    <th className="px-3 py-2.5">Sobre</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">Responsável</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">IA</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">Link do trabalho</th>
                  </tr>
                </thead>
                <tbody>
                  {filtradas.length === 0 && (
                    <tr>
                      <td colSpan={9} className="px-3 py-10 text-center text-slate-400 text-sm">
                        Nenhuma atividade encontrada para os filtros selecionados.
                        {filtrosAtivos && (
                          <button onClick={limparFiltros} className="ml-2 underline" style={{ color: ACCENT_BLUE }}>
                            Limpar filtros
                          </button>
                        )}
                      </td>
                    </tr>
                  )}
                  {filtradas.map((entry) => (
                    <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50 align-top">
                      <td className="px-3 py-2 whitespace-nowrap">
                        {confirmarExclusao === entry.id ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-red-600 mr-0.5">Excluir?</span>
                            <button onClick={() => excluir(entry.id)} className="p-1 rounded bg-red-600 text-white"><Check size={13} /></button>
                            <button onClick={() => setConfirmarExclusao(null)} className="p-1 rounded bg-slate-200"><X size={13} /></button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <button onClick={() => abrirEdicao(entry)} className="p-1.5 rounded hover:bg-slate-200 text-slate-500" title="Editar"><Pencil size={14} /></button>
                            <button onClick={() => setConfirmarExclusao(entry.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600" title="Excluir"><Trash2 size={14} /></button>
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap" style={{ fontFamily: FONT_MONO, fontSize: "13px" }}>{entry.dataInicio || "—"}</td>
                      <td className="px-3 py-2 whitespace-nowrap" style={{ fontFamily: FONT_MONO, fontSize: "13px" }}>{entry.dataFim || "—"}</td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {entry.tipo ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ background: TIPO_CORES[entry.tipo] || "#6B7280" }}>
                            {entry.tipo}
                          </span>
                        ) : <span className="text-slate-300">—</span>}
                      </td>
                      <td className="px-3 py-2 text-right" style={{ fontFamily: FONT_MONO, fontSize: "13px" }}>{entry.quantidade}</td>
                      <td className="px-3 py-2" style={{ minWidth: "200px", maxWidth: "320px" }}>{entry.sobre || <span className="text-slate-300">—</span>}</td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {entry.responsavel ? (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full text-white font-semibold flex items-center justify-center shrink-0" style={{ background: RESP_CORES[entry.responsavel] || "#9CA3AF", fontSize: "10px" }}>
                              {entry.responsavel[0]}
                            </span>
                            <span className="text-sm">{entry.responsavel}</span>
                          </span>
                        ) : <span className="text-slate-300 text-xs">Não definido</span>}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {entry.ia === "Sim" ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: "#DCFCE7", color: "#15803D" }}>
                            <Sparkles size={11} /> Sim
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500">Não</span>
                        )}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap" style={{ maxWidth: "200px" }}>
                        {entry.link ? (
                          entry.link.startsWith("http") ? (
                            <a href={entry.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm hover:underline" style={{ color: ACCENT_BLUE }}>
                              <LinkIcon size={12} /> Abrir
                            </a>
                          ) : (
                            <span className="text-sm text-slate-500 truncate inline-block" style={{ maxWidth: "180px" }} title={entry.link}>{entry.link}</span>
                          )
                        ) : <span className="text-slate-300">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span>{salvando ? "Salvando..." : "Alterações são salvas automaticamente."}</span>
              {erro && <span className="text-red-500">{erro}</span>}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
