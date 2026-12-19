export const profile = {
  name: 'Lorenzo Accasto',
  title: 'Técnico em Desenvolvimento de Sistemas',
  areas: ['DevOps', 'Cybersecurity', 'Full Stack'],
  location: 'São Paulo, SP',
  about: [
    'Sou formado como Técnico em Desenvolvimento de Sistemas e construo aplicações web completas, do front-end ao banco de dados. Meu interesse está no que sustenta um bom software: automação, segurança e qualidade.',
    'Nos meus projetos de TCC, trabalhei com autenticação, APIs REST, integração com IA, testes automatizados e pipelines de CI. Busco minha primeira oportunidade formal para aplicar isso em problemas reais.',
  ],
  facts: [
    ['Formação', 'Técnico em Desenvolvimento de Sistemas'],
    ['Conquista', '2º lugar na OBMEP 2024'],
    ['Local', 'São Paulo, SP'],
    ['Idiomas', 'Português nativo, inglês intermediário-avançado'],
  ],
  email: 'lorenzo.accasto@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/lorenzo-accasto/',
  github: 'https://github.com/Accasto',
}

export const focus = [
  {
    title: 'DevOps',
    text: 'Pipelines de CI no GitHub Actions rodando lint, testes e build a cada alteração.',
  },
  {
    title: 'Cybersecurity',
    text: 'JWT com bcrypt, CORS, Helmet e rate limiting nas APIs, além de noções de LGPD.',
  },
  {
    title: 'Full Stack',
    text: 'Interfaces em React e APIs em Node.js e Express com banco de dados relacional.',
  },
]

export const projects = [
  {
    title: 'NexHealth',
    kind: 'TCC · Full Stack',
    description:
      'Monitoramento de saúde pessoal com sono, água, exercício, peso e agenda médica, além de um assistente de IA. API REST em Express e SPA em React com dashboard, gráficos interativos, testes e CI no GitHub Actions.',
    stack: ['React 19', 'Vite', 'Tailwind v4', 'Express 5', 'JWT', 'Jest', 'GitHub Actions'],
    link: 'https://github.com/Accasto/NexHealth',
    color: '#ff6a1a',
    image: null,
  },
  {
    title: 'NexPath',
    kind: 'TCC · Full Stack',
    description:
      'Assistente financeiro pessoal com IA para finanças, metas, dieta e treinos. A IA executa ações no app por function calling. O backend usa JWT com rotação de tokens, HTTPS, rate limiting e sanitização de entradas.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Groq API', 'React'],
    link: 'https://github.com/Accasto/NexPath',
    color: '#d9590f',
    image: null,
  },
  {
    title: 'N11 Street',
    kind: 'Projeto real · Cliente',
    description:
      'Site desenvolvido para um amigo que vende camisetas, levando um negócio real para a web com navegação simples e identidade visual própria.',
    stack: ['Web', 'Design responsivo'],
    link: null,
    color: '#a35a2a',
    image: null,
  },
]

export const education = [
  {
    when: '2024',
    title: '2º lugar na OBMEP',
    place: 'Olimpíada Brasileira de Matemática das Escolas Públicas',
    highlight: true,
    file: null,
  },
  {
    when: '2026',
    title: 'Técnico em Desenvolvimento de Sistemas',
    place: 'E.E PEI MMDC · Ensino Médio com Técnico · Concluído',
    file: null,
  },
  {
    when: 'Curso',
    title: 'Cybersecurity',
    place: 'FIAP (EAD) · Segurança da informação, LGPD e proteção de dados',
    file: null,
  },
  {
    when: 'Curso',
    title: 'Desenvolvimento de Games',
    place: 'Super Geeks · Lógica de programação e estrutura de jogos',
    file: null,
  },
  {
    when: 'Curso',
    title: 'Informática Completa',
    place: 'São Judas · Pacote Office, sistemas operacionais e redes',
    file: null,
  },
  {
    when: 'Curso',
    title: 'Inglês intermediário-avançado',
    place: 'Plataforma SPEAK (EAD) · Leitura técnica fluente',
    file: null,
  },
]
