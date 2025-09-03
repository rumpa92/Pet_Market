<template>
  <section class="hero" aria-label="Welcome">
    <div class="hero-media" v-if="hero.media.type==='image'">
      <img :src="hero.media.src" alt="Happy pets with owners" class="hero-img" />
    </div>
    <div class="hero-overlay">
      <h1 class="hero-title">{{ hero.title }}</h1>
      <p class="hero-sub">{{ hero.subtitle }}</p>
      <div class="hero-ctas">
        <button v-for="c in hero.ctas" :key="c.id" class="btn-primary" @click="onCta(c.id)">{{ c.label }}</button>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default {
  name:'HeroBanner',
  computed: { ...mapGetters('content', { hero: 'hero' }) },
  methods:{
    onCta(id){
      if(id==='shop') this.$store.dispatch('ui/selectCategory','All');
      if(id==='service') {/* open services section */}
      if(id==='adopt') {/* open adoption section */}
    }
  }
}
</script>
<style scoped>
.hero{position:relative;border-radius:var(--radius-lg);overflow:hidden;margin:var(--space-xl) 0;background:#0c1326}
.hero-media{position:relative;aspect-ratio:16/6}
.hero-img{width:100%;height:100%;object-fit:cover;display:block;filter:contrast(1.05) saturate(1.05)}
.hero-overlay{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:var(--space-md);padding:clamp(1rem,4vw,3rem);background:linear-gradient(90deg,rgba(4,12,20,.75),transparent 60%)}
.hero-title{font-size:clamp(1.5rem,3vw,2.5rem);margin:0}
.hero-sub{color:var(--muted);max-width:50ch;margin:0}
.hero-ctas{display:flex;gap:var(--space-md);flex-wrap:wrap}
</style>
