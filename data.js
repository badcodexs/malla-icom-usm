// Plan de Estudios Oficial: Ingeniería Comercial — Plan 6607 (UTFSM Casa Central Valparaíso)
// Incluye requisitos oficiales del documento SIGA, requisitos intuidos para asignaturas nuevas
// y créditos SCT estimados para las 5 asignaturas que figuraban con 0 SCT en SIGA.

window.MALLA_COMERCIAL_DATA = {
  programInfo: {
    career: 'Ingeniería Comercial',
    plan: 'Plan 6607',
    campus: 'UTFSM · Casa Central Valparaíso'
  },

  categories: [
    { id: 'bas', name: 'Ciencias Básicas', color: '#d96b16' },
    { id: 'pro', name: 'Proyectos y Emprendimiento', color: '#dc1446' },
    { id: 'hum', name: 'Humanistas y Sostenibilidad', color: '#64b338' },
    { id: 'def', name: 'Defider', color: '#21598f' },
    { id: 'dat', name: 'Datos y Operaciones', color: '#6b1d99' },
    { id: 'eco', name: 'Economía', color: '#5c1b29' },
    { id: 'adm', name: 'Administración y Estrategia', color: '#3f8727' },
    { id: 'fin', name: 'Contabilidad y Finanzas', color: '#52736c' },
    { id: 'mkt', name: 'Marketing', color: '#1e78d6' },
    { id: 'ing', name: 'Inglés', color: '#4992eb' },
    { id: 'ele', name: 'Electivos y Optativos', color: '#ef5366' }
  ],

  semesters: [
    { num: 1, roman: 'I' },
    { num: 2, roman: 'II' },
    { num: 3, roman: 'III' },
    { num: 4, roman: 'IV', milestone: 'Práctica I' },
    { num: 5, roman: 'V' },
    { num: 6, roman: 'VI' },
    { num: 7, roman: 'VII' },
    { num: 8, roman: 'VIII', milestone: 'Licenciatura' },
    { num: 9, roman: 'IX' },
    { num: 10, roman: 'X', milestone: 'Título' }
  ],

  courses: [
    // ================= 1° SEMESTRE (31 SCT) =================
    {
      id: 1,
      code: 'MATE10',
      name: 'Álgebra y Geometría',
      sem: 1,
      cat: 'bas',
      credits: 6,
      prereqs: [],
      note: 'Oficial SIGA (6 SCT)'
    },
    {
      id: 2,
      code: 'ICS111',
      name: 'Administración de Empresas',
      sem: 1,
      cat: 'adm',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT)'
    },
    {
      id: 3,
      code: 'HAC100',
      name: 'Comunicación Escrita',
      fullName: 'Comunicación Escrita: Lectoescritura a partir de Grandes Obras',
      sem: 1,
      cat: 'hum',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT)'
    },
    {
      id: 4,
      code: 'INF130',
      name: 'Programación y Tratamiento de Datos para la Gestión',
      sem: 1,
      cat: 'dat',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT)'
    },
    {
      id: 5,
      code: 'ICS161',
      name: 'Introducción a la Economía',
      sem: 1,
      cat: 'eco',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT)'
    },
    {
      id: 6,
      code: 'HCW100',
      name: 'Inglés I',
      sem: 1,
      cat: 'ing',
      credits: 3,
      prereqs: [],
      note: 'Oficial SIGA (3 SCT)'
    },
    {
      id: 7,
      code: 'EFI100',
      name: 'Educación Física I',
      sem: 1,
      cat: 'def',
      credits: 2,
      prereqs: [],
      note: 'Oficial SIGA (2 SCT)'
    },

    // ================= 2° SEMESTRE (30 SCT) =================
    {
      id: 8,
      code: 'MATE11',
      name: 'Pre-Cálculo',
      sem: 2,
      cat: 'bas',
      credits: 5,
      prereqs: [1],
      note: 'Requisito oficial: MATE10'
    },
    {
      id: 9,
      code: 'MATE20',
      name: 'Álgebra Lineal',
      sem: 2,
      cat: 'bas',
      credits: 5,
      prereqs: [1],
      note: 'Requisito oficial: MATE10'
    },
    {
      id: 10,
      code: 'HAA102',
      name: 'Comunicación Oral',
      fullName: 'Comunicación Oral: Retórica y Puesta en Escena',
      sem: 2,
      cat: 'hum',
      credits: 5,
      prereqs: [3],
      note: 'Requisito oficial: HAC100'
    },
    {
      id: 11,
      code: 'INF303',
      name: 'Bases de Datos para la Gestión',
      sem: 2,
      cat: 'dat',
      credits: 5,
      prereqs: [4],
      note: 'Requisito oficial: INF130'
    },
    {
      id: 12,
      code: 'ICS140',
      name: 'Contabilidad I',
      sem: 2,
      cat: 'fin',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (sin prerrequisito)'
    },
    {
      id: 13,
      code: 'HCW101',
      name: 'Inglés II',
      sem: 2,
      cat: 'ing',
      credits: 3,
      prereqs: [6],
      note: 'Requisito oficial: HCW100'
    },
    {
      id: 14,
      code: 'EFI101',
      name: 'Educación Física II',
      sem: 2,
      cat: 'def',
      credits: 2,
      prereqs: [7],
      note: 'Requisito oficial: EFI100'
    },

    // ================= 3° SEMESTRE (28 SCT) =================
    {
      id: 15,
      code: 'MATE25',
      name: 'Cálculo Diferencial',
      sem: 3,
      cat: 'bas',
      credits: 5,
      prereqs: [8, 9],
      note: 'Requisito oficial: MATE11 + MATE20'
    },
    {
      id: 16,
      code: 'IDP107',
      name: 'Taller de Creatividad para el Emprendimiento',
      sem: 3,
      cat: 'pro',
      credits: 5,
      prereqs: [1, 3],
      note: 'Requisito oficial: HAC100 + MATE10'
    },
    {
      id: 17,
      code: 'ICS112',
      name: 'Legislación Empresarial',
      sem: 3,
      cat: 'adm',
      credits: 5,
      prereqs: [2],
      note: 'Requisito oficial: ICS111'
    },
    {
      id: 18,
      code: 'INF316',
      name: 'Programación para la Analítica de Gestión',
      sem: 3,
      cat: 'dat',
      credits: 5,
      prereqs: [11],
      note: 'Requisito oficial: INF303'
    },
    {
      id: 19,
      code: 'ICS144',
      name: 'Contabilidad II',
      sem: 3,
      cat: 'fin',
      credits: 5,
      prereqs: [12],
      note: 'Requisito oficial: ICS140'
    },
    {
      id: 20,
      code: 'HCW102',
      name: 'Inglés III',
      sem: 3,
      cat: 'ing',
      credits: 3,
      prereqs: [13],
      note: 'Requisito oficial: HCW101'
    },

    // ================= 4° SEMESTRE (30 SCT) =================
    {
      id: 21,
      code: 'MATE26',
      name: 'Cálculo Integral',
      sem: 4,
      cat: 'bas',
      credits: 5,
      prereqs: [15],
      note: 'Requisito oficial: MATE25'
    },
    {
      id: 22,
      code: 'IDP108',
      name: 'Taller de Pensamiento de Diseño',
      fullName: 'Taller de Pensamiento de Diseño para el Emprendimiento',
      sem: 4,
      cat: 'pro',
      credits: 5,
      prereqs: [16],
      note: 'Requisito oficial: IDP107'
    },
    {
      id: 23,
      code: 'IQA161',
      name: 'Introducción a la Ingeniería Sostenible',
      sem: 4,
      cat: 'hum',
      credits: 5,
      prereqs: [5],
      note: 'Requisito oficial: ICS161'
    },
    {
      id: 24,
      code: 'ICS142',
      name: 'Ingeniería Económica',
      sem: 4,
      cat: 'fin',
      credits: 5,
      prereqs: [4, 9],
      note: 'Requisito oficial: INF130 + MATE20'
    },
    {
      id: 25,
      code: 'ICS162',
      name: 'Microeconomía I',
      sem: 4,
      cat: 'eco',
      credits: 5,
      prereqs: [5, 15],
      note: 'Requisito oficial: ICS161 + MATE25'
    },
    {
      id: 26,
      code: 'HCW200',
      name: 'Inglés IV',
      sem: 4,
      cat: 'ing',
      credits: 3,
      prereqs: [20],
      note: 'Requisito oficial: HCW102'
    },
    {
      id: 27,
      code: 'DEW 0',
      name: 'Deportes',
      sem: 4,
      cat: 'def',
      credits: 2,
      prereqs: [14],
      note: 'Requisito oficial: EFI101 (equiv. DEW101)'
    },

    // ================= 5° SEMESTRE (33 SCT) =================
    {
      id: 28,
      code: 'MAT034',
      name: 'Probabilidad y Estadística',
      sem: 5,
      cat: 'bas',
      credits: 5,
      prereqs: [15],
      note: 'Requisito oficial: MATE25'
    },
    {
      id: 29,
      code: 'HAH101',
      name: 'Historia Económica',
      sem: 5,
      cat: 'hum',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (sin prerrequisito)'
    },
    {
      id: 30,
      code: 'ICS214',
      name: 'Personas y Organizaciones I',
      sem: 5,
      cat: 'adm',
      credits: 5,
      prereqs: [17],
      note: 'Requisito oficial: ICS112'
    },
    {
      id: 31,
      code: 'ICS70825',
      name: 'Marketing I',
      sem: 5,
      cat: 'mkt',
      credits: 5,
      prereqs: [2, 5],
      note: 'Requisito oficial: ICS111 + ICS161'
    },
    {
      id: 32,
      code: 'ICS31025',
      name: 'Macroeconomía I',
      sem: 5,
      cat: 'eco',
      credits: 5,
      prereqs: [25],
      note: 'Requisito oficial: ICS162'
    },
    {
      id: 33,
      code: 'HCW201',
      name: 'Inglés V',
      sem: 5,
      cat: 'ing',
      credits: 3,
      prereqs: [26],
      note: 'Requisito oficial: HCW200'
    },
    {
      id: 34,
      code: 'ICS244',
      name: 'Dirección Tributaria',
      sem: 5,
      cat: 'fin',
      credits: 5,
      prereqs: [12],
      note: 'Requisito oficial: ICS140'
    },

    // ================= 6° SEMESTRE (30 SCT) =================
    {
      id: 35,
      code: 'ICS294',
      name: 'Econometría',
      sem: 6,
      cat: 'dat',
      credits: 7,
      prereqs: [28],
      note: 'Requisito oficial: MAT034 (7 SCT)'
    },
    {
      id: 36,
      code: 'ICS297',
      name: 'Optimización para la Gestión',
      sem: 6,
      cat: 'dat',
      credits: 5,
      prereqs: [28],
      note: 'Requisito oficial: MAT034'
    },
    {
      id: 37,
      code: 'ICS316',
      name: 'Personas y Organizaciones II',
      sem: 6,
      cat: 'adm',
      credits: 5,
      prereqs: [30],
      note: 'Requisito oficial: ICS214'
    },
    {
      id: 38,
      code: 'ICS264',
      name: 'Microeconomía II',
      sem: 6,
      cat: 'eco',
      credits: 5,
      prereqs: [15, 25],
      note: 'Requisito oficial: MATE25 + ICS162'
    },
    {
      id: 39,
      code: 'ICS31125',
      name: 'Macroeconomía II',
      sem: 6,
      cat: 'eco',
      credits: 5,
      prereqs: [32],
      note: 'Requisito oficial: ICS31025 (Macroeconomía I)'
    },
    {
      id: 40,
      code: 'HCW202',
      name: 'Inglés VI',
      sem: 6,
      cat: 'ing',
      credits: 3,
      prereqs: [33],
      note: 'Requisito oficial: HCW201'
    },

    // ================= 7° SEMESTRE (32 SCT est.) =================
    {
      id: 41,
      code: 'ICS40125',
      name: 'Analítica para Negocios I',
      sem: 7,
      cat: 'dat',
      credits: 5,
      prereqs: [35],
      note: 'Requisito oficial: ICS294'
    },
    {
      id: 42,
      code: 'ICS315',
      name: 'Entorno Legal de la Empresa',
      sem: 7,
      cat: 'adm',
      credits: 7,
      prereqs: [29, 30, 34],
      note: 'Requisito oficial: ICS214 + HAH101 + ICS244 (7 SCT)'
    },
    {
      id: 43,
      code: 'ICS22126',
      name: 'Dirección Estratégica I',
      sem: 7,
      cat: 'adm',
      credits: 5,
      prereqs: [31, 34],
      note: 'Requisito oficial: ICS70825 + ICS244'
    },
    {
      id: 44,
      code: 'ICS265',
      name: 'Organización Industrial',
      sem: 7,
      cat: 'eco',
      credits: 5,
      prereqs: [32, 38],
      note: 'Requisito oficial: ICS264 + ICS31025'
    },
    {
      id: 45,
      code: 'ICS164',
      name: 'Evaluación Privada y Social de Proyectos',
      sem: 7,
      cat: 'pro',
      credits: 5,
      estimatedCredits: true,
      prereqs: [24, 25],
      note: '5 SCT y requisitos (ICS142 + ICS162) intuidos (0 SCT en PDF)'
    },
    {
      id: 46,
      code: 'ICS41226',
      name: 'Finanzas I',
      sem: 7,
      cat: 'fin',
      credits: 5,
      prereqs: [24, 25],
      note: 'Requisito oficial: ICS142 + ICS162'
    },

    // ================= 8° SEMESTRE (30 SCT est.) =================
    {
      id: 47,
      code: 'ICS175',
      name: 'Analítica para los Negocios II',
      sem: 8,
      cat: 'dat',
      credits: 5,
      prereqs: [41],
      note: 'Requisito oficial: ICS40125'
    },
    {
      id: 48,
      code: 'ICS296',
      name: 'Gestión de Operaciones',
      sem: 8,
      cat: 'dat',
      credits: 5,
      prereqs: [36],
      note: 'Requisito oficial: ICS297 (equiv. ICS295)'
    },
    {
      id: 49,
      code: 'ICS223',
      name: 'Dirección Estratégica II',
      sem: 8,
      cat: 'adm',
      credits: 5,
      prereqs: [43],
      note: 'Requisito oficial: ICS22126 (equiv. ICS221)'
    },
    {
      id: 50,
      code: 'ICS233',
      name: 'Marketing II',
      sem: 8,
      cat: 'mkt',
      credits: 5,
      estimatedCredits: true,
      prereqs: [28, 31],
      note: '5 SCT y requisitos (ICS70825 + MAT034) intuidos (0 SCT en PDF)'
    },
    {
      id: 51,
      code: 'ICS166',
      name: 'Preparación y Presentación de Proyectos',
      sem: 8,
      cat: 'pro',
      credits: 5,
      estimatedCredits: true,
      prereqs: [45, 46],
      note: '5 SCT y requisitos (ICS164 + ICS41226) intuidos (0 SCT en PDF)'
    },
    {
      id: 52,
      code: 'ICS248',
      name: 'Finanzas II',
      sem: 8,
      cat: 'fin',
      credits: 5,
      prereqs: [35, 46],
      note: 'Requisito oficial: ICS41226 + ICS294'
    },

    // ================= 9° SEMESTRE (20 SCT est.) =================
    {
      id: 53,
      code: 'ICS700',
      name: 'Optativo de Profundización I',
      sem: 9,
      cat: 'ele',
      credits: 5,
      estimatedCredits: true,
      prereqs: [43, 46],
      note: '5 SCT y requisitos (ICS22126 + ICS41226) intuidos (0 SCT en PDF)'
    },
    {
      id: 54,
      code: 'ICS701',
      name: 'Optativo de Profundización II',
      sem: 9,
      cat: 'ele',
      credits: 5,
      estimatedCredits: true,
      prereqs: [49],
      note: '5 SCT y requisito (ICS223) intuidos (0 SCT en PDF)'
    },
    {
      id: 55,
      code: 'ICS801',
      name: 'Electivo I',
      sem: 9,
      cat: 'ele',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT · Equiv. Libre #1)'
    },
    {
      id: 56,
      code: 'ICS802',
      name: 'Electivo II',
      sem: 9,
      cat: 'ele',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT · Equiv. Libre #2)'
    },

    // ================= 10° SEMESTRE (22 SCT) =================
    {
      id: 57,
      code: 'ICS399',
      name: 'Seminario de Título',
      sem: 10,
      cat: 'pro',
      credits: 17,
      prereqs: [54],
      minCredits: 143,
      note: 'Requisito oficial: ICS701 + Req.1 (143 Créditos SCT Aprobados)'
    },
    {
      id: 58,
      code: 'ICS803',
      name: 'Electivo III',
      sem: 10,
      cat: 'ele',
      credits: 5,
      prereqs: [],
      note: 'Oficial SIGA (5 SCT · Equiv. Libre #3)'
    }
  ]
};
