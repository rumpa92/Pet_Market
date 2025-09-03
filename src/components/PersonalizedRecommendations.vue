<template>
  <section aria-labelledby="rec-title">
    <h2 id="rec-title" class="section-title">Just for You</h2>
    <div class="grid">
      <ProductCard v-for="p in picks" :key="p.id" :product="p" @add="add(p.id)" />
    </div>
  </section>
</template>
<script>
import ProductCard from './ProductCard.vue';
export default {
  name:'PersonalizedRecommendations',
  components:{ ProductCard },
  computed:{
    picks(){
      const cat = this.$store.getters['ui/activeCategory'];
      const all = this.$store.getters['products/allProducts'];
      if(cat && cat !== 'All') return all.filter(p=>p.category===cat).slice(0,4);
      const lines = this.$store.getters['cart/items'];
      if(lines.length){
        const ids = new Set(lines.map(l=>l.id));
        return all.filter(p=>!ids.has(p.id)).slice(0,4);
      }
      return all.slice(0,4);
    }
  },
  methods:{ add(id){ this.$store.dispatch('cart/addToCart', { id, qty:1 }); } }
}
</script>
