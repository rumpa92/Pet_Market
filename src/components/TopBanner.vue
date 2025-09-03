<template>
  <div v-if="top.visible" class="top-banner" role="region" aria-label="Site announcement">
    <div class="container top-banner-inner">
      <span>{{ top.text }}</span>
      <button class="top-banner-close" @click="dismiss" aria-label="Dismiss">✕</button>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name:'TopBanner',
  computed:{ ...mapGetters('content', { top: 'topBanner' }) },
  methods:{ ...mapActions('content', ['dismissTopBanner']), dismiss(){ this.dismissTopBanner(); } }
}
</script>
<style scoped>
.top-banner{background:linear-gradient(90deg,#22c55e,#38bdf8);color:#04130a}
.top-banner-inner{display:flex;align-items:center;justify-content:space-between;padding:.5rem 0;font-weight:700}
.top-banner-close{border:0;background:transparent;color:#04130a;font-size:1rem;cursor:pointer}
</style>
