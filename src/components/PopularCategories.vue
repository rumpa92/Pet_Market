<template>
  <section aria-labelledby="popular-title">
    <h2 id="popular-title" class="section-title">Popular Categories</h2>
    <div class="popular-grid">
      <button
        v-for="c in popular"
        :key="c.id"
        class="popular-card"
        @click="open(c)"
        :aria-label="'Open ' + c.name"
      >
        <span class="popular-emoji" aria-hidden="true">{{ c.emoji }}</span>
        <div class="popular-text">
          <span class="popular-name">{{ c.name }}</span>
          <span class="popular-sub">Handpicked essentials</span>
        </div>
        <span class="popular-cta">Shop</span>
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

.popular-card{display:flex;align-items:center;gap:var(--space-lg);padding:1rem 1.25rem;width:100%;border-radius:var(--radius-lg);background:linear-gradient(180deg,#0b1020,#0b0f1a);border:1px solid rgba(255,255,255,.06);box-shadow:var(--shadow-md);color:var(--text);cursor:pointer;transition:transform .08s ease, box-shadow .2s, border-color .2s}
.popular-card:hover{transform:translateY(-2px);box-shadow:var(--shadow-lg);border-color:rgba(34,197,94,.35)}

.popular-emoji{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);font-size:1.25rem}
.popular-text{display:flex;flex-direction:column;align-items:flex-start}
.popular-name{font-weight:800}
.popular-sub{color:var(--muted);font-size:.9rem}
.popular-cta{margin-left:auto;padding:.4rem .75rem;border-radius:999px;background:linear-gradient(180deg,#22c55e,#16a34a);border:1px solid rgba(255,255,255,.08);color:#04130a;font-weight:800}
</style>
