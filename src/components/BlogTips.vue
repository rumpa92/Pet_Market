<template>
  <section aria-labelledby="blog-title">
    <h2 id="blog-title" class="section-title">Pet Care Tips & Blog</h2>
    <div class="grid">
      <article v-for="a in articles" :key="a.id" class="card">
        <div class="card-body">
          <h3 class="card-title">{{ a.title }}</h3>
          <p class="card-sub">{{ a.excerpt }}</p>
        </div>
        <div class="card-actions"><button class="btn-primary">Read More</button></div>
      </article>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex';
export default { name:'BlogTips', computed:{ ...mapGetters('content', { articles:'blog' }) } }
</script>
