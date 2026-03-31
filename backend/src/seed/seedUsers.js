const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config({ path: '../.env' });

const User = require('../models/User');
const OutrasInformacoes = require('../models/OutrasInformacoes');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gestorweb';

const users = [
  {
    cpf: '55294880210',
    password: '123456',
    role: 'superuser',
    nome: 'MARCOS ANTÔNIO FERREIRA DA COSTA',
    posto: 'CEL QOPM',
    rg: '31245',
    rgMilitar: '31245',
    unidadeLotacao: 'DITEL',
    unidadeAtividade: 'DITEL',
    funcao: 'DIRETOR DA DIRETORIA DE TELEMÁTICA',
    situacaoFuncional: 'PRONTO PARA EXERCÍCIO DAS ATRIBUIÇÕES',
    comportamentoDisciplinar: 'ÓTIMO',
    setorAtividade: 'SEÇÃO DE ADMINISTRAÇÃO TECNOLÓGICA',
    funcaoUnidade: 'DIRETOR',
    diariasInfo: 'Parabéns, você não possui nenhuma pendência no SIAFE.',
    tempoServico: '30 anos, 8 meses e 15 dias',
    atividade: 'Efetivo Serviço: DITEL',
    cnh: '00152173801',
    cnhCategoria: 'B',
    cnhValidade: '01/01/2030',
    cartaoSUS: '987654321098765',
    tituloEleitor: '0089 0568 1350',
    zonaEleitor: '001',
    secaoEleitor: '0021',
    dataNascimento: '30/03/1970',
    naturalidade: 'BELÉM-PA',
    nacionalidade: 'BRASILEIRO',
    estadoCivil: 'CASADO',
    religiao: 'CATÓLICO',
    sexo: 'M',
    corRaca: 'PARDA CLARA',
    escolaridade: 'NÍVEL SUPERIOR COMPLETO',
    habilidadeProfissional: 'INFORMÁTICA AVANÇADA',
    habilidadeEsportiva: 'FUTEBOL/NATAÇÃO',
    formacaoSuperior: 'ADMINISTRAÇÃO',
    planoSaude: 'HAPVIDA',
    subJudice: 'NÃO'
  },
  {
    cpf: '45268973102',
    password: 'admin123',
    role: 'admin',
    nome: 'RODRIGO NASCIMENTO TAVARES',
    posto: 'TEN CEL QOPM',
    rg: '34782',
    rgMilitar: '34782',
    unidadeLotacao: 'DITEL',
    unidadeAtividade: 'DITEL',
    funcao: 'SUBDIRETOR DA DIRETORIA DE TELEMÁTICA / CHEFE DA SEÇÃO DE ADMINISTRAÇÃO TECNOLÓGICA',
    situacaoFuncional: 'GOZANDO FÉRIAS',
    comportamentoDisciplinar: 'ÓTIMO',
    setorAtividade: 'SEÇÃO DE OPERAÇÕES',
    funcaoUnidade: 'CHEFE DE SEÇÃO',
    diariasInfo: 'Parabéns, você não possui nenhuma pendência no SIAFE.',
    tempoServico: '25 anos, 3 meses e 22 dias',
    atividade: 'Efetivo Serviço: DITEL',
    cnh: '04587912340',
    cnhCategoria: 'AB',
    cnhValidade: '15/06/2028',
    cartaoSUS: '876543210987654',
    tituloEleitor: '0125 4478 2210',
    zonaEleitor: '003',
    secaoEleitor: '0045',
    dataNascimento: '12/07/1975',
    naturalidade: 'MARABÁ-PA',
    nacionalidade: 'BRASILEIRO',
    estadoCivil: 'SOLTEIRO',
    religiao: 'EVANGÉLICO',
    sexo: 'M',
    corRaca: 'BRANCA',
    escolaridade: 'NÍVEL SUPERIOR COMPLETO',
    habilidadeProfissional: 'GESTÃO DE PROJETOS',
    habilidadeEsportiva: 'CORRIDA/CICLISMO',
    formacaoSuperior: 'DIREITO',
    planoSaude: 'UNIMED',
    subJudice: 'NÃO'
  },
  {
    cpf: '89034567812',
    password: 'user123',
    role: 'user',
    nome: 'ALEXANDRE SILVA MONTEIRO',
    posto: 'MAJ QOPM',
    rg: '38291',
    rgMilitar: '38291',
    unidadeLotacao: 'DITEL',
    unidadeAtividade: 'DITEL',
    funcao: 'CHEFE DA SEÇÃO DE ELABORAÇÃO DE PROCESSOS DA DIRETORIA DE LICITAÇÃO',
    situacaoFuncional: 'PRONTO PARA EXERCÍCIO DAS ATRIBUIÇÕES',
    comportamentoDisciplinar: 'BOM',
    setorAtividade: 'SEÇÃO DE ADMINISTRAÇÃO TECNOLÓGICA',
    funcaoUnidade: 'CHEFE DE SEÇÃO',
    diariasInfo: 'Parabéns, você não possui nenhuma pendência no SIAFE.',
    tempoServico: '18 anos, 11 meses e 5 dias',
    atividade: 'Efetivo Serviço: DITEL',
    cnh: '07821456930',
    cnhCategoria: 'D',
    cnhValidade: '20/09/2029',
    cartaoSUS: '765432109876543',
    tituloEleitor: '0234 7891 3450',
    zonaEleitor: '002',
    secaoEleitor: '0032',
    dataNascimento: '05/11/1982',
    naturalidade: 'SANTARÉM-PA',
    nacionalidade: 'BRASILEIRO',
    estadoCivil: 'CASADO',
    religiao: 'CATÓLICO',
    sexo: 'M',
    corRaca: 'PARDA',
    escolaridade: 'MÉDIO COMPLETO',
    habilidadeProfissional: 'INFORMÁTICA BÁSICA',
    habilidadeEsportiva: 'FUTEBOL/NATAÇÃO',
    formacaoSuperior: '',
    planoSaude: '',
    subJudice: 'NÃO'
  },
  {
    cpf: '13578902456',
    password: 'user456',
    role: 'user',
    nome: 'PATRÍCIA RAMOS OLIVEIRA',
    posto: '1ª TEN QOPM',
    rg: '44563',
    rgMilitar: '44563',
    unidadeLotacao: 'DITEL',
    unidadeAtividade: 'DL',
    funcao: 'CHEFE DA SEÇÃO DE ELABORAÇÃO DE PROCESSOS DA DIRETORIA DE LICITAÇÃO',
    situacaoFuncional: 'PRONTO PARA EXERCÍCIO DAS ATRIBUIÇÕES',
    comportamentoDisciplinar: 'ÓTIMO',
    setorAtividade: 'SEÇÃO DE PROCESSOS',
    funcaoUnidade: 'OFICIAL DE OPERAÇÕES',
    diariasInfo: 'Parabéns, você não possui nenhuma pendência no SIAFE.',
    tempoServico: '9 anos, 2 meses e 18 dias',
    atividade: 'Efetivo Serviço: DITEL',
    cnh: '09234178560',
    cnhCategoria: 'B',
    cnhValidade: '03/03/2031',
    cartaoSUS: '654321098765432',
    tituloEleitor: '0345 8912 4560',
    zonaEleitor: '001',
    secaoEleitor: '0018',
    dataNascimento: '22/04/1990',
    naturalidade: 'CASTANHAL-PA',
    nacionalidade: 'BRASILEIRA',
    estadoCivil: 'SOLTEIRA',
    religiao: 'CATÓLICA',
    sexo: 'F',
    corRaca: 'PARDA CLARA',
    escolaridade: 'NÍVEL SUPERIOR COMPLETO',
    habilidadeProfissional: 'GESTÃO PÚBLICA',
    habilidadeEsportiva: 'VÔLEI/CORRIDA',
    formacaoSuperior: 'CIÊNCIAS CONTÁBEIS',
    planoSaude: 'HAPVIDA',
    subJudice: 'NÃO'
  },
  {
    cpf: '67812345098',
    password: 'user789',
    role: 'user',
    nome: 'CARLOS EDUARDO SANTOS PEREIRA',
    posto: '2º TEN QOPM',
    rg: '47891',
    rgMilitar: '47891',
    unidadeLotacao: 'DITEL',
    unidadeAtividade: 'DITEL',
    funcao: 'CHEFE DA SEÇÃO DE SISTEMAS DE INFORMAÇÃO',
    situacaoFuncional: 'PRONTO PARA EXERCÍCIO DAS ATRIBUIÇÕES',
    comportamentoDisciplinar: 'ÓTIMO',
    setorAtividade: 'SEÇÃO DE SISTEMAS',
    funcaoUnidade: 'CHEFE DA SEÇÃO DE SISTEMAS',
    diariasInfo: 'Parabéns, você não possui nenhuma pendência no SIAFE.',
    tempoServico: '6 anos, 5 meses e 10 dias',
    atividade: 'Efetivo Serviço: DITEL',
    cnh: '01123456789',
    cnhCategoria: 'AB',
    cnhValidade: '10/12/2027',
    cartaoSUS: '543210987654321',
    tituloEleitor: '0456 0123 5670',
    zonaEleitor: '004',
    secaoEleitor: '0055',
    dataNascimento: '17/08/1993',
    naturalidade: 'ANANINDEUA-PA',
    nacionalidade: 'BRASILEIRO',
    estadoCivil: 'CASADO',
    religiao: 'EVANGÉLICO',
    sexo: 'M',
    corRaca: 'PARDA',
    escolaridade: 'NÍVEL SUPERIOR COMPLETO',
    habilidadeProfissional: 'DESENVOLVIMENTO DE SISTEMAS',
    habilidadeEsportiva: 'BASQUETE/MUSCULAÇÃO',
    formacaoSuperior: 'ENGENHARIA DA COMPUTAÇÃO',
    planoSaude: 'UNIMED',
    subJudice: 'NÃO'
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado ao MongoDB');
    await User.deleteMany({});
    await OutrasInformacoes.deleteMany({});
    console.log('🗑️  Dados anteriores removidos');
    const createdUsers = await User.create(users);
    console.log(`✅ ${createdUsers.length} usuários criados`);
    const superuser = createdUsers[0];
    const militares = createdUsers;

    const outrasInfoExemplos = [
      {
        militarId: militares[0]._id,
        data: '14/10/2001',
        publicacao: 'APRESENTAÇÃO: Por ter seguido para o município de Parauapebas-PA no dia 21 OUT 02, a fim de dar segurança ao local nas eleições/02, segundo turno. Bl nº 199/01',
        criadoPor: superuser._id
      },
      {
        militarId: militares[0]._id,
        data: '19/03/2004',
        publicacao: 'DIANTE DE INSPEÇÃO DE SAÚDE: Aos dezenove dias do mês de janeiro do ano de dois mil e quatro, reuniu-se a Formação Sanitária do 2º CPM-Batalhão Tapajós com Anexo de Saúde do CPR-I, sob a presidência do TEN CEL COSPM RG 2000 FERNANDO PEDRO FERREIRA BASTOS e DR. ANTÔNIO GOMES DE SOUZA.',
        criadoPor: superuser._id
      },
      {
        militarId: militares[0]._id,
        data: '06/07/2006',
        publicacao: 'PORTARIA Nº 002/06 - 2ªIG/da CME de 21 de JANEIRO DE 2005. ENCARREGADO: 1º TEN QOPM RG 27311 OPHIR DUARTE MUFARREJ da CM/PRI, SINDICADO: SD PM RG 24682 JOSE EDSON FERNANDES MONTEIRO, do CAP VITURNA - O ESTADO: PRAZO: 10 (dez) dias, podendo ser prorrogado por mais 05 (cinco) dias, se motivadamente for necessário.',
        criadoPor: superuser._id
      },
      {
        militarId: militares[2]._id,
        data: '25/10/2015',
        publicacao: 'MISSÃO ESPECIAL: Designado para compor a equipe de segurança na visita do Governador ao município de Santarém/PA. Bl nº 074/15. Período: 25 a 30 de outubro de 2015.',
        criadoPor: superuser._id
      },
      {
        militarId: militares[3]._id,
        data: '10/07/2019',
        publicacao: 'ELOGIO: Pela excelente atuação durante operação de segurança pública no período eleitoral do município de Marabá/PA. Bl nº 192/19. Parabenizada pelo Comandante Geral.',
        criadoPor: superuser._id
      },
      {
        militarId: militares[4]._id,
        data: '05/01/2022',
        publicacao: 'DESIGNAÇÃO: Fica designado para assumir a função de Chefe da Seção de Sistemas de Informação na DITEL a partir de 10/01/2022. Bl nº 005/22. Publicado em BGO nº 012/2022.',
        criadoPor: superuser._id
      }
    ];

    await OutrasInformacoes.create(outrasInfoExemplos);
    console.log(`✅ ${outrasInfoExemplos.length} registros de Outras Informações criados`);

    console.log('\n📋 Credenciais dos usuários:');
    users.forEach(u => {
      console.log(`  ${u.role.toUpperCase()} | CPF: ${u.cpf} | Senha: ${u.password} | Nome: ${u.posto} RG ${u.rg} ${u.nome}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro no seed:', error);
    process.exit(1);
  }
};

seed();
