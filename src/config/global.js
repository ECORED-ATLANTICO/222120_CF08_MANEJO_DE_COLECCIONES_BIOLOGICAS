export default {
  global: {
    Name: 'Estrategias para la comunicación de la ciencia asociada a las colecciones biológicas',
    Description:
      'Desarrolla criterios didácticos y estrategias para alistar recursos, orientar encuentros y recoger retroalimentación sobre la comunicación de la ciencia asociada a las colecciones biológicas. Incluye divulgación, mediación, comunicación digital, interpretación del patrimonio científico y normativa ambiental. Integra herramientas editables de planeación, evaluación y reporte.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Didáctica en la comunicación de la ciencia',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Fundamentos de didáctica',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Transposición didáctica',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Técnicas didácticas',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Recursos didácticos',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Construcción de experiencias educativas',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Planeación didáctica',
            hash: 't_1_6',
          },
          {
            numero: '1.7',
            titulo: 'El acto didáctico y sus componentes',
            hash: 't_1_7',
          },
          {
            numero: '1.8',
            titulo: 'Evaluación del proceso de enseñanza - aprendizaje',
            hash: 't_1_8',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Comunicación de la Ciencia',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'La ciencia detrás de las colecciones biológicas',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Importancia y aplicación',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Tipos de estrategias para la comunicación de la ciencia',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Divulgación científica',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Mediación científica',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo: 'Comunicación digital de la ciencia',
            hash: 't_2_6',
          },
          {
            numero: '2.7',
            titulo: 'Interpretación del patrimonio científico',
            hash: 't_2_7',
          },
          {
            numero: '2.8',
            titulo: 'Exhibición de colecciones biológicas',
            hash: 't_2_8',
          },
          {
            numero: '2.9',
            titulo: 'Colecciones biológicas para la educación',
            hash: 't_2_9',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Normatividad Ambiental',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Educación ambiental y participación',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Colecciones, procedencia y uso de materiales',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Intercambios internacionales y acceso a información',
            hash: 't_3_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Alistamiento',
      significado:
        'Preparación y verificación de recursos, espacios y condiciones para una actividad.',
    },
    {
      termino: 'Aprendizaje',
      significado:
        'Cambio en conocimientos o capacidades que se reconoce mediante evidencias pertinentes.',
    },
    {
      termino: 'Cartilla',
      significado:
        'Material organizado en una secuencia de explicaciones y actividades.',
    },
    {
      termino: 'Criterio de evaluación',
      significado:
        'Referencia que permite interpretar una evidencia y orientar una decisión.',
    },
    {
      termino: 'Didáctica',
      significado:
        'Estudio y orientación de las relaciones entre enseñanza, aprendizaje y contenidos.',
    },
    {
      termino: 'Divulgación científica',
      significado:
        'Explicación de conocimientos y procesos para públicos que no requieren compartir una especialidad.',
    },
    {
      termino: 'Estrategia de comunicación',
      significado:
        'Articulación de objetivos, públicos, contenidos, canales, actividades y evaluación.',
    },
    {
      termino: 'Evidencia',
      significado:
        'Información que permite sustentar una interpretación dentro de un alcance definido.',
    },
    {
      termino: 'Guion',
      significado:
        'Organización prevista de contenidos, acciones y apoyos para un recurso o encuentro.',
    },
    {
      termino: 'Indicador',
      significado:
        'Medida definida con una fuente y una regla de interpretación o cálculo.',
    },
    {
      termino: 'Interpretación del patrimonio',
      significado:
        'Construcción de relaciones de significado entre materiales, prácticas y preguntas del público.',
    },
    {
      termino: 'Mediación científica',
      significado:
        'Acompañamiento de un intercambio entre personas, preguntas, contenidos y recursos.',
    },
    {
      termino: 'Planeación didáctica',
      significado:
        'Organización de objetivos, actividades, recursos, tiempos y evidencias de aprendizaje.',
    },
    {
      termino: 'Recurso didáctico',
      significado: 'Material o medio que apoya una actividad de aprendizaje.',
    },
    {
      termino: 'Retroalimentación',
      significado:
        'Información que describe un resultado y orienta una acción de revisión o mejora.',
    },
    {
      termino: 'Sistematización',
      significado:
        'Organización documentada de respuestas y experiencias para analizarlas y comunicarlas.',
    },
    {
      termino: 'Transposición didáctica',
      significado:
        'Transformaciones que permiten llevar un conocimiento a una situación de enseñanza.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'Posibilidad de reconstruir fuentes, decisiones, versiones y usos de un material.',
    },
  ],
  referencias: [
    {
      referencia:
        'Chapman, A. D. (2020). <em>Current best practices for generalizing sensitive species occurrence data</em>. GBIF Secretariat. Recuperado de:',
      link: 'https://doi.org/10.15468/doc-5jp4-5g10',
    },
    {
      referencia:
        'Congreso de la República de Colombia (2012, 5 de julio). Ley 1549 de 2012. Por medio de la cual se fortalece la institucionalización de la política nacional de educación ambiental y su incorporación efectiva en el desarrollo territorial. Recuperado de:',
      link: 'https://www.minambiente.gov.co/wp-content/uploads/2021/10/Ley_1549_de_2012.pdf',
    },
    {
      referencia:
        'Naciones Unidas (1992). Convenio sobre la Diversidad Biológica. Artículo 13. Educación y conciencia pública. Recuperado de:',
      link: 'https://www.cbd.int/convention/articles?a=cbd-13&lg=0',
    },
    {
      referencia:
        'National Academies of Sciences, Engineering, and Medicine (2017). <em>Communicating science effectively: A research agenda</em>. The National Academies Press. Recuperado de:',
      link: 'https://doi.org/10.17226/23674',
    },
    {
      referencia:
        'National Research Council (2009). <em>Learning science in informal environments: People, places, and pursuits</em>. The National Academies Press. Recuperado de:',
      link: 'https://doi.org/10.17226/12190',
    },
    {
      referencia:
        'Presidencia de la República de Colombia (2015, 26 de mayo). Decreto 1076 de 2015. Decreto Único Reglamentario del Sector Ambiente y Desarrollo Sostenible. Recuperado de:',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=78153',
    },
    {
      referencia:
        'Secretaría CITES (s. f.). <em>The CITES registers</em>. Recuperado de:',
      link: 'https://cites.org/eng/resources/registers.php',
    },
    {
      referencia:
        'Servicio Nacional de Aprendizaje (2026, junio). Diseño curricular del programa de formación Manejo de colecciones biológicas (código 222120, versión 1). Matriz de la competencia 220201116, pp. 33–35.',
      link: '',
    },
    {
      referencia:
        'UNESCO (2021). Recomendación sobre la Ciencia Abierta. Recuperado de:',
      link: 'https://www.unesco.org/en/legal-affairs/recommendation-open-science',
    },
    {
      referencia:
        'World Wide Web Consortium (s. f.). <em>Planning audio and video media</em>. Web Accessibility Initiative. Recuperado de:',
      link: 'https://www.w3.org/WAI/media/av/planning/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Diana Zuleyi Cruz Gonzáles',
          cargo: 'Instructora G20',
          centro: 'Centro Biotecnológico del Caribe - Regional Cesar',
        },
        {
          nombre: 'Margarita Inés Viloria Villegas',
          cargo: 'Profesional G04',
          centro: 'Centro Biotecnológico del Caribe - Regional Cesar',
        },
        {
          nombre: 'Jhon Cesar Neita',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Daniel Jara Hurtado',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Jair Coll Gallardo',
          cargo: 'Evaluador Instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carmen Alicia Martínez Torres',
          cargo: 'Diseñadora web',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Donado Molinares',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
