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
    <LocationBar />
    <main class="container">
      <CheckoutSummary v-if="$store.getters['ui/view']==='checkout'" />
      <template v-else>
        <HeroBanner />
        <CategoryHighlights />
        <PopularCategories />
        <FeaturedCollections />
        <ServiceSection />
        <AdoptionSpotlight />
        <NewsletterBanner />
        <BlogTips />
        <ReviewsSection />
        <PersonalizedRecommendations />
        <LoyaltyBanner />
        <ProductGrid />
      </template>
    </main>
    <SiteFooter />
    <CartDrawer />
    <ProductDetails />
  </div>
</template>

<script>
import HeaderBar from './components/HeaderBar.vue';
import ProductGrid from './components/ProductGrid.vue';
import CartDrawer from './components/CartDrawer.vue';
import TopBanner from './components/TopBanner.vue';
import LocationBar from './components/LocationBar.vue';
import HeroBanner from './components/HeroBanner.vue';
import CategoryHighlights from './components/CategoryHighlights.vue';
import PopularCategories from './components/PopularCategories.vue';
import FeaturedCollections from './components/FeaturedCollections.vue';
import ServiceSection from './components/ServiceSection.vue';
import AdoptionSpotlight from './components/AdoptionSpotlight.vue';
import NewsletterBanner from './components/NewsletterBanner.vue';
import BlogTips from './components/BlogTips.vue';
import ReviewsSection from './components/ReviewsSection.vue';
import PersonalizedRecommendations from './components/PersonalizedRecommendations.vue';
import LoyaltyBanner from './components/LoyaltyBanner.vue';
import SiteFooter from './components/SiteFooter.vue';
import CheckoutSummary from './components/CheckoutSummary.vue';
import ProductDetails from './components/ProductDetails.vue';

export default {
  name: 'AppShell',
  components: { HeaderBar, ProductGrid, CartDrawer, TopBanner, LocationBar, HeroBanner, CategoryHighlights, PopularCategories, FeaturedCollections, ServiceSection, AdoptionSpotlight, NewsletterBanner, BlogTips, ReviewsSection, PersonalizedRecommendations, LoyaltyBanner, SiteFooter, CheckoutSummary, ProductDetails }
}
</script>

<style scoped>
main.container{padding:var(--space-xl) 0}
@media (max-width: 768px){
  main.container{padding:var(--space-lg) 0}
}
</style>
