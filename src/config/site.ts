/** Dados do sistema, num lugar só. Ao criar um projeto a partir do boilerplate, comece por aqui. */
export const site = {
  nome: 'Boilerplate GSA',
  descricao: 'Base para os sistemas do Governo de Pernambuco.',
  repositorio: 'https://github.com/devpabloh/boilerplate-gsa',
  /** Menu do Header e do Footer. Filtre por permissão aqui, se o sistema tiver. */
  navegacao: [
    { rotulo: 'Início', to: '/' },
    { rotulo: 'Componentes', to: '/componentes' },
    { rotulo: 'Skills', to: '/skills' },
    { rotulo: 'Migração', to: '/migracao' }
  ],
  /** Design system oficial, mantido pelo Estado. Os marcados com `principal` aparecem também no Footer. */
  padraoOficial: [
    {
      rotulo: 'Portal do Padrão Digital',
      href: 'https://ligadigital.pe.gov.br/padrao-digital',
      texto: 'Princípios, acessibilidade e o kit de interface oficial.',
      principal: true
    },
    {
      rotulo: 'Storybook oficial',
      // Com o index.html: sem ele, o endereço abre uma página vazia do portal
      href: 'https://ligadigital.pe.gov.br/storybook/index.html',
      texto: 'Componentes funcionando, cores, ícones e modelos de tela.',
      principal: true
    },
    {
      rotulo: '@uigovpe/components',
      href: 'https://www.npmjs.com/package/@uigovpe/components',
      texto: 'Biblioteca oficial de componentes em React, no npm.'
    },
    {
      rotulo: '@uigovpe/styles',
      href: 'https://www.npmjs.com/package/@uigovpe/styles',
      texto: 'Cores, medidas e estilos oficiais. Este boilerplate usa este pacote.'
    },
    {
      rotulo: 'create-uigovpe',
      href: 'https://www.npmjs.com/package/create-uigovpe',
      texto: 'Comando que cria um projeto novo com a biblioteca oficial.'
    }
  ],
  linksExternos: [
    { rotulo: 'Portal do Governo', href: 'https://www.pe.gov.br/' },
    { rotulo: 'Portal da Transparência', href: 'https://transparencia.pe.gov.br/' },
    { rotulo: 'Acesso à Informação', href: 'https://www.lai.pe.gov.br/' },
    { rotulo: 'Ouvidoria', href: 'https://www.ouvidoria.pe.gov.br/' }
  ]
};
