<template>
  <section aria-labelledby="reviews-title">
    <div class="review-toolbar">
      <h2 id="reviews-title" class="section-title">Customer Reviews</h2>
      <button class="btn-primary" type="button" @click="showForm = !showForm">Write a Review</button>
    </div>

    <ul class="review-list">
      <li v-for="r in reviews" :key="r.id" class="review-card">
        <div class="review-avatar"><span>{{ initial(r.author) }}</span></div>
        <div class="review-content">
          <div class="review-head">
            <p class="review-name">{{ r.author }}</p>
            <span class="stars">{{ '★'.repeat(r.stars) }}{{ '☆'.repeat(5-r.stars) }}</span>
          </div>
          <p class="review-text">"{{ r.text }}"</p>
        </div>
      </li>
    </ul>

    <form v-if="showForm" class="review-form" @submit.prevent="submit">
      <div class="review-row">
        <input class="search-field" placeholder="Your name" v-model="form.name" required />
        <div class="star-picker" role="radiogroup" aria-label="Rating">
          <button v-for="n in 5" :key="n" type="button" class="star-btn" :aria-pressed="form.stars===n" @click="form.stars=n">{{ n <= form.stars ? '★' : '☆' }}</button>
        </div>
      </div>
      <div class="review-row">
        <textarea class="search-field" rows="3" placeholder="Write a review" v-model="form.text" required></textarea>
      </div>
      <div class="review-actions">
        <button class="btn-primary" type="submit">Submit Review</button>
      </div>
    </form>
  </section>
</template>
<script>
export default {
  name:'ReviewsSection',
  data(){ return { showForm:false, form:{ name:'', stars:5, text:'' } } },
  computed:{ reviews(){ return this.$store.getters['content/reviews']; } },
  methods:{
    submit(){ const review = { id:'r'+Date.now(), stars:this.form.stars, text:this.form.text, author:this.form.name }; this.$store.dispatch('content/addReview', review); this.form={ name:'', stars:5, text:'' }; this.showForm=false; },
    initial(name){ return (name||'?').trim().charAt(0).toUpperCase(); }
  }
}
</script>
<style scoped>
.review-toolbar{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap}
.review-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.75rem}
.review-card{display:flex;gap:.75rem;padding:.75rem;border-radius:var(--radius-md);border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04)}
.review-avatar{width:42px;height:42px;border-radius:50%;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,#1f2937,#0f172a);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--text)}
.review-content{flex:1}
.review-head{display:flex;align-items:center;justify-content:space-between;gap:.5rem}
.review-name{margin:0;font-weight:700}
.review-text{margin:.25rem 0 0 0;color:var(--muted)}
.review-form{display:flex;flex-direction:column;gap:.75rem;margin-top:.75rem}
.review-row{display:grid;grid-template-columns:1fr auto;gap:.5rem}
@media(max-width:900px){.review-row{grid-template-columns:1fr}}
.star-picker{display:flex;align-items:center;gap:.25rem;padding:.4rem .6rem;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.star-btn{background:transparent;border:0;color:#fbbf24;font-size:1rem;cursor:pointer}
.review-actions{display:flex;justify-content:flex-end}
</style>
