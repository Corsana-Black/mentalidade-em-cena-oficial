export type Category = "Estratégia" | "Liderança" | "Comportamento" | "Vendas" | string;

export interface Article {
  id: string;
  slug: string;
  title: string;
  lesson: string;
  category: Category;
  image: string;
  readingTime: number;
  youtubeId?: string;
  content: string;
  tips: string[];
  publishedAt: string;
  views: number;
  likes: number;
}

export const articles: Article[] = [
  {
    id: "1",
    slug: "coringa-empreendedorismo",
    title: "O que o Coringa nos ensina sobre reinvenção pessoal",
    lesson: "A transformação radical exige coragem para abandonar o que não funciona.",
    category: "Filmes",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600&h=400&fit=crop",
    readingTime: 5,
    youtubeId: "dQw4w9WgXcQ",
    publishedAt: "2025-03-28",
    views: 1842,
    likes: 312,
    content: "Arthur Fleck não nasceu como Coringa. Ele foi moldado pelas circunstâncias, mas fez uma escolha: parar de se esconder. No empreendedorismo, a reinvenção pessoal é uma das ferramentas mais poderosas. Muitos empreendedores de sucesso passaram por fracassos antes de encontrar seu verdadeiro caminho.\n\nA jornada do Coringa nos mostra que, por mais difícil que seja o ambiente, a capacidade de se adaptar e se transformar pode ser a diferença entre o sucesso e o fracasso.",
    tips: [
      "Identifique o que não está funcionando no seu negócio e tenha coragem de mudar",
      "Não tenha medo de recomeçar — muitos grandes empreendedores falharam várias vezes",
      "Use suas experiências difíceis como combustível para inovação",
    ],
  },
  {
    id: "2",
    slug: "breaking-bad-estrategia",
    title: "Breaking Bad: Lições de estratégia e posicionamento",
    lesson: "Conheça seu mercado melhor do que qualquer concorrente.",
    category: "Séries",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
    readingTime: 6,
    youtubeId: "",
    publishedAt: "2025-03-25",
    views: 2310,
    likes: 489,
    content: "Walter White dominou seu mercado não apenas pela qualidade do produto, mas pela compreensão profunda de cada variável envolvida. Embora suas ações sejam moralmente questionáveis, suas estratégias de negócio oferecem lições valiosas.\n\nEle entendeu a importância do branding (o produto azul), da distribuição eficiente e de conhecer cada detalhe do seu setor.",
    tips: [
      "Estude seu mercado obsessivamente — dados são poder",
      "Crie um diferencial que seja impossível de copiar",
      "Construa parcerias estratégicas, mas mantenha o controle da sua visão",
    ],
  },
  {
    id: "3",
    slug: "naruto-persistencia",
    title: "Naruto e o poder da persistência nos negócios",
    lesson: "O talento importa, mas a determinação vence no longo prazo.",
    category: "Animes",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=400&fit=crop",
    readingTime: 4,
    youtubeId: "",
    publishedAt: "2025-04-01",
    views: 3105,
    likes: 621,
    content: "Naruto Uzumaki começou como o pior aluno da academia. Sem talento natural, sem família influente, sem recursos. Mas ele tinha algo que muitos não tinham: uma determinação inabalável.\n\nNo mundo dos negócios, vemos histórias semelhantes todos os dias. Empreendedores que não tinham nenhuma vantagem competitiva inicial, mas que, através de persistência e trabalho duro, construíram impérios.",
    tips: [
      "Defina metas claras e não desista ao primeiro obstáculo",
      "Busque mentores — até Naruto teve Jiraiya e Kakashi",
      "Celebre pequenas vitórias para manter a motivação",
    ],
  },
  {
    id: "4",
    slug: "start-up-dorama-lideranca",
    title: "Start-Up (Dorama): Como liderar uma startup do zero",
    lesson: "Liderança genuína atrai as pessoas certas para o seu time.",
    category: "Doramas",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop",
    readingTime: 7,
    youtubeId: "",
    publishedAt: "2025-03-20",
    views: 1567,
    likes: 278,
    content: "O dorama Start-Up retrata com precisão os desafios de criar uma empresa de tecnologia do zero. A protagonista Seo Dal-mi nos mostra que liderança não é sobre ter todas as respostas, mas sobre inspirar confiança.\n\nAs dinâmicas entre os personagens revelam lições fundamentais sobre formação de equipe, captação de investimentos e pivotagem de modelo de negócio.",
    tips: [
      "Monte um time com habilidades complementares às suas",
      "Esteja preparado para pivotar — a primeira ideia raramente é a final",
      "Networking é investimento, não perda de tempo",
    ],
  },
  {
    id: "5",
    slug: "vingadores-trabalho-equipe",
    title: "Vingadores: O segredo de montar um time de alta performance",
    lesson: "Um líder sabe que sozinho não chega a lugar nenhum.",
    category: "Filmes",
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&h=400&fit=crop",
    readingTime: 5,
    youtubeId: "",
    publishedAt: "2025-04-03",
    views: 4201,
    likes: 890,
    content: "Nick Fury sabia que nenhum herói poderia enfrentar todas as ameaças sozinho. Ele montou um time de especialistas, cada um com habilidades únicas.\n\nNo empreendedorismo, a lição é clara: construa um time diverso, com pontos fortes complementares. Delegue, confie e dê autonomia.",
    tips: [
      "Contrate pessoas melhores que você em suas áreas de expertise",
      "Crie uma cultura onde conflitos construtivos são bem-vindos",
      "Alinhe a visão da empresa para que todos remem na mesma direção",
    ],
  },
  {
    id: "6",
    slug: "attack-on-titan-lideranca-crise",
    title: "Attack on Titan: Liderança em tempos de crise",
    lesson: "Decisões difíceis definem verdadeiros líderes.",
    category: "Animes",
    image: "https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=600&h=400&fit=crop",
    readingTime: 6,
    youtubeId: "",
    publishedAt: "2025-03-15",
    views: 2780,
    likes: 534,
    content: "Erwin Smith é um dos exemplos mais poderosos de liderança sob pressão na ficção. Ele toma decisões impossíveis, sacrifica muito e mantém a visão do objetivo maior.\n\nNo mundo real, empreendedores enfrentam crises constantemente — e é nesses momentos que a liderança verdadeira aparece.",
    tips: [
      "Em crises, comunique-se com transparência total com seu time",
      "Tenha um plano B (e C) para cenários de risco",
      "Não paralise diante de decisões difíceis — indecisão custa caro",
    ],
  },
];

export const categories: Category[] = ["Estratégia", "Liderança", "Comportamento", "Vendas"];
