<template>
  <section aria-labelledby="reviews-title">
    <h2 id="reviews-title" class="section-title">What Pet Parents Say</h2>
    <div class="grid">
      <article v-for="r in reviews" :key="r.id" class="card">
        <div class="card-body">
          <div class="stars">{{ '★'.repeat(r.stars) }}{{ '☆'.repeat(5-r.stars) }}</div>
          <p class="card-sub">"{{ r.text }}"</p>
          <p class="card-sub">— {{ r.author }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
<script>
export default { name:'ReviewsSection', computed:{ reviews(){ return this.$store.getters['content/reviews']; } } }
</script>
