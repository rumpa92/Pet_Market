<template>
  <section aria-labelledby="shop-by-pet">
    <h2 id="shop-by-pet" class="section-title">Shop by Pet</h2>
    <div class="h-scroll">
      <button v-for="c in items" :key="c.id" class="category-card" @click="go(c)">
        <span class="category-emoji" aria-hidden="true">{{ c.emoji }}</span>
        <span class="category-name">{{ c.name }}</span>
      </button>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default {
  name:'CategoryHighlights',
  computed:{ items(){ return this.$store.getters['content/shopByPet']; } },
  methods:{ go(c){ this.$store.dispatch('ui/selectCategory', 'All'); } }
}
</script>
<style scoped>
.section-title{margin:0 0 var(--space-lg) 0}
.category-card{display:flex;flex-direction:column;align-items:center;gap:.5rem;padding:1.25rem;border-radius:var(--radius-lg);background:linear-gradient(180deg,#0b1020,#0b0f1a);border:1px solid rgba(255,255,255,.06);cursor:pointer}
.category-emoji{font-size:2rem}
.category-name{font-weight:700}
.h-scroll{display:flex;gap:var(--space-md);overflow-x:auto;padding-bottom:.25rem}
.h-scroll::-webkit-scrollbar{height:8px}
.h-scroll::-webkit-scrollbar-thumb{background:rgba(255,255,255,.08);border-radius:999px}
</style>
