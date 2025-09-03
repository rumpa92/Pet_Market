<template>
  <section aria-labelledby="adopt-title">
    <h2 id="adopt-title" class="section-title">Adoption Spotlight</h2>
    <div class="carousel">
      <button class="carousel-btn" @click="prev" aria-label="Previous">‹</button>
      <div class="carousel-track">
        <div v-for="(p,i) in pets" :key="p.id" class="carousel-item" :style="trackStyle(i)">
          <div class="card-media"><img :src="p.image" :alt="p.name" class="thumb-img"/></div>
          <div class="card-body">
            <h3 class="card-title">{{ p.name }}</h3>
            <p class="card-sub">{{ p.kind }}</p>
            <div class="card-actions"><button class="btn-primary">Adopt Me</button></div>
          </div>
        </div>
      </div>
      <button class="carousel-btn" @click="next" aria-label="Next">›</button>
    </div>
  </section>
</template>
<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name:'AdoptionSpotlight',
  computed:{
    ...mapGetters('content', { pets:'adoptionPets', index:'adoptionIndex' })
  },
  methods:{
    ...mapActions('content', ['nextAdoption','prevAdoption']),
    next(){ this.nextAdoption(); },
    prev(){ this.prevAdoption(); },
    trackStyle(i){ const active = i - this.index; return { transform:`translateX(${active*100}%)` } }
  }
}
</script>
<style scoped>
.carousel{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:var(--space-md)}
.carousel-track{position:relative;overflow:hidden;height:260px}
.carousel-item{position:absolute;top:0;left:0;width:100%;transition:transform .3s ease}
.carousel-btn{border-radius:999px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.06);color:var(--text);padding:.5rem .7rem;cursor:pointer}
</style>
