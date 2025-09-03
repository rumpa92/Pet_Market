<template>
  <div class="header-controls">
    <div class="search-wrap">
      <label for="search" class="visually-hidden">Search products</label>
      <input id="search" class="search-field" type="search" :value="searchQuery" @input="onSearch($event.target.value)" placeholder="Search pet supplies..." />
    </div>
    <nav class="pill-nav" aria-label="Filter by category">
      <button v-for="cat in categories" :key="cat" class="pill" :aria-pressed="activeCategory===cat" @click="selectCategory(cat)">{{ cat }}</button>
    </nav>
    <button class="icon-btn" @click="toggleCart" aria-haspopup="dialog" aria-controls="cart-drawer">
      <span class="badge" aria-label="items in cart">{{ count }}</span>
      <span>Cart</span>
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name: 'HeaderBar',
  computed: {
    ...mapGetters('cart', { count: 'count' }),
    ...mapGetters('ui', ['searchQuery','activeCategory']),
    categories(){ return this.$store.getters['products/categories']; }
  },
  methods: {
    ...mapActions('ui', ['toggleCart','updateSearchQuery','selectCategory']),
    onSearch(v){ this.updateSearchQuery(v); }
  }
}
</script>

<style scoped>
.header-controls{display:flex;align-items:center;gap:var(--space-xl);flex:1}
@media(max-width:900px){.header-controls{flex-wrap:wrap}}
</style>
