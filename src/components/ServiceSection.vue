<template>
  <section aria-labelledby="services-title">
    <h2 id="services-title" class="section-title">Services</h2>
    <div class="grid">
      <div v-for="s in services" :key="s.id" class="card">
        <div class="card-body">
          <h3 class="card-title">{{ s.title }}</h3>
          <p class="card-sub">{{ s.desc }}</p>
        </div>
        <div class="card-actions">
          <button class="btn-primary" @click="book(s)">Book Now</button>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default {
  name:'ServiceSection',
  computed:{ ...mapGetters('content', { services:'services' }) },
  methods:{ book(s){ /* integration point */ } }
}
</script>
