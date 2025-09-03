<template>
  <div class="header-controls">
    <nav class="main-nav" aria-label="Primary">
      <button class="nav-link" @click="openShop">Shop</button>
      <button class="nav-link" @click="openServices">Services</button>
      <button class="nav-link" @click="openAdoption">Adoption</button>
      <button class="nav-link" @click="openBlog">Blog / Pet Tips</button>
      <button class="nav-link" @click="openHelp">Help & Support</button>
    </nav>

    <div class="search-wrap">
      <label for="search" class="visually-hidden">Search products</label>
      <input id="search" class="search-field" type="search" :value="searchQuery" @input="onSearch($event.target.value)" placeholder="Find dog food for puppies" />
      <button class="mic-btn" :disabled="!canVoice" @click="startVoice" aria-label="Voice search">🎙️</button>
    </div>

    <div class="icon-tray">
      <button class="icon-btn" @click="openWishlist" aria-label="Wishlist"><span>❤️</span><span class="badge">{{ wishlistCount }}</span></button>
      <button class="icon-btn" @click="toggleCart" aria-haspopup="dialog" aria-controls="cart-drawer"><span class="badge">{{ count }}</span><span>🛒</span></button>
      <button class="icon-btn" aria-label="Account">👤</button>
      <button class="icon-btn" aria-label="Notifications">🔔</button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name: 'HeaderBar',
  data(){ return { recognition: null }; },
  computed: {
    ...mapGetters('cart', { count: 'count' }),
    ...mapGetters('ui', ['searchQuery','activeCategory']),
    wishlistCount(){ return this.$store.getters['wishlist/count']; },
    categories(){ return this.$store.getters['products/categories']; },
    canVoice(){ return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  },
  mounted(){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(SR){
      this.recognition = new SR();
      this.recognition.lang = 'en-US';
      this.recognition.interimResults = false;
      this.recognition.onresult = (e) => {
        const t = Array.from(e.results).map(r=>r[0].transcript).join(' ');
        this.onSearch(t);
      };
    }
  },
  methods: {
    ...mapActions('ui', ['toggleCart','updateSearchQuery','selectCategory']),
    onSearch(v){ this.updateSearchQuery(v); },
    startVoice(){ if(this.recognition) this.recognition.start(); },
    openShop(){ this.selectCategory('All'); },
    openServices(){ /* placeholder for routing */ },
    openAdoption(){ /* placeholder for routing */ },
    openBlog(){ /* placeholder for routing */ },
    openHelp(){ /* placeholder for routing */ },
    openWishlist(){ /* could open wishlist drawer in the future */ }
  }
}
</script>

<style scoped>
.header-controls{display:flex;align-items:center;gap:var(--space-xl);flex:1}
.main-nav{display:flex;gap:var(--space-md);flex-wrap:wrap}
.nav-link{background:transparent;border:0;color:var(--text);opacity:.85;padding:.4rem .6rem;border-radius:6px;cursor:pointer}
.nav-link:hover{background:rgba(255,255,255,.06)}
.icon-tray{display:flex;align-items:center;gap:var(--space-sm)}
.mic-btn{margin-left:var(--space-sm);border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:var(--text);padding:.5rem .7rem;cursor:pointer}
@media(max-width:900px){.header-controls{flex-wrap:wrap}}
</style>
