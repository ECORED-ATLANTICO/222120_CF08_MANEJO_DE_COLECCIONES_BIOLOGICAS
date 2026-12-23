<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar la comprensión y el uso adecuado de las herramientas básicas en la ventana <em>Board</em> del <em>software</em> EAGLE.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            'Un equipo prepara una actividad para que los visitantes expliquen la relación entre un espécimen y su información de procedencia. ¿Cuál objetivo permite orientar mejor la actividad?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Explicar, mediante una ficha, cómo se relaciona la información de procedencia con un espécimen.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Presentar todos los datos disponibles en el catálogo de la colección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Aumentar la cantidad de materiales utilizados durante la visita.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Finalizar el recorrido dentro del tiempo establecido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Un objetivo observable orienta la tarea y la evidencia de aprendizaje. Presentar información, utilizar materiales o cumplir tiempos son decisiones de organización que deben contribuir a ese propósito.',
          mensaje_incorrecto:
            'Revise el apartado 1.1. Un objetivo observable orienta la tarea y la evidencia de aprendizaje. Presentar información, utilizar materiales o cumplir tiempos son decisiones de organización que deben contribuir a ese propósito.',
        },
        {
          id: 2,
          texto:
            'Al adaptar una explicación científica para una cartilla, el equipo selecciona pocos campos de una etiqueta. ¿Qué decisión corresponde a una transposición didáctica adecuada?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sustituir los términos técnicos por expresiones llamativas, aunque cambie su significado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Reorganizar el contenido y explicar los términos necesarios, conservando las relaciones científicas esenciales.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Eliminar toda referencia a las fuentes para facilitar la lectura.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Presentar una interpretación preliminar como conclusión definitiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La transposición didáctica transforma la presentación del conocimiento para una situación de aprendizaje, manteniendo su sentido y las condiciones que afectan su interpretación.',
          mensaje_incorrecto:
            'Revise el apartado 1.1.1. La transposición didáctica transforma la presentación del conocimiento para una situación de aprendizaje, manteniendo su sentido y las condiciones que afectan su interpretación.',
        },
        {
          id: 3,
          texto:
            'Los participantes deben justificar qué materiales conviene utilizar en una exhibición itinerante. ¿Qué técnica resulta pertinente?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Lectura individual de una lista de nombres científicos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Exposición del inventario completo de la colección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Análisis de un caso con información y criterios para comparar alternativas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Memorización de las fechas de ingreso de los especímenes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El análisis de casos permite comparar información y justificar decisiones. El caso debe proporcionar datos suficientes y criterios relacionados con el problema.',
          mensaje_incorrecto:
            'Revise el apartado 1.2. El análisis de casos permite comparar información y justificar decisiones. El caso debe proporcionar datos suficientes y criterios relacionados con el problema.',
        },
        {
          id: 4,
          texto:
            'Antes del encuentro, el aprendiz encuentra una fotografía adecuada para la actividad. ¿Qué debe comprobar para incorporarla al material?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que su tamaño permita ocupar toda la página.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Que ya haya sido compartida en varias redes sociales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Que su apariencia coincida con los colores de la presentación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que corresponda al contenido y que su fuente y condiciones de uso estén verificadas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La pertinencia de una imagen requiere comprobar su relación con la explicación, su procedencia y las condiciones que permiten utilizarla.',
          mensaje_incorrecto:
            'Revise el apartado 1.3. La pertinencia de una imagen requiere comprobar su relación con la explicación, su procedencia y las condiciones que permiten utilizarla.',
        },
        {
          id: 5,
          texto:
            'La invitación a un taller está lista, pero el espacio y la fecha siguen pendientes de confirmación. ¿Qué corresponde hacer?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Confirmar esas condiciones antes de difundir la invitación.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Publicarla y ajustar posteriormente los datos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Eliminar la información del lugar y mantener la convocatoria.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Solicitar a los asistentes que propongan una fecha al llegar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La difusión depende de condiciones previamente confirmadas. Esto evita comunicar información que el equipo todavía no puede garantizar.',
          mensaje_incorrecto:
            'Revise el apartado 1.4.1. La difusión depende de condiciones previamente confirmadas. Esto evita comunicar información que el equipo todavía no puede garantizar.',
        },
        {
          id: 6,
          texto:
            'Una visitante señala que no puede leer la ficha desde su ubicación. ¿Qué actuación favorece su participación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Continuar la explicación y entregar el material al finalizar.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Consultar qué apoyo necesita y facilitar una alternativa legible o una explicación equivalente.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Solicitar a otra persona que responda en su lugar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Retirar la tarea de lectura para todo el grupo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El apoyo debe responder a la barrera identificada y permitir que la persona participe en la tarea. Su utilidad se comprueba durante la actividad.',
          mensaje_incorrecto:
            'Revise el apartado 1.3 y 1.5. El apoyo debe responder a la barrera identificada y permitir que la persona participe en la tarea. Su utilidad se comprueba durante la actividad.',
        },
        {
          id: 7,
          texto:
            'Durante la mediación, un participante formula una explicación que no coincide con la evidencia presentada. ¿Qué intervención resulta pertinente?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Cambiar inmediatamente de tema para evitar una discusión.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Pedir al grupo que vote para escoger la respuesta correcta.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Solicitar que explique su razonamiento y contrastarlo con el material disponible.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Repetir la respuesta esperada hasta que la memorice.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La mediación ayuda a revisar interpretaciones mediante preguntas y evidencias. Conocer el razonamiento permite identificar qué necesita aclaración.',
          mensaje_incorrecto:
            'Revise el apartado 1.5 y 2.2.2. La mediación ayuda a revisar interpretaciones mediante preguntas y evidencias. Conocer el razonamiento permite identificar qué necesita aclaración.',
        },
        {
          id: 8,
          texto:
            'Una conversación se extiende y compromete el cierre de la sesión. ¿Cómo debe proceder el mediador?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Omitir la retroalimentación para responder todas las preguntas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cerrar sin reconocer las inquietudes pendientes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Continuar hasta completar todos los contenidos preparados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Priorizar lo relacionado con el objetivo y acordar seguimiento para las consultas pendientes.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La distribución del tiempo debe proteger el propósito y el cierre. Las preguntas que no pueden atenderse se registran y se gestionan por una vía acordada.',
          mensaje_incorrecto:
            'Revise el apartado 1.5. La distribución del tiempo debe proteger el propósito y el cierre. Las preguntas que no pueden atenderse se registran y se gestionan por una vía acordada.',
        },
        {
          id: 9,
          texto:
            'El equipo quiere saber si los participantes comprendieron la diferencia entre fecha de recolección y fecha de ingreso. ¿Qué evidencia resulta pertinente?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una explicación de ambas fechas utilizando una ficha diferente de la trabajada.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La cantidad de asistentes que permanecieron hasta el final.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Una opinión sobre la comodidad del espacio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El número de fotografías tomadas durante la visita.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Una tarea vinculada con el objetivo permite observar comprensión. La asistencia y las opiniones sobre el espacio aportan información diferente.',
          mensaje_incorrecto:
            'Revise el apartado 1.6. Una tarea vinculada con el objetivo permite observar comprensión. La asistencia y las opiniones sobre el espacio aportan información diferente.',
        },
        {
          id: 10,
          texto:
            'Varias personas califican una visita como agradable. ¿Qué puede concluir el equipo a partir de esas respuestas?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que se alcanzaron todos los objetivos de aprendizaje.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Que existe una percepción favorable de la experiencia entre quienes respondieron.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Que las personas modificarán sus prácticas de conservación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que la misma actividad funcionará con cualquier público.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La satisfacción informa una percepción. Para valorar comprensión, cambios de prácticas o efectos posteriores se necesitan otras evidencias.',
          mensaje_incorrecto:
            'Revise el apartado 1.6. La satisfacción informa una percepción. Para valorar comprensión, cambios de prácticas o efectos posteriores se necesitan otras evidencias.',
        },
        {
          id: 11,
          texto:
            'Un artículo de divulgación presenta una afirmación sobre la utilidad de una colección. ¿Qué revisión fortalece su calidad?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sustituir las referencias por una frase de reconocimiento institucional.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Incorporar más términos especializados para mostrar rigor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Comprobar que la evidencia respalde la afirmación y que su alcance esté explicado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Añadir imágenes sin modificar el texto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La calidad de la explicación depende de la relación entre afirmación, evidencia y alcance, además de su claridad para el público.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.1.1. La calidad de la explicación depende de la relación entre afirmación, evidencia y alcance, además de su claridad para el público.',
        },
        {
          id: 12,
          texto:
            'Una cartilla incluye un código QR para consultar información esencial. ¿Qué ajuste facilita el acceso?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Repetir el código en todas las páginas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar el texto de consulta para reducir espacio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Utilizar el código como única forma de acceso.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Acompañarlo de una alternativa textual de acceso y comprobar su funcionamiento.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El código QR debe complementar una ruta de acceso comprensible. Su funcionamiento y el destino del enlace necesitan verificación.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.1.2. El código QR debe complementar una ruta de acceso comprensible. Su funcionamiento y el destino del enlace necesitan verificación.',
        },
        {
          id: 13,
          texto:
            'Un video contiene información visual importante que no se explica en la narración. ¿Qué debe considerar el equipo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Incorporar una descripción que permita acceder a esa información.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Aumentar el volumen de la música de fondo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reducir el tiempo de permanencia de las imágenes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Añadir únicamente los créditos al final.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La información visual esencial necesita una alternativa pertinente. Su planificación debe realizarse junto con los demás apoyos de accesibilidad.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.1.3. La información visual esencial necesita una alternativa pertinente. Su planificación debe realizarse junto con los demás apoyos de accesibilidad.',
        },
        {
          id: 14,
          texto: '¿Cuál decisión ayuda a organizar una visita guiada?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Seleccionar la mayor cantidad posible de estaciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Relacionar cada estación con una pregunta, una tarea y un control del equipo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Reservar las preguntas del público para una consulta posterior.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Mantener el recorrido aunque parte del grupo no pueda observar los materiales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Las estaciones deben contribuir a un propósito común y permitir la participación. El equipo verifica recursos, acceso y tiempos.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.2.1. Las estaciones deben contribuir a un propósito común y permitir la participación. El equipo verifica recursos, acceso y tiempos.',
        },
        {
          id: 15,
          texto:
            'Un taller recoge propuestas del público para una cartilla institucional. ¿Qué corresponde hacer al finalizar?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Publicar todas las propuestas sin revisión.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Seleccionar únicamente las que coinciden con el guion inicial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Informar cuáles se revisarán, cómo se decidirá su incorporación y cómo se devolverá el resultado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Presentar las propuestas como acuerdos definitivos de toda la comunidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La participación necesita una devolución sobre el uso de los aportes. Las propuestas requieren revisión antes de convertirse en contenido institucional.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.2.2. La participación necesita una devolución sobre el uso de los aportes. Las propuestas requieren revisión antes de convertirse en contenido institucional.',
        },
        {
          id: 16,
          texto:
            'El equipo planea una aplicación móvil para una exhibición. ¿Qué comprobación debe preceder a su implementación?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que todos los visitantes acepten instalarla.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Que tenga más funciones que el portal institucional.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que solicite información personal para cada consulta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que responda a una tarea pertinente y pueda utilizarse en las condiciones de acceso previstas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La aplicación se justifica por la función que cumple y por su viabilidad para el público. También necesita mantenimiento y alternativas de participación.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.3.2. La aplicación se justifica por la función que cumple y por su viabilidad para el público. También necesita mantenimiento y alternativas de participación.',
        },
        {
          id: 17,
          texto:
            'Una exhibición busca explicar cómo puede revisarse una observación del pasado. ¿Qué selección favorece la interpretación del patrimonio científico?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Un espécimen o reproducción, su documentación y una explicación de la relación con una consulta posterior.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Una agrupación de objetos sin información de procedencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Una lista de nombres sin relación con la pregunta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Una historia inventada presentada como un hecho documentado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La interpretación construye relaciones de significado respaldadas por materiales e información. Debe distinguir hechos, interpretaciones y recursos narrativos.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.4 y 2.2.4.1. La interpretación construye relaciones de significado respaldadas por materiales e información. Debe distinguir hechos, interpretaciones y recursos narrativos.',
        },
        {
          id: 18,
          texto:
            'Se propone utilizar un original de la colección en una actividad educativa. ¿Qué criterio debe orientar la decisión?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Su disponibilidad en el depósito es suficiente para autorizar el uso.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Deben verificarse con el responsable las condiciones de conservación, uso y documentación aplicables.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La finalidad educativa permite omitir los controles de entrega y devolución.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Todo original puede manipularse si el grupo es pequeño.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La finalidad educativa no elimina las condiciones de cuidado y gestión. El uso del material debe acordarse con el responsable de la colección.',
          mensaje_incorrecto:
            'Revise el apartado 2.2.4.2 y 3. La finalidad educativa no elimina las condiciones de cuidado y gestión. El uso del material debe acordarse con el responsable de la colección.',
        },
        {
          id: 19,
          texto:
            'Se quiere trasladar material de una colección registrada a una exhibición dentro del país. ¿Cuál es la actuación pertinente del aprendiz?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Empacar el material y completar la documentación al regresar.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Utilizar la invitación al evento como soporte del traslado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Consultar al responsable y comprobar la documentación y las condiciones aplicables antes del movimiento.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Suponer que toda actividad educativa está exenta de requisitos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El movimiento requiere una revisión previa de su situación particular. El aprendiz apoya la comprobación documental y las condiciones de conservación bajo la orientación del responsable.',
          mensaje_incorrecto:
            'Revise el apartado 3. El movimiento requiere una revisión previa de su situación particular. El aprendiz apoya la comprobación documental y las condiciones de conservación bajo la orientación del responsable.',
        },
        {
          id: 20,
          texto:
            'El informe identifica una dificultad recurrente para interpretar un recurso. ¿Qué propuesta permite dar seguimiento a la mejora?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Repetir el mismo material para mantener comparabilidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Registrar que la actividad debe ser más clara, sin precisar cambios.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aumentar la difusión del encuentro.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Definir un ajuste, asignar responsable y fecha y establecer cómo se comprobará su utilidad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Una mejora verificable relaciona el hallazgo con una acción concreta y define responsabilidades, tiempos y evidencias de seguimiento.',
          mensaje_incorrecto:
            'Revise el apartado 1.6. Una mejora verificable relaciona el hallazgo con una acción concreta y define responsabilidades, tiempos y evidencias de seguimiento.',
        },
      ],
      mensaje_final_aprobado:
        'Ha reconocido criterios para preparar recursos, orientar la participación y revisar resultados. Consulte las preguntas que aún le generen dudas y aplique lo aprendido a una experiencia de su colección.',
      mensaje_final_reprobado:
        'Revise la retroalimentación y retome los apartados relacionados con sus respuestas. Identifique qué criterio necesita fortalecer y realice nuevamente la actividad.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
