<template>
  <div class="header-controls">
    <button class="icon-btn" aria-label="Go back" @click="goBack">←</button>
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
    canVoice(){ return !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
    isCheckout(){ return this.$store.getters['ui/view'] === 'checkout'; },
    productOpen(){ return this.$store.getters['ui/productOpen']; }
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
    ...mapActions('ui', ['toggleCart','updateSearchQuery','gotoHome','closeProduct']),
    onSearch(v){ this.updateSearchQuery(v); },
    startVoice(){ if(this.recognition) this.recognition.start(); },
    openWishlist(){},
    goBack(){
      if(this.productOpen){ this.closeProduct(); return; }
      if(this.isCheckout){ this.gotoHome(); return; }
      if(window.history && window.history.length > 1){ window.history.back(); }
    }
  }
}
</script>

<style scoped>
.header-controls{display:flex;align-items:center;gap:var(--space-xl);flex:1}
.icon-tray{display:flex;align-items:center;gap:var(--space-sm)}
.mic-btn{margin-left:var(--space-sm);border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:var(--text);padding:.5rem .7rem;cursor:pointer}
@media(max-width:900px){.header-controls{flex-wrap:wrap}}
</style>
