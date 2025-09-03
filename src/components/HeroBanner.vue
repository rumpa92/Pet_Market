<template>
  <section class="hero" aria-label="Promotions">
    <div class="hero-media" v-if="current.media.type==='image'">
      <img :src="current.media.src" alt="Promotion" class="hero-img" />
    </div>
    <div class="hero-overlay">
      <h1 class="hero-title">{{ current.title }}</h1>
      <p class="hero-sub">{{ current.subtitle }}</p>
      <div class="hero-ctas">
        <button v-for="c in current.ctas" :key="c.id" class="btn-primary" @click="onCta(c.id)">{{ c.label }}</button>
      </div>
      <div class="hero-controls">
        <button class="qty-btn" @click="prev" aria-label="Previous">‹</button>
        <div class="dots">
          <button v-for="(s,i) in slides" :key="i" class="dot" :aria-pressed="i===index" @click="go(i)"></button>
        </div>
        <button class="qty-btn" @click="next" aria-label="Next">›</button>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default {
  name:'HeroBanner',
  data(){ return { timer:null }; },
  computed: {
    ...mapGetters('content', { slides:'heroSlides', index:'heroIndex' }),
    current(){ return this.slides[this.index]; }
  },
  mounted(){ this.timer = setInterval(()=>{ this.$store.dispatch('content/nextHero'); }, 5000); },
  beforeDestroy(){ if(this.timer) clearInterval(this.timer); },
  methods:{
    onCta(id){
      if(id==='shop') this.$store.dispatch('ui/selectCategory','All');
      if(id==='service') {/* route to services */}
      if(id==='adopt') {/* route to adoption */}
    },
    next(){ this.$store.dispatch('content/nextHero'); },
    prev(){ this.$store.dispatch('content/prevHero'); },
    go(i){ this.$store.commit('content/setHeroIndex', i); }
  }
}
</script>
<style scoped>
.hero-controls{display:flex;align-items:center;gap:.5rem;margin-top:var(--space-md)}
.dots{display:flex;gap:.25rem}
.dot{width:8px;height:8px;border-radius:999px;background:rgba(255,255,255,.35);border:0}
.dot[aria-pressed="true"]{background:var(--brand)}
</style>
<style scoped>
.hero{position:relative;border-radius:var(--radius-lg);overflow:hidden;margin:var(--space-xl) 0;background:#0c1326}
.hero-media{position:relative;aspect-ratio:16/6}
.hero-img{width:100%;height:100%;object-fit:cover;display:block;filter:contrast(1.05) saturate(1.05)}
.hero-overlay{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:var(--space-md);padding:clamp(1rem,4vw,3rem);background:linear-gradient(90deg,rgba(4,12,20,.75),transparent 60%)}
.hero-title{font-size:clamp(1.5rem,3vw,2.5rem);margin:0}
.hero-sub{color:var(--muted);max-width:50ch;margin:0}
.hero-ctas{display:flex;gap:var(--space-md);flex-wrap:wrap}
</style>
