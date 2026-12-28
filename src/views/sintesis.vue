<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-3
    p El componente formativo Estrategias para la comunicación de la ciencia asociada a las colecciones biológicas, parte de una intención didáctica y de las características del público. La selección de contenidos, su transposición y la relación entre objetivo, actividad y evidencia orientan la preparación de recursos y espacios. La planeación distribuye tareas, tiempos y responsabilidades, confirma canales y prevé alternativas para mantener el propósito de la experiencia.
    
    .tarjeta.color-adicional-3.py-4.px-4.mb-3(data-aos="zoom-in-right")
      p.mb-0 La divulgación, la mediación, la comunicación digital y la interpretación del patrimonio científico permiten desarrollar formas diversas de consulta e intercambio. Artículos, cartillas, videos, visitas, talleres, conversatorios, portales, aplicaciones y exhibiciones se seleccionan por su función educativa y sus condiciones de acceso. La implementación requiere recibir al grupo, facilitar su participación, contrastar explicaciones y respetar los límites de uso de los materiales.

    p La evaluación recoge evidencias de comprensión, participación y acceso, y distingue esos resultados de los datos de asistencia o circulación. Las respuestas se sistematizan para informar hallazgos, proponer mejoras y verificar su aplicación. La revisión de la normativa ambiental y de las condiciones institucionales acompaña el proceso, desde el alistamiento hasta la devolución, y sostiene el uso responsable de las colecciones biológicas.

    .row.justify-content-center
      .col-lg-10.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="El componente formativo Estrategias para la comunicación de la ciencia asociada a las colecciones biológicas, articula didáctica, recursos, mediación y evaluación. Conecta colecciones biológicas y públicos mediante planeación, participación y retroalimentación, con mejora y aplicación de requisitos ambientales.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
