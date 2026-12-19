export const contact = {
  email: 'lorenzo.accasto@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/lorenzo-accasto/',
  github: 'https://github.com/Accasto',
  phone: '5511994372708',
  map: 'https://www.google.com/maps/search/?api=1&query=Mooca%2C+S%C3%A3o+Paulo',
}

export const content = {
  pt: {
    meta: {
      title: 'Lorenzo Accasto | Desenvolvedor FullStack',
      description:
        'Portfólio de Lorenzo Accasto, desenvolvedor FullStack com interesse em DevOps, CyberSecurity, Automação e Engenharia Reversa.',
    },
    nav: { skills: 'Habilidades', projects: 'Projetos', education: 'Formação', contact: 'Contato' },
    ui: {
      menu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      theme: 'Alternar tema',
      lang: 'Mudar idioma para inglês',
      top: 'Voltar ao topo',
      home: 'LA, ir para o início',
      photo: 'Foto de Lorenzo Accasto',
    },
    splash: 'Bem vindo(a) ao meu portfólio',
    hero: {
      role: 'Desenvolvedor FullStack',
      desc: 'Desenvolvedor FullStack formado em Técnico em desenvolvimento de sistemas pelo ensino médio na instituição E.E PEI MMDC. Tenho interesse em DevOps, CyberSecurity, Automação e Engenharia Reversa. Em busca de oportunidades com o objetivo de aprimorar habilidades, buscando conhecimento e experiência transformando tecnologia em soluções práticas e inovadoras',
      whatsappText: 'Olá, Lorenzo! Vi seu portfólio e gostaria de conversar.',
    },
    skills: {
      title: 'Habilidades',
      boards: {
        front: ['Front-end', 'Interfaces e estilo'],
        back: ['Back-end', 'APIs e autenticação'],
        db: ['Banco de dados', 'Modelagem e consultas'],
        tools: ['Ferramentas e Tecnologias', 'Versionamento, CI/CD, nuvem, sistemas e produtividade'],
      },
    },
    projects: {
      title: 'Projetos',
      code: 'Ver código',
      soon: 'Imagem em breve',
      items: {
        nexhealth: {
          kind: 'TCC · Full Stack',
          desc: 'Monitoramento de saúde pessoal com sono, água, exercício, peso e agenda médica, além de um assistente de IA. API REST em Express e SPA em React com dashboard, gráficos interativos, testes e CI no GitHub Actions.',
        },
        nexpath: {
          kind: 'TCC · Full Stack',
          desc: 'Assistente financeiro pessoal com IA para finanças, metas, dieta e treinos. A IA executa ações no app por function calling. O backend usa JWT com rotação de tokens, HTTPS, rate limiting e sanitização de entradas.',
        },
      },
    },
    education: {
      title: 'Formação',
      achievement: 'Conquistas',
      achievementTitle: '2º lugar na OBMEP 2024',
      achievementText: 'Olimpíada Brasileira de Matemática das Escolas Públicas.',
      languages: 'Idiomas',
      langs: [
        ['Inglês', 'B2'],
        ['Espanhol', 'B1'],
        ['Italiano', 'A1'],
      ],
      blocks: [
        { name: 'E.E PEI MMDC', label: 'Ensino médio técnico', items: ['Técnico em Desenvolvimento de Sistemas (2026)'] },
        { name: 'São Judas', label: 'Curso', items: ['Informática completa'] },
        { name: 'Harvard', label: 'Curso', items: ['CS50x'] },
        {
          name: 'FIAP',
          label: 'Cursos',
          items: [
            'Cybersecurity',
            'ChatBots',
            'DevOps & Agile Culture',
            'Engenharia de Software',
            'Inteligência Artificial e Computacional',
            'Inteligência Artificial Responsável',
            'Linux Fundamentos',
            'Python Development',
            'Python',
          ],
        },
        {
          name: 'DIO',
          label: 'Cursos',
          items: ['Santander · Cibersegurança do Zero à Prática', 'Itaú · Java com Inteligência Artificial'],
        },
        {
          name: 'Microsoft Learn',
          label: 'Cursos',
          items: ['DevOps foundations: The core principles and practices', 'Introduction to cloud infrastructure'],
        },
        { name: 'SuperGeeks', label: 'Curso', items: ['Desenvolvimento de games (Fase 0, Fase 1, Fase 2)'] },
      ],
    },
    contact: {
      title: 'Contato',
      location: 'Localização',
      place: 'Mooca - SP',
      email: 'E-mail',
      formTitle: 'Envie uma mensagem',
      name: 'Seu nome',
      message: 'Sua mensagem',
      send: 'Enviar mensagem',
      note: 'Abre seu aplicativo de e-mail com a mensagem pronta.',
      subject: 'Contato pelo portfólio',
      from: 'De',
    },
  },
  en: {
    meta: {
      title: 'Lorenzo Accasto | FullStack Developer',
      description:
        "Lorenzo Accasto's portfolio, a FullStack developer interested in DevOps, CyberSecurity, Automation and Reverse Engineering.",
    },
    nav: { skills: 'Skills', projects: 'Projects', education: 'Education', contact: 'Contact' },
    ui: {
      menu: 'Open menu',
      closeMenu: 'Close menu',
      theme: 'Toggle theme',
      lang: 'Mudar idioma para português',
      top: 'Back to top',
      home: 'LA, go to start',
      photo: 'Photo of Lorenzo Accasto',
    },
    splash: 'Welcome to my portfolio',
    hero: {
      role: 'FullStack Developer',
      desc: 'FullStack Developer with a technical degree in Systems Development, earned through technical high school at E.E PEI MMDC. I am interested in DevOps, CyberSecurity, Automation and Reverse Engineering. Looking for opportunities to improve my skills, gain knowledge and experience, turning technology into practical and innovative solutions',
      whatsappText: 'Hi Lorenzo! I saw your portfolio and would like to talk.',
    },
    skills: {
      title: 'Skills',
      boards: {
        front: ['Front-end', 'Interfaces and styling'],
        back: ['Back-end', 'APIs and authentication'],
        db: ['Databases', 'Modeling and queries'],
        tools: ['Tools and Technologies', 'Versioning, CI/CD, cloud, systems and productivity'],
      },
    },
    projects: {
      title: 'Projects',
      code: 'View code',
      soon: 'Image coming soon',
      items: {
        nexhealth: {
          kind: 'Capstone · Full Stack',
          desc: 'Personal health tracking for sleep, water, exercise, weight and medical appointments, plus an AI assistant. REST API in Express and a React SPA with dashboard, interactive charts, tests and CI on GitHub Actions.',
        },
        nexpath: {
          kind: 'Capstone · Full Stack',
          desc: 'Personal finance assistant with AI for finances, goals, diet and workouts. The AI runs actions in the app through function calling. The backend uses JWT with token rotation, HTTPS, rate limiting and input sanitization.',
        },
      },
    },
    education: {
      title: 'Education',
      achievement: 'Achievements',
      achievementTitle: '2nd place at OBMEP 2024',
      achievementText: 'Brazilian Mathematics Olympiad of Public Schools.',
      languages: 'Languages',
      langs: [
        ['English', 'B2'],
        ['Spanish', 'B1'],
        ['Italian', 'A1'],
      ],
      blocks: [
        { name: 'E.E PEI MMDC', label: 'Technical high school', items: ['Systems Development Technician (2026)'] },
        { name: 'São Judas', label: 'Course', items: ['Complete computer science course'] },
        { name: 'Harvard', label: 'Course', items: ['CS50x'] },
        {
          name: 'FIAP',
          label: 'Courses',
          items: [
            'Cybersecurity',
            'ChatBots',
            'DevOps & Agile Culture',
            'Software Engineering',
            'Artificial and Computational Intelligence',
            'Responsible Artificial Intelligence',
            'Linux Fundamentals',
            'Python Development',
            'Python',
          ],
        },
        {
          name: 'DIO',
          label: 'Courses',
          items: ['Santander · Cybersecurity from Zero to Practice', 'Itaú · Java with Artificial Intelligence'],
        },
        {
          name: 'Microsoft Learn',
          label: 'Courses',
          items: ['DevOps foundations: The core principles and practices', 'Introduction to cloud infrastructure'],
        },
        { name: 'SuperGeeks', label: 'Course', items: ['Game development (Phase 0, Phase 1, Phase 2)'] },
      ],
    },
    contact: {
      title: 'Contact',
      location: 'Location',
      place: 'Mooca - SP, Brazil',
      email: 'Email',
      formTitle: 'Send a message',
      name: 'Your name',
      message: 'Your message',
      send: 'Send message',
      note: 'Opens your email app with the message ready.',
      subject: 'Contact from portfolio',
      from: 'From',
    },
  },
}
