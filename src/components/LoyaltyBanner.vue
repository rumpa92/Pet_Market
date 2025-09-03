<template>
  <section class="loyalty" aria-label="Loyalty and community">
    <div class="loyalty-inner">
      <div class="loyalty-text">
        <h2 class="section-title">{{ banner.text }}</h2>
      </div>
      <div>
        <button class="btn-primary">{{ banner.cta }}</button>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default { name:'LoyaltyBanner', computed:{ ...mapGetters('content', { banner:'loyaltyBanner' }) } }
</script>
<style scoped>
.loyalty{margin:var(--space-xl) 0}
.loyalty-inner{display:flex;align-items:center;justify-content:space-between;gap:var(--space-xl);padding:1.25rem;border-radius:var(--radius-lg);background:linear-gradient(90deg,rgba(34,197,94,.15),rgba(56,189,248,.15));border:1px solid rgba(255,255,255,.08)}
</style>
