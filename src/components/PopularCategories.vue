<template>
  <section aria-labelledby="popular-title">
    <h2 id="popular-title" class="section-title">Popular Categories</h2>
    <div class="popular-grid">
      <button
        v-for="c in popular"
        :key="c.id"
        class="pc-card"
        @click="open(c)"
        :aria-label="'Open ' + c.name"
      >
        <span class="pc-avatar">
          <img v-if="c.image" :src="c.image" :alt="c.name" class="pc-img" />
          <span v-else class="pc-emoji" aria-hidden="true">{{ c.emoji }}</span>
        </span>
        <span class="pc-name">{{ c.name }}</span>
      </button>
    </div>
  </section>
</template>
<script>
export default {
  name:'PopularCategories',
  computed:{ popular(){ return this.$store.getters['content/popularCategories']; } },
  methods:{
    open(c){
      const map = {
        Toys: 'Toys',
        'Pet Food': 'Food',
        Beds: 'Accessories',
        'Carriers & Travel Bags': 'Accessories',
        'Grooming Tools': 'Health',
        'Flea & Tick Care': 'Health',
        'Collars & Leashes': 'Accessories'
      };
      const to = map[c.name] || 'All';
      this.$store.dispatch('ui/selectCategory', to);
    }
  }
}
</script>
<style scoped>
.popular-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space-xl)}
@media(max-width:1200px){.popular-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:900px){.popular-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.popular-grid{grid-template-columns:repeat(1,minmax(0,1fr))}}

.pc-card{display:flex;flex-direction:column;align-items:center;gap:.65rem;padding:1rem;border-radius:var(--radius-lg);background:linear-gradient(180deg,#0b1020,#0b0f1a);border:1px solid rgba(255,255,255,.06);box-shadow:var(--shadow-md);color:var(--text);cursor:pointer;transition:transform .08s ease, box-shadow .2s, border-color .2s}
.pc-card:hover{transform:translateY(-2px);box-shadow:var(--shadow-lg);border-color:rgba(34,197,94,.35)}

.pc-avatar{width:96px;height:96px;border-radius:999px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center}
.pc-img{width:100%;height:100%;object-fit:cover;display:block}
.pc-emoji{font-size:1.5rem}
.pc-name{font-weight:800}
</style>
