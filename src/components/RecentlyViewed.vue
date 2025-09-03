<template>
  <section v-if="items.length" aria-labelledby="rv-title">
    <h2 id="rv-title" class="section-title">Recently Viewed</h2>
    <div class="grid">
      <ProductCard v-for="p in items" :key="p.id" :product="p" @add="add(p.id)" />
    </div>
  </section>
</template>
<script>
import ProductCard from './ProductCard.vue';
export default {
  name:'RecentlyViewed',
  components:{ ProductCard },
  computed:{
    items(){
      const ids = this.$store.getters['profile/recentlyViewed'];
      const all = this.$store.getters['products/allProducts'];
      return ids.map(id=>all.find(p=>p.id===id)).filter(Boolean);
    }
  },
  methods:{ add(id){ this.$store.dispatch('cart/addToCart', { id, qty:1 }); } }
}
</script>
