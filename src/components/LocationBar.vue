<template>
  <div class="location-bar">
    <div class="container location-inner">
      <div class="greeting">
        <span class="brand-title">Welcome back, {{ userName }}!</span>
      </div>
      <div class="loc-actions">
        <button class="icon-btn" @click="detect" :disabled="loc.status==='locating'">
          📍 <span v-if="loc.status==='ok'">{{ loc.city }}</span><span v-else>Set location</span>
        </button>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name:'LocationBar',
  computed:{
    userName(){ return this.$store.state.profile.userName; },
    ...mapGetters('profile', { loc:'location' })
  },
  methods:{ ...mapActions('profile', ['detectLocation']), detect(){ this.detectLocation(); } }
}
</script>
<style scoped>
.location-bar{background:rgba(17,24,39,.4);border-bottom:1px solid rgba(255,255,255,.06)}
.location-inner{display:flex;align-items:center;justify-content:space-between;gap:var(--space-xl);padding:.5rem 0}
.greeting{display:flex;align-items:center;gap:var(--space-lg)}
.greeting-pet{color:var(--muted)}
.loc-actions{display:flex;align-items:center;gap:var(--space-lg);flex-wrap:wrap}
.</style>
