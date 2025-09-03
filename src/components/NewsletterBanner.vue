<template>
  <section class="newsletter-banner" aria-label="Newsletter signup">
    <div class="container newsletter-inner">
      <h3 class="section-title">Get pet care tips & offers straight to your inbox.</h3>
      <form class="newsletter" @submit.prevent>
        <label for="nlemail" class="visually-hidden">Email</label>
        <input id="nlemail" class="search-field" type="email" placeholder="Your email" required />
        <button class="btn-primary" type="submit">Subscribe</button>
      </form>
    </div>
  </section>
</template>
<script>
export default { name:'NewsletterBanner' }
</script>
<style scoped>
.newsletter-banner{margin:var(--space-xl) 0}
.newsletter-inner{display:flex;align-items:center;justify-content:space-between;gap:var(--space-xl);flex-wrap:wrap}
</style>
