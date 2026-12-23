<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El componente formativo Consideraciones básicas para comunicación de la ciencia aborda la comunicación de la ciencia asociada con las colecciones biológicas y reconoce el propósito del intercambio y las condiciones de sus interlocutores. Los fundamentos de la comunicación permiten organizar mensajes comprensibles, elegir canales viables y utilizar habilidades verbales y no verbales para escuchar, explicar y comprobar la interpretación.
    
    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 La explicación científica relaciona preguntas con evidencias y presenta el alcance de lo que se conoce. Los tipos de comunicación orientan formas distintas de informar, mediar y participar. La claridad de las fuentes, la revisión de las afirmaciones y el reconocimiento de la incertidumbre ayudan a comunicar el valor de los especímenes y de su información asociada.

    p El reconocimiento de comunidades, la segmentación y los grupos focales aportan información para contextualizar el intercambio. El enfoque diferencial permite identificar barreras y acordar ajustes sin recurrir a estereotipos. La devolución de resultados y el cumplimiento de acuerdos sostienen una relación respetuosa y preparan el diseño de estrategias de comunicación de la ciencia.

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
