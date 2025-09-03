<template>
  <div class="app-shell">
    <header class="header-bar">
      <div class="container header-inner">
        <a href="#" class="brand" aria-label="Pet Supplies Market home">
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="brand-title">Pet Supplies Market</span>
        </a>
        <HeaderBar />
      </div>
    </header>
    <main class="container">
      <ProductGrid />
    </main>
    <CartDrawer />
  </div>
</template>

<script>
import HeaderBar from './components/HeaderBar.vue';
import ProductGrid from './components/ProductGrid.vue';
import CartDrawer from './components/CartDrawer.vue';

export default {
  name: 'AppShell',
  components: { HeaderBar, ProductGrid, CartDrawer }
}
</script>

<style scoped>
main.container{padding:var(--space-xl) 0}
@media (max-width: 768px){
  main.container{padding:var(--space-lg) 0}
}
</style>
