<template>
  <div class="app-shell">
    <TopBanner />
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
      <HeroBanner />
      <CategoryHighlights />
      <FeaturedCollections />
      <ServiceSection />
      <AdoptionSpotlight />
      <BlogTips />
      <PersonalizedRecommendations />
      <LoyaltyBanner />
      <ProductGrid />
    </main>
    <SiteFooter />
    <CartDrawer />
  </div>
</template>

<script>
import HeaderBar from './components/HeaderBar.vue';
import ProductGrid from './components/ProductGrid.vue';
import CartDrawer from './components/CartDrawer.vue';
import TopBanner from './components/TopBanner.vue';
import HeroBanner from './components/HeroBanner.vue';
import CategoryHighlights from './components/CategoryHighlights.vue';
import FeaturedCollections from './components/FeaturedCollections.vue';
import ServiceSection from './components/ServiceSection.vue';
import AdoptionSpotlight from './components/AdoptionSpotlight.vue';
import BlogTips from './components/BlogTips.vue';
import PersonalizedRecommendations from './components/PersonalizedRecommendations.vue';
import LoyaltyBanner from './components/LoyaltyBanner.vue';
import SiteFooter from './components/SiteFooter.vue';

export default {
  name: 'AppShell',
  components: { HeaderBar, ProductGrid, CartDrawer, TopBanner, HeroBanner, CategoryHighlights, FeaturedCollections, ServiceSection, AdoptionSpotlight, BlogTips, PersonalizedRecommendations, LoyaltyBanner, SiteFooter }
}
</script>

<style scoped>
main.container{padding:var(--space-xl) 0}
@media (max-width: 768px){
  main.container{padding:var(--space-lg) 0}
}
</style>
