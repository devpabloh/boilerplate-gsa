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
  linksExternos: [
    { rotulo: 'Portal do Governo', href: 'https://www.pe.gov.br/' },
    { rotulo: 'Portal da Transparência', href: 'https://transparencia.pe.gov.br/' },
    { rotulo: 'Acesso à Informação', href: 'https://www.lai.pe.gov.br/' },
    { rotulo: 'Ouvidoria', href: 'https://www.ouvidoria.pe.gov.br/' }
  ]
};
