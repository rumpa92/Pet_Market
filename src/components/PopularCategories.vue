<template>
  <section aria-labelledby="popular-title">
    <h2 id="popular-title" class="section-title">Popular Categories</h2>
    <div class="grid">
      <div v-for="c in popular" :key="c.id" class="category-card">
        <span class="category-emoji" aria-hidden="true">{{ c.emoji }}</span>
        <span class="category-name">{{ c.name }}</span>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name:'PopularCategories',
  computed:{ popular(){ return this.$store.getters['content/popularCategories']; } }
}
</script>
