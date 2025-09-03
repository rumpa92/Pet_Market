<template>
  <footer class="site-footer" aria-labelledby="footer-title">
    <h2 id="footer-title" class="visually-hidden">Footer</h2>
    <div class="container footer-inner">
      <div class="footer-col">
        <h3 class="footer-title">Quick Links</h3>
        <ul class="footer-list">
          <li><a href="#" class="footer-link">Shop</a></li>
          <li><a href="#" class="footer-link">Services</a></li>
          <li><a href="#" class="footer-link">Adoption</a></li>
          <li><a href="#" class="footer-link">Blog</a></li>
          <li><a href="#" class="footer-link">Help</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 class="footer-title">Follow</h3>
        <div class="footer-social">
          <a href="#" class="footer-link">Instagram</a>
          <a href="#" class="footer-link">Facebook</a>
          <a href="#" class="footer-link">YouTube</a>
          <a href="#" class="footer-link">TikTok</a>
        </div>
      </div>
      <div class="footer-col">
        <h3 class="footer-title">Newsletter</h3>
        <form class="newsletter" @submit.prevent>
          <label for="email" class="visually-hidden">Email</label>
          <input id="email" class="search-field" type="email" placeholder="Get pet care tips & offers" required />
          <button class="btn-primary" type="submit">Subscribe</button>
        </form>
      </div>
      <div class="footer-col">
        <h3 class="footer-title">Language</h3>
        <select class="search-field" aria-label="Language">
          <option>English</option>
          <option>Español</option>
          <option>Français</option>
        </select>
        <div class="legal">
          <a href="#" class="footer-link">Privacy</a> · <a href="#" class="footer-link">Terms</a>
        </div>
      </div>
    </div>
  </footer>
</template>
<script>
export default { name:'SiteFooter' }
</script>
<style scoped>
.site-footer{margin-top:var(--space-xl);padding:var(--space-xl) 0;border-top:1px solid rgba(255,255,255,.06);background:rgba(17,24,39,.3);backdrop-filter:blur(6px)}
.footer-inner{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-xl)}
.footer-title{margin:0 0 .5rem 0}
.footer-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.25rem}
.footer-link{color:var(--muted);text-decoration:none}
.footer-link:hover{color:var(--text)}
.footer-social{display:flex;gap:var(--space-md);flex-wrap:wrap}
.newsletter{display:flex;gap:var(--space-sm);flex-wrap:wrap}
@media(max-width:900px){.footer-inner{grid-template-columns:1fr}}
</style>
