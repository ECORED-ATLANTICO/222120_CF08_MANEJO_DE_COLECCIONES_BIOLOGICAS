<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5.overflow-hidden
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Comunicación de la Ciencia

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema2/img_1.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 Las estrategias de comunicación permiten poner en relación las colecciones biológicas, las preguntas del público y la evidencia científica. Este capítulo desarrolla alternativas para producir materiales, orientar encuentros y construir experiencias presenciales o digitales. La elección parte del propósito y del contexto, y se completa con criterios para revisar el contenido, probar su uso y recoger retroalimentación. Las estrategias pueden combinarse cuando mantienen una intención clara y responsabilidades definidas.

    Separador

    #t_2_1.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.1 La ciencia detrás de las colecciones biológicas
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_2.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Una colección biológica conserva especímenes y la información asociada que permite documentarlos, consultarlos y revisarlos. La ciencia relacionada con ella incluye decisiones sobre obtención, identificación, preservación, organización y estudio. Comunicar esta actividad exige mostrar cómo una pregunta se relaciona con materiales y datos concretos. La explicación debe permitir reconocer la fuente de la información y las condiciones bajo las cuales puede interpretarse.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Un ejemplar puede aportar características que se comparan con otros materiales; una etiqueta documenta su procedencia y una anotación registra una determinación o una revisión. En una colección de sonidos, el archivo y sus metadatos permiten estudiar una señal en su contexto. Ninguno de estos recursos explica por sí solo toda la biodiversidad de un territorio. El mediador muestra relaciones y límites, en lugar de presentar la acumulación de especímenes como evidencia suficiente de cualquier conclusión.

    .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema2/img_3.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Para construir una explicación se selecciona una pregunta, se identifica un registro autorizado y se precisa qué puede sostenerse con él. Si se muestran varios puntos en un mapa, se aclara qué representan y qué información falta. La ausencia de un registro no demuestra por sí sola que una especie esté ausente. Las localizaciones sensibles pueden requerir una versión pública generalizada, con esa modificación documentada y conservando la información completa bajo la custodia correspondiente (Chapman, 2020).

    .row.justify-content-center.align-items-center.mb-3
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 La comunicación científica necesita presentar su propósito y su relación con los interlocutores. La investigación sobre comunicación de la ciencia advierte que la comprensión depende de factores que incluyen contexto, conocimientos previos y formas de interacción (National Academies of Sciences, Engineering, and Medicine [NASEM], 2017). La selección de un formato se realiza después de precisar qué necesita comprender o discutir el público.

    Separador

    #t_2_2.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.2 Importancia y aplicación
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_4.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Las colecciones pueden respaldar consultas taxonómicas, estudios de distribución, comparaciones de características y actividades educativas, de acuerdo con la naturaleza y calidad de sus materiales y datos. La comunicación permite explicar esas posibilidades mediante preguntas concretas. En lugar de afirmar que todo ejemplar servirá para cualquier estudio, se describe qué información conserva y qué verificación necesita el uso propuesto.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 En una actividad educativa se puede comparar la información disponible en dos registros para decidir cuál responde mejor a una pregunta sobre procedencia. En una explicación sobre identificación se muestra cómo una determinación puede revisarse cuando aparece nueva evidencia. En una conversación sobre conservación se relacionan los registros con preguntas de investigación y se aclara que las decisiones de manejo requieren otras fuentes y análisis. La aplicación se presenta con su alcance y sin prometer resultados que el material no permite sustentar.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 6.
      | Preguntas que conectan colecciones y aplicaciones

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-2 Pregunta del público
            th.col-auto.col-lg-5 Evidencia que puede mostrarse
            th.col-auto.col-lg-5 Límite que debe explicarse
        tbody
          tr.bg-table-01
            td.text-start ¿Cómo saben qué organismo es?
            td.text-start Registro de identificación y material comparativo autorizado.
            td.text-start La identificación puede tener incertidumbre o revisiones.
          tr.bg-table-02
            td.text-start ¿De dónde proviene?
            td.text-start Etiqueta o metadatos con información de procedencia autorizada.
            td.text-start La precisión puede variar y la versión pública puede omitir datos sensibles.
          tr.bg-table-01
            td.text-start ¿Qué puede investigarse?
            td.text-start Ejemplo documentado de pregunta, material y método.
            td.text-start La utilidad depende del estado, los datos y las condiciones de consulta.
          tr.bg-table-02
            td.text-start ¿Para qué conservarlo?
            td.text-start Posibilidad de revisar observaciones y comparar materiales.
            td.text-start Los usos requieren gestión, conservación y autorizaciones pertinentes.

    .tarjeta.color-adicional-3.py-4.px-4.mb-3(data-aos="zoom-in-right")
      p.mb-0 Presentar aplicaciones comprensibles ayuda a reconocer el trabajo que sostiene una colección. La explicación gana precisión cuando permite diferenciar una posibilidad de uso, una investigación efectivamente realizada y una conclusión respaldada por sus resultados.
  
    .bg_img_4.mb-3

      Separador

      #t_2_3.titulo-segundo.color-acento-contenido
        .h2(data-aos="fade-right") 2.3 Tipos de estrategias para la comunicación de la ciencia
      .mb-0

      .row.justify-content-center.align-items-center.mb-5
        .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
          figure
            img(src="@/assets/curso/tema2/img_6.png", class="img-fluid")
        .col-12.col-lg-7
          p.mb-4(data-aos="fade-right") Una estrategia articula objetivo, público, contenido, canales, actividades, recursos y evaluación. La divulgación puede organizar una explicación para consulta; la mediación facilita un intercambio; la comunicación digital incorpora entornos y funciones de acceso; la interpretación del patrimonio construye relaciones de significado con materiales y lugares. Estas categorías orientan decisiones y pueden coexistir en una misma propuesta. El formato por sí solo no define el alcance de la participación.
          .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
            p.mb-0 La elección requiere responder qué hará el público con la información. Si necesita consultar un procedimiento breve, puede funcionar una cartilla. Si interesa contrastar preguntas de una comunidad, se necesita un encuentro con tiempo y mecanismos de devolución. Un portal puede apoyar ambos procesos siempre que se conozcan las condiciones de acceso. El equipo compara alternativas y selecciona una combinación sostenible con los recursos disponibles. Compare cuatro decisiones estratégicas antes de producir una pieza o convocar un encuentro.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8(data-aos="fade-up")
        TabsC.color-acento-contenido
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Divulgar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Divulgar
                p.mb-0 Organice y presente la información de manera clara, confiable y accesible para facilitar su consulta por diferentes públicos. Defina el propósito de la divulgación, la pregunta que se busca responder, las evidencias que respaldan el contenido y los medios adecuados para compartirlo.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_7.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Mediar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Mediar
                p.mb-0 Diseñe experiencias de interacción que permitan al público observar, explorar, formular preguntas y relacionar los contenidos con sus conocimientos y experiencias. Promueva el diálogo, la participación y el intercambio de ideas, reservando espacios para escuchar y resolver inquietudes.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_8.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Comunicar en digital")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Comunicar en digital
                p.mb-0 Adapte los contenidos a plataformas y medios digitales, garantizando una navegación sencilla, información actualizada y recursos de fácil consulta. Verifique su funcionamiento y accesibilidad, y disponga de alternativas de acceso para quienes tengan dificultades de conectividad o disponibilidad tecnológica.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_9.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Interpretar patrimonio")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Interpretar patrimonio
                p.mb-0 Explique el significado y valor del patrimonio mediante contenidos y experiencias que permitan relacionarlo con la historia, la cultura y el contexto de los públicos. Promueva la reflexión y el reconocimiento de su importancia, respetando siempre su procedencia, autenticidad y condiciones de conservación.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_10.png", class="img-fluid")

    .tarjeta.color-primario-vc.py-4.px-4.mb-3(data-aos="zoom-in-right")
      p.mb-0 La estrategia se concreta en un plan de producción y aplicación. Debe quedar claro quién revisa la precisión científica, quién autoriza los materiales, quién orienta la actividad y quién organiza la retroalimentación. Esta coordinación permite identificar el efecto de cada decisión y sostener mejoras entre encuentros.

    Separador

    #t_2_4.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.4 Divulgación científica
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_11.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") La divulgación científica presenta conocimientos y procesos para públicos que no necesitan compartir una especialidad. Selecciona una pregunta, explica conceptos y muestra evidencias con un lenguaje comprensible. Un contenido puede ser breve sin perder precisión si conserva las condiciones que afectan su interpretación. La revisión técnica y la prueba con lectores ayudan a identificar términos ambiguos, saltos en la explicación y conclusiones que exceden la fuente.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 El proceso de producción comienza con una ficha de contenido: destinatario, propósito, idea central, fuentes, material autorizado y forma de consulta. Luego se prepara una versión, se revisa con el equipo y se prueba mediante una tarea. Pedir que una persona explique con sus palabras la relación presentada ofrece más información que preguntarle únicamente si le parece clara. Los cambios se registran para controlar la versión que finalmente se publica.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 Una pieza sobre colecciones puede utilizar la pregunta «¿Qué nos permite saber una etiqueta?». La respuesta relaciona un ejemplar con datos de procedencia y muestra una limitación. El cierre invita a consultar una ficha o a formular otra pregunta por un canal disponible. La divulgación se completa cuando existe una ruta viable para ampliar la información y corregir posibles errores detectados después de su circulación.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 &nbsp Artículos &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") Un artículo de divulgación organiza una explicación que puede leerse de forma autónoma. Su título anuncia una pregunta o una relación concreta; el inicio presenta por qué importa y el desarrollo conecta ejemplos, datos y conceptos. El cierre recupera la idea principal y señala una posibilidad de consulta. Antes de escribir, el equipo define la extensión según el medio, la experiencia de los lectores y el alcance del tema.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Para un artículo sobre información de procedencia se puede iniciar con una consulta de un visitante, explicar los campos de una etiqueta y mostrar cómo se vinculan con un espécimen. La fuente de cada imagen, cifra o afirmación debe ser identificable. Las comparaciones necesitan unidades y contexto; los nombres científicos se revisan con la fuente técnica y se acompañan de una explicación cuando resulten necesarios para el público. Una fotografía atractiva no sustituye la relación argumentada entre evidencia y conclusión.
      .col-8.col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_12.png", class="img-fluid")

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 La revisión se realiza en dos lecturas. Una comprueba exactitud, atribución y alcance; la otra observa continuidad, comprensión y acceso. Se solicita a un lector que encuentre la respuesta a la pregunta inicial y señale qué evidencia la sostiene. Si no puede hacerlo, se revisa la organización antes de añadir más información. La versión final conserva fecha, autoría o responsabilidad institucional confirmada y referencias de consulta.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 Folletos y cartillas

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema2/img_13.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El folleto ofrece información breve para orientar una consulta o una acción; la cartilla desarrolla una secuencia con explicaciones y actividades. Ambos necesitan una lectura ordenada y una cantidad de contenido compatible con el espacio disponible. El diseño se realiza a partir del mensaje y de las tareas del lector. Se emplean títulos claros, imágenes pertinentes, pies explicativos y una jerarquía que facilite localizar lo necesario.

    .tarjeta--bg-img.color-secundario-v.rounded-3.p-0.mb-5.overflow-hidden(data-aos="fade-right")
      .row.justify-content-center.align-items-center.mb-0.h-100
        .col-12.col-xl-7.p-5
          p.mb-0 Un folleto para visitantes puede responder qué conserva la colección, qué información se consulta y cuáles son las condiciones de acceso. Una cartilla sobre documentación puede proponer observar una etiqueta, relacionar campos con preguntas y justificar una interpretación. Cada actividad debe incluir instrucciones, materiales y una forma de contrastar la respuesta. Si requiere mediación, se indica cómo utilizarla y qué partes pueden realizarse de manera autónoma.
        .col-12.col-xl-5.mb-lg-0.mb-3.p-0.align-self-stretch.d-none.d-xl-block
          figure.p-0.m-0.h-100
            img(src="@/assets/curso/tema2/img_14.png" class="img-fluid w-100 h-100 object-fit-cover").p-0

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 La prueba se hace sobre el tamaño real de impresión o sobre el archivo que recibirá el público. Se revisan lectura, contraste, orden de páginas y funcionamiento de los enlaces. Un código QR debe acompañarse de una alternativa textual de acceso y no ser la única vía para información esencial. El equipo registra la versión y evita que circulen copias con horarios, responsables o datos de consulta desactualizados. Revise la relación entre cada parte de una cartilla y la acción de quien la consulta.

    br
    br
    br

    .bg_img_2.mb-3

      .row.justify-content-center.align-items-center.mb-5
        .col-6.col-lg-3.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
          figure
            img(src="@/assets/curso/tema1/img_15.png", class="img-fluid")
        .col-12.col-lg-9.mb-0(data-aos="fade-right")
          SlyderA(tipo="a").tarjeta.tarjeta--blanca.p-5.mb-4
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Entrada
                p.mb-3 Explique para quién está diseñado el material, cuál es el tema central que se abordará y qué necesidad o pregunta de aprendizaje busca resolver. Contextualice la importancia del contenido dentro del proceso formativo, relacionándolo con los conocimientos, habilidades o situaciones que el aprendiz encontrará en su entorno. Presente el propósito del material y oriente sobre cómo utilizarlo, qué encontrará en su desarrollo y qué aprendizajes podrá alcanzar. La información debe ser clara, motivadora y comprensible, sin exigir conocimientos previos que todavía no hayan sido proporcionados.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Desarrollo
                p.mb-3 Presente los contenidos de manera organizada, progresiva y coherente, facilitando la comprensión de los conceptos y su relación con situaciones prácticas. Combine explicaciones claras con ejemplos, actividades breves y ejercicios de aplicación que permitan al aprendiz interactuar con la información y construir nuevos conocimientos. Incorpore imágenes, esquemas, diagramas, tablas o infografías que complementen las explicaciones, asegurando su legibilidad, identificación y pertinencia mediante títulos y pies descriptivos. Cada recurso debe cumplir una función pedagógica y aportar valor a la comprensión del tema.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Verificación
                p.mb-3 Incluya actividades y preguntas que permitan comprobar la comprensión de los contenidos y la capacidad del aprendiz para aplicar los conocimientos en diferentes situaciones. Proponga ejercicios de interpretación, análisis, relación de conceptos y resolución de problemas, evitando limitar la evaluación a la repetición de definiciones. Proporcione criterios de valoración, respuestas orientadoras o mecanismos de retroalimentación que permitan identificar aciertos, reconocer dificultades y fortalecer los aprendizajes alcanzados.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Continuidad
                p.mb-3 Oriente al aprendiz sobre cómo profundizar, consultar y dar continuidad a los conocimientos desarrollados en el material. Incluya fuentes bibliográficas, documentos de referencia, normativas y recursos complementarios que permitan ampliar la información y consultar contenidos relacionados. Identifique la fecha de elaboración o actualización y el número de versión del material, garantizando la trazabilidad de la información. Señale los canales institucionales de consulta previamente confirmados y facilite alternativas de acceso, como versiones descargables, imprimibles o formatos accesibles, para garantizar la disponibilidad del recurso cuando se requiera.

    br

    .bg_img_5.mb-3

      .subtitulo-destacado.mb-5(data-aos="fade-up")
        .subtitulo-destacado__fondo
          h4.subtitulo-destacado__texto Videos educativos

      .row.justify-content-center.align-items-center.mb-5
        .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
          figure
            img(src="@/assets/curso/tema2/img_16.png", class="img-fluid")
        .col-12.col-lg-7
          p.mb-4(data-aos="fade-right") Un video educativo organiza imagen, narración y sonido para desarrollar una intención de aprendizaje. El guion define qué se muestra, qué se dice y qué debe comprender el público en cada segmento. Se seleccionan planos y apoyos que aporten información, en lugar de acumular imágenes decorativas. La duración se decide mediante el alcance del objetivo y una prueba con usuarios, sin asumir que existe un tiempo universal adecuado para todos los públicos.
          .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
            p.mb-0 La producción puede comenzar con una pregunta sobre la relación entre un ejemplar y su documentación. Un plano muestra una reproducción de la etiqueta, la narración explica los campos necesarios y una indicación visual orienta la observación. Si un sonido biológico forma parte de la explicación, se identifica el archivo, su fuente y el contexto autorizado. Los cambios de imagen deben permitir leer y observar; la música no debe impedir comprender la voz o la señal de interés.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_4.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 El control final incluye subtítulos revisados para los contenidos sonoros pertinentes y una transcripción que permita consultar la información. Cuando hay información visual esencial que la narración no comunica, se prepara una descripción adecuada. Las orientaciones de W3C distinguen necesidades de accesibilidad según el tipo de medio y recomiendan preverlas desde la planeación (W3C, s. f.). El equipo prueba el video completo en el dispositivo y con el tamaño de pantalla previstos.

    .tarjeta.color-primario-vc.py-4.px-4.mb-3(data-aos="zoom-in-right")
      p.mb-0 La publicación requiere créditos, fuentes y permisos de uso confirmados. Se conserva el guion y una versión identificada del archivo para corregir errores y actualizar contenidos. La evaluación puede solicitar una aplicación de lo explicado; el número de reproducciones informa circulación, pero no demuestra por sí solo comprensión.

    Separador

    #t_2_5.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.5 Mediación científica
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_17.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") La mediación científica facilita relaciones entre personas, preguntas, contenidos y recursos. Quien media escucha, orienta la observación y ayuda a contrastar interpretaciones sin sustituir toda la construcción de respuestas. La preparación incluye un guion flexible, acuerdos de participación y alternativas para distintos modos de acceso. El propósito y los límites de la sesión se comunican desde el inicio.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 El mediador puede preguntar qué observa el grupo, qué información respalda una respuesta y qué se necesitaría para comprobarla. Atiende desacuerdos sobre el contenido mediante evidencia y reconoce otras inquietudes, como las condiciones de obtención de un ejemplar. Si el asunto requiere una respuesta institucional o especializada, registra la consulta y acuerda su remisión. La mediación no exige tener una respuesta inmediata a todas las preguntas, sino conducir un intercambio responsable.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 La ruta se revisa durante el encuentro. Una barrera de lectura puede resolverse con ampliación o explicación oral; una duda recurrente puede justificar volver al ejemplo. Los ajustes se documentan junto con sus motivos. La evaluación recupera tanto las interpretaciones del público como las condiciones en las que pudo participar, para orientar cambios en recursos y acompañamiento.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 Visitas guiadas

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_18.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Una visita guiada organiza un recorrido con propósito, estaciones y tiempos. El equipo define qué se puede observar en cada punto y cómo se relaciona con la pregunta central. La capacidad del espacio, los apoyos de acceso y las condiciones de conservación determinan la distribución del grupo. Antes de iniciar, se confirman ruta, materiales, responsables y alternativas si una zona no está disponible.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La acogida explica duración, normas de cuidado y formas de hacer preguntas. Cada estación puede partir de una observación breve, incorporar una explicación y cerrar con una tarea. Por ejemplo, ante una reproducción de un ejemplar y su etiqueta, se solicita reconocer el dato que permitiría vincularlos. El mediador verifica que todas las personas tengan una oportunidad real de observar y ofrece otra forma de acceder al contenido cuando sea necesario.

    .tarjeta.color-secundario-v.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 El recorrido no debe depender de memorizar numerosos nombres. La selección de pocas relaciones permite conversar y volver a la evidencia. El cierre recupera la pregunta inicial y propone una respuesta basada en lo observado. Después se revisan las estaciones que generaron dificultades, las consultas pendientes y el estado de los materiales. Esa información permite ajustar la ruta sin atribuir los problemas únicamente al grupo visitante.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 7.
      | Ejemplo de ruta de visita guiada

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-3 Estación
            th.col-auto.col-lg-4 Pregunta y participación
            th.col-auto.col-lg-5 Control del equipo
        tbody
          tr.bg-table-01
            td.text-start Acogida
            td.text-start ¿Qué espera encontrar en una colección?
            td.text-start Confirmar apoyos, duración y reglas del espacio.
          tr.bg-table-02
            td.text-start Espécimen y registro
            td.text-start ¿Qué información relaciona estos materiales?
            td.text-start Utilizar versiones autorizadas y legibles.
          tr.bg-table-01
            td.text-start Preguntas de investigación
            td.text-start ¿Qué podría estudiarse y qué dato faltaría?
            td.text-start Distinguir posibilidades, límites y conclusiones.
          tr.bg-table-02
            td.text-start Cierre
            td.text-start ¿Qué cambiaría en su explicación inicial?
            td.text-start Recoger respuestas y acordar seguimiento.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 Talleres participativos

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-4.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_19.png", class="img-fluid")
      .col-12.col-lg-8
        p.mb-4(data-aos="fade-right") Un taller participativo propone una tarea que necesita aportes de los asistentes y una puesta en común. El producto puede ser una explicación, una secuencia de consulta o una propuesta de material. La participación se organiza mediante instrucciones, roles y recursos suficientes. Se precisa qué aspectos pueden decidir los participantes y cuáles están condicionados por la gestión de la colección o por el objetivo formativo.
        p.mb-4(data-aos="fade-right") En un taller sobre etiquetas, pequeños equipos reciben fichas simuladas y seleccionan la información necesaria para responder una pregunta. Luego preparan una explicación breve y la contrastan con otro equipo. Quien media acompaña el razonamiento, pregunta por las fuentes y evita que la velocidad o la habilidad para dibujar determinen el reconocimiento del trabajo. Se ofrecen opciones para escribir, señalar o explicar oralmente.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La socialización permite revisar acuerdos y diferencias. Una propuesta del público puede orientar el diseño de una cartilla, pero requiere validación antes de publicarse como información institucional. El cierre registra qué aportes se incorporarán, cuáles necesitan revisión y cómo se devolverá el resultado. La sistematización conserva la relación entre propuesta, decisión y responsable, de manera que la participación tenga continuidad verificable.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 Conversatorios

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") Un conversatorio reúne perspectivas alrededor de preguntas delimitadas. Requiere un propósito, interlocutores pertinentes, moderación y condiciones para intervenir. Se acuerda el uso de la información y se aclara si se tomarán notas, grabaciones o citas. Los asistentes deben saber qué decisiones pueden surgir y qué asuntos solo podrán remitirse a otras instancias.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La guía puede abrir con experiencias de consulta de colecciones y continuar con preguntas sobre utilidad, acceso y responsabilidades. El moderador evita concentrar la conversación en quienes hablan con mayor facilidad, solicita ejemplos y diferencia una experiencia personal de una afirmación general. Ante desacuerdos, precisa qué parte es verificable con fuentes y qué parte expresa expectativas o valoraciones que deben quedar registradas con su contexto.
      .col-8.col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_20.png", class="img-fluid")

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 El cierre devuelve al grupo una síntesis que permita aclaraciones. El informe distingue aportes, preguntas pendientes y compromisos confirmados; no presenta el consenso como obligatorio ni atribuye una opinión a toda la comunidad. El seguimiento informa qué consultas se resolvieron y qué propuestas necesitan otra gestión. Esta devolución hace parte de la experiencia y debe preverse al organizar tiempo y responsabilidades.

    Separador

    #t_2_6.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.6 Comunicación digital de la ciencia
    .mb-0

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema2/img_21.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La comunicación digital utiliza entornos en los que se puede acceder, navegar, consultar y, cuando se habilita, responder. La estrategia debe definir la función de cada canal y la relación entre ellos. Un portal puede conservar información estable, mientras una aplicación facilita una tarea específica. La elección se fundamenta en las condiciones del público y en la capacidad institucional para mantener contenidos y atender solicitudes.

    p.mb-5(data-aos="fade-right") La publicación exige contenido revisado, atribución, accesibilidad y una política de actualización. Se informa quién responde las consultas y en qué condiciones, sin prometer atención que el equipo no puede sostener. Los materiales descargables deben conservar identificación y fecha de versión, porque pueden circular fuera de su página original. Cuando la conexión es limitada, se dispone una alternativa que permita realizar la actividad principal.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La evaluación combina datos de uso con tareas concretas: localizar una ficha, interpretar un campo o encontrar un canal de consulta. Los indicadores digitales requieren definiciones y periodos comparables; una visita a la página no equivale a una lectura completa. Se evitan conclusiones sobre aprendizaje a partir de métricas aisladas y se utiliza la retroalimentación para corregir navegación y contenido.
      .col-8.col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_22.png", class="img-fluid")

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 Portales web

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-4.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_23.png", class="img-fluid")
      .col-12.col-lg-8
        p.mb-4(data-aos="fade-right") Un portal web organiza información para que distintos usuarios puedan encontrarla y utilizarla. Su estructura necesita nombres de secciones comprensibles, rutas de navegación consistentes y funciones de búsqueda o consulta acordes con el contenido. Una persona debería identificar qué ofrece la colección, qué puede consultar y cómo solicitar apoyo sin conocer previamente la organización interna de la institución.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Cada ficha pública debe mostrar la información autorizada y explicar campos o restricciones que afecten su interpretación. Las imágenes necesitan una alternativa textual pertinente; los enlaces deben anunciar su destino y los documentos descargables identificarse por su propósito. El contenido se prueba con tareas de búsqueda reales del público, incluyendo navegación por teclado y condiciones de pantalla o conexión previstas. El equipo registra errores para su corrección y posterior verificación.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 El mantenimiento requiere asignar responsables y fechas de revisión. Un formulario de contacto debe pedir solo la información necesaria y explicar su uso. Si una página cambia, se revisan enlaces, códigos QR y materiales que la citan. La evaluación puede registrar si las personas logran encontrar una respuesta y qué obstáculos aparecen, además de los datos de circulación del portal.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-5 Aplicaciones móviles

    .bloque-texto-g.color-primario-v.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema2/img_24.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Una aplicación móvil concentra funciones para una necesidad concreta, como consultar una guía, recorrer estaciones o escuchar un contenido asociado a una exhibición. Su pertinencia depende del dispositivo, la conectividad, las condiciones de uso y el apoyo disponible. Antes de proponerla, se compara con opciones más simples que podrían cumplir el mismo objetivo, como una página adaptable o una guía impresa.

    p.mb-5(data-aos="fade-right") La especificación debe indicar qué tarea se realizará, qué contenido requiere conexión y qué funciones pueden utilizarse sin ella. Se revisan tamaño de descarga, legibilidad, controles de audio y uso con tecnologías de apoyo. La prueba se realiza en los dispositivos previstos y con personas que representen diferentes condiciones de acceso. Si la aplicación depende de ubicación o cámara, se evalúa si ese acceso es necesario y se ofrece una alternativa para la tarea educativa.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 El recurso necesita una responsabilidad de mantenimiento y una vía para reportar fallas. Las actualizaciones deben comprobar que no se pierda el acceso a materiales esenciales. Una actividad nunca debe exigir que el visitante entregue datos innecesarios o instale una aplicación sin una alternativa razonable de participación. Los resultados se revisan por la función cumplida y por las barreras observadas, sin confundir instalaciones con aprendizaje. Revise una experiencia digital desde la tarea del usuario.
      .col-8.col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_25.png", class="img-fluid")

    .row.justify-content-center.align-items-center.mb-3
      .col-12.col-lg-8(data-aos="fade-up")
        TabsC.color-acento-contenido
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Encontrar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Encontrar
                p.mb-0 Verifique si el participante puede localizar fácilmente la información que necesita dentro del material. Revise que los títulos, nombres de las secciones, enlaces, menús y rutas de navegación sean claros y faciliten el acceso. Compruebe que pueda regresar a los contenidos anteriores y encontrar rápidamente los recursos sin generar confusión o pérdida de información.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_26.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Comprender")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Comprender
                p.mb-0 Determine si el participante puede interpretar correctamente la información y establecer relaciones entre los conceptos presentados. Revise la claridad de las explicaciones, los ejemplos, las imágenes, los gráficos y sus respectivos pies descriptivos. Verifique que las fuentes estén identificadas y que los contenidos audiovisuales cuenten con alternativas que faciliten su comprensión.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_27.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Participar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Participar
                p.mb-0 Compruebe si el participante puede interactuar con el material, expresar inquietudes y desarrollar las actividades propuestas sin dificultades. Evalúe la claridad de las instrucciones, el funcionamiento de los controles, formularios y enlaces, así como la disponibilidad de apoyos que faciliten el acceso y la participación de todos los usuarios.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_28.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Continuar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Continuar
                p.mb-0 Facilite la consulta y actualización de los contenidos mediante información sobre fuentes adicionales, documentos relacionados y recursos complementarios. Identifique al responsable del material, indique la fecha y número de versión y proporcione un canal de consulta disponible. Revise periódicamente los enlaces y recursos para garantizar que permanezcan vigentes y accesibles.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_29.png", class="img-fluid")

    Separador

    #t_2_7.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.7 Interpretación del patrimonio científico
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-4.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_30.png", class="img-fluid")
      .col-12.col-lg-8
        p.mb-4(data-aos="fade-right") La interpretación del patrimonio científico propone relaciones de significado entre los materiales, las prácticas que los han producido y las preguntas de las personas. En una colección, el patrimonio comprende tanto especímenes como documentación y trabajo de conocimiento. La experiencia interpretativa permite reconocer por qué se conserva, cómo se estudia y qué responsabilidades supone su uso, mediante una pregunta central y evidencias seleccionadas.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Una propuesta puede partir de «¿Cómo puede volver a estudiarse una observación del pasado?». El recorrido muestra la relación entre un espécimen, su información y una consulta posterior. Se explican aportes de personas y equipos cuando están documentados y se reconocen vacíos en la historia disponible. El relato debe diferenciar hechos, interpretaciones y recursos narrativos. No se inventan episodios para hacer más atractivo el material.

    .row.justify-content-center.align-items-center.mb-3
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 La interpretación también requiere reconocer perspectivas diversas sobre el territorio y la biodiversidad. Los aportes comunitarios se presentan con acuerdos de uso y atribución; no se incorporan como información disponible para cualquier fin por el hecho de haber sido compartidos en una conversación. La revisión del guion comprueba precisión, pertinencia para el público y condiciones de cuidado, antes de producir exhibiciones o materiales educativos.

    Separador

    #t_2_8.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.8 Exhibición de colecciones biológicas
    .mb-0

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema2/img_31.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Una exhibición organiza materiales y mensajes para hacer visible una relación. El guion científico determina qué se quiere explicar y con qué evidencia; el guion de la experiencia define la secuencia y las acciones del visitante. La selección de originales, réplicas o reproducciones se acuerda con el responsable de la colección. El tamaño, el montaje, la iluminación y el acceso se resuelven según los requerimientos de conservación de cada material y las condiciones del lugar.
 
    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") El diseño comienza con una idea central por unidad de contenido. Una vitrina puede mostrar cómo se relaciona un ejemplar con su etiqueta, y un apoyo ampliado permite leer los campos sin acercarse al original. Los textos explican lo necesario para interpretar la evidencia; los códigos, créditos y procedencias se mantienen cuando corresponda. Los elementos que pueden manipularse se identifican claramente y se diferencian de aquellos que requieren protección.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Antes de abrir, se verifica estabilidad, circulación, visibilidad, legibilidad y acceso a alternativas. El montaje no debe obstaculizar rutas del espacio ni exponer materiales a condiciones no autorizadas. Durante la exhibición se revisa el estado de los recursos y se registran incidentes. La observación de las tareas del público permite identificar si la secuencia ayuda a interpretar el mensaje o si requiere ajustes en textos, ubicación o mediación.
      .col-8.col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_32.png", class="img-fluid")

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 8.
      | Verificación de una exhibición educativa

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-2 Dimensión
            th.col-auto.col-lg-4 Pregunta de control
            th.col-auto.col-lg-6 Evidencia de verificación
        tbody
          tr.bg-table-01
            td.text-start Contenido
            td.text-start ¿Cada afirmación está respaldada por una fuente y un material pertinente?
            td.text-start Guion revisado y fuentes identificadas.
          tr.bg-table-02
            td.text-start Conservación
            td.text-start ¿El montaje respeta las condiciones autorizadas?
            td.text-start Revisión del responsable y registro del estado del material.
          tr.bg-table-01
            td.text-start Acceso
            td.text-start ¿La información esencial puede consultarse de diferentes maneras?
            td.text-start Prueba de lectura, circulación y apoyos.
          tr.bg-table-02
            td.text-start Participación
            td.text-start ¿El visitante puede realizar la acción propuesta?
            td.text-start Observaciones de la tarea y respuestas del público.
          tr.bg-table-01
            td.text-start Mantenimiento
            td.text-start ¿Está definido quién atiende daños o cambios?
            td.text-start Responsable, registro de novedades y ruta de aviso.

    Separador

    #t_2_9.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.9 Colecciones biológicas para la educación
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-4.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_33.png", class="img-fluid")
      .col-12.col-lg-8
        p.mb-4(data-aos="fade-right") Las colecciones utilizadas en educación reúnen materiales y documentación adecuados para objetivos formativos. Su uso requiere distinguir qué elementos están destinados a consulta, cuáles admiten manipulación y cuáles solo pueden observarse mediante apoyos. Una finalidad educativa no elimina las obligaciones sobre procedencia, registro, conservación o movilización que correspondan. El responsable determina las condiciones y el aprendiz las incorpora a la actividad.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 El conjunto educativo puede incluir originales autorizados, réplicas, reproducciones, fotografías, registros sonoros y fichas. Cada recurso necesita identificación y una relación clara con la tarea. Un material deteriorado o sin información suficiente no se vuelve apropiado para enseñanza por carecer de otro uso inmediato. Se revisan riesgos de deterioro o exposición y se eligen alternativas compatibles con el objetivo, sin promover la recolección adicional innecesaria.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right") 
        p.mb-0 Una actividad puede comparar materiales para reconocer la importancia de documentarlos. Otra puede construir preguntas de investigación a partir de un conjunto de fichas simuladas. El cierre debe permitir explicar qué información hizo posible la interpretación y qué no pudo saberse. El equipo registra préstamo, entrega, devolución y estado de los recursos según su procedimiento, y revisa la pertinencia del conjunto para los públicos que lo utilizan.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-10.mb-0(data-aos="zoom-in-right")
        .tarjeta.tarjeta--fondo-img-01.py-3.px-5.mb-0(data-aos="zoom-in-right")
          .row.justify-content-start.align-items-center.mb-0
            .col-12.col-xl-8.mt-5.mb-1.pe-0.pe-xl-5.me-0.me-xl-2
              p.mb-4 Consulte el pódcast #[strong «Una respuesta que cambia la siguiente visita»]. Reconozca cómo las respuestas del público permiten identificar aprendizajes y dificultades para orientar la mejora de las experiencias educativas. Al finalizar, proponga un ajuste para una actividad de su colección e indique cómo comprobaría su utilidad.
              TarjetaAudio.color-acento-contenido.p-3.mb-0(
                texto="<span style='font-style: normal !important;'>Una respuesta que cambia la siguiente visita"
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                tiempo
              )

    .tarjeta.color-primario-v.py-4.px-4.mb-0(data-aos="zoom-in-right")
      p.mb-0 La selección de estrategias se consolida cuando cada formato cumple una función dentro del propósito educativo. El aprendiz contribuye al preparar contenidos verificables, orientar intercambios y reunir evidencias de uso. La revisión conjunta de materiales, participación y resultados permite sostener una comunicación pertinente y ajustar decisiones antes de nuevas aplicaciones.
</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
