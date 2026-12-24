<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5.overflow-hidden
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .row.justify-content-center.align-items-center.mb-5
      .col-6.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in-right")
        figure
          img(src="@/assets//curso/introduccion/img_1.png", class="img-fluid")  
      .col-12.col-lg-8.mb-0
        p.mb-4(data-aos="zoom-in-right") Las colecciones biológicas ofrecen materiales e información para explicar cómo se conoce y se estudia la biodiversidad. Convertir esas posibilidades en experiencias educativas requiere preparar contenidos, disponer recursos y construir encuentros que permitan observar, preguntar y contrastar evidencias. La comunicación se fortalece cuando el público puede comprender el propósito de la actividad y participar en condiciones acordes con sus necesidades.
        p.mb-4(data-aos="zoom-in-right") Este componente continúa la caracterización del entorno y del público desarrollada en el material formativo anterior. Aborda la didáctica, los tipos de estrategias y la normativa ambiental como bases para alistar recursos, acompañar la interacción y recoger retroalimentación. Los casos propuestos son ejercicios didácticos; cuando se utilizan datos ficticios, se identifican como simulados. Su aplicación en una colección real requiere las decisiones y condiciones que correspondan a la institución.
        .tarjeta.color-primario-vc.py-3.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Los resultados de aprendizaje se trabajan como momentos relacionados: preparar los recursos y el espacio; promover el encuentro mediante la metodología seleccionada; y organizar respuestas para reportar hallazgos y proponer mejoras. Las tablas, los recursos de interacción y la actividad integradora permiten documentar ese recorrido.
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
