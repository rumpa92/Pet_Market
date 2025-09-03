<template>
  <section aria-labelledby="featured-title">
    <h2 id="featured-title" class="section-title">Featured Collections</h2>
    <div class="grid">
      <div v-for="c in collections" :key="c.id" class="card">
        <div class="card-body">
          <h3 class="card-title">{{ c.title }}</h3>
          <p class="card-sub">{{ c.subtitle }}</p>
        </div>
        <div class="card-actions">
          <button class="btn-primary" @click="open(c)">Explore</button>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default {
  name:'FeaturedCollections',
  computed: { ...mapGetters('content', { collections:'collections' }) },
  methods: { open(c){ this.$store.dispatch('ui/selectCategory', c.filter.category || 'All'); } }
}
</script>
