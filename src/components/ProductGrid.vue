<template>
  <section aria-labelledby="grid-title">
    <h2 id="grid-title" class="visually-hidden">Products</h2>
    <div class="grid">
      <ProductCard v-for="p in products" :key="p.id" :product="p" @add="add(p.id)" />
    </div>
  </section>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ProductCard from './ProductCard.vue';

export default {
  name: 'ProductGrid',
  components: { ProductCard },
  computed: {
    ...mapGetters('products', { products: 'filteredProducts' })
  },
  created(){
    this.$store.dispatch('products/loadProducts');
  },
  methods: {
    ...mapActions('cart', ['addToCart']),
    add(id){ this.addToCart({ id, qty: 1 }); this.$store.dispatch('profile/addRecentlyViewed', id); }
  }
}
</script>
