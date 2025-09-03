<template>
  <div v-if="open && product" class="pd-mask" role="dialog" aria-modal="true">
    <aside class="pd-panel">
      <header class="pd-header">
        <h2 class="brand-title">{{ product.name }}</h2>
        <button class="icon-btn" @click="close">Close</button>
      </header>
      <div class="pd-body">
        <div class="pd-grid">
          <div class="pd-media">
            <div class="pd-image" @pointerdown="startSwipe" @pointerup="endSwipe">
              <img :src="currentImage" :alt="product.name" class="pd-img" />
            </div>
            <div class="pd-thumbs">
              <button v-for="(img,i) in gallery" :key="i" class="pd-thumb" :aria-pressed="i===index" @click="go(i)">
                <img :src="img" :alt="product.name + ' image ' + (i+1)" />
              </button>
              <button class="pd-360" @click="spin">360°</button>
            </div>
          </div>

          <div class="pd-info">
            <p class="card-sub">For: {{ product.category }}</p>
            <div class="stars">{{ '★'.repeat(Math.round(product.rating||0)) }}{{ '☆'.repeat(5-Math.round(product.rating||0)) }} <span class="card-sub">({{ reviewsCount }})</span></div>

            <div class="pd-price">
              <span class="pd-final">${{ product.price.toFixed(2) }}</span>
              <span v-if="product.msrp" class="pd-msrp">${{ product.msrp.toFixed(2) }}</span>
              <span v-if="product.discount" class="pd-offer">{{ Math.round(product.discount*100) }}% OFF</span>
            </div>

            <div v-if="product.variants" class="pd-variants">
              <div v-for="(opts,name) in product.variants" :key="name" class="pd-variant">
                <div class="pd-variant-name">{{ name }}</div>
                <div class="pd-variant-options">
                  <button v-for="opt in opts" :key="opt" class="pill" :aria-pressed="isSelected(name,opt)" @click="selectVariant(name,opt)">{{ opt }}</button>
                </div>
              </div>
            </div>

            <div class="qty-wrap">
              <button class="qty-btn" @click="dec">−</button>
              <span>{{ qty }}</span>
              <button class="qty-btn" @click="inc">＋</button>
            </div>

            <div class="pd-cta">
              <button class="btn-primary" @click="add">Add to Cart</button>
              <button class="icon-btn" @click="buyNow">Buy Now</button>
            </div>

            <div class="pd-badges">
              <span class="badge-pill">🔒 Secure checkout</span>
              <span class="badge-pill">🩺 Vet-approved</span>
              <span class="badge-pill">🌿 Eco-friendly</span>
              <span v-if="product.freeShipping" class="badge-pill">🚚 Free shipping</span>
            </div>

            <div v-if="product.features && product.features.length" class="pd-section">
              <h3 class="card-title">Key Features</h3>
              <ul class="list"><li v-for="(f,i) in product.features" :key="i">{{ f }}</li></ul>
            </div>
            <div v-if="product.care && product.care.length" class="pd-section">
              <h3 class="card-title">Care Instructions</h3>
              <ul class="list"><li v-for="(c,i) in product.care" :key="i">{{ c }}</li></ul>
            </div>

            <div class="pd-delivery card-sub">Estimated delivery: {{ eta }}.</div>
          </div>
        </div>

        <div class="pd-related" v-if="related.length">
          <h3 class="card-title">You May Also Like</h3>
          <div class="grid">
            <ProductCard v-for="p in related" :key="p.id" :product="p" @add="addVia(p.id)" />
          </div>
        </div>

        <div class="pd-reviews">
          <div class="review-toolbar">
            <h3 class="card-title">Customer Reviews</h3>
            <button class="btn-primary" type="button" @click="showReviewForm = !showReviewForm">Write a Review</button>
          </div>

          <div class="review-stats">
            <div class="review-stat">
              <p class="stat-label">Total Reviews</p>
              <div class="stat-value">{{ reviewsCount }}</div>
            </div>
            <div class="review-stat">
              <p class="stat-label">Average Rating</p>
              <div class="stat-value">{{ averageRating.toFixed(1) }}</div>
              <div class="stars">{{ '★'.repeat(Math.round(averageRating)) }}{{ '☆'.repeat(5-Math.round(averageRating)) }}</div>
            </div>
          </div>

          <ul class="review-list">
            <li v-for="(r,i) in userReviews" :key="i" class="review-card">
              <div class="review-avatar">
                <img v-if="r.photo" :src="r.photo" :alt="r.name" />
                <span v-else>{{ initial(r.name) }}</span>
              </div>
              <div class="review-content">
                <div class="review-head">
                  <p class="review-name">{{ r.name }}</p>
                  <div class="review-meta">
                    <span class="stars">{{ '★'.repeat(r.stars) }}{{ '☆'.repeat(5-r.stars) }}</span>
                    <span v-if="r.date">· {{ formatDate(r.date) }}</span>
                  </div>
                </div>
                <p class="review-text">“{{ r.text }}”</p>
              </div>
            </li>
          </ul>

          <form v-if="showReviewForm" class="review-form" @submit.prevent="submitReview">
            <div class="review-row">
              <input class="search-field" placeholder="Your name" v-model="form.name" required />
              <div class="star-picker" role="radiogroup" aria-label="Rating">
                <button v-for="n in 5" :key="n" type="button" class="star-btn" :aria-pressed="form.stars===n" @click="setStars(n)">{{ n <= form.stars ? '★' : '☆' }}</button>
              </div>
              <input class="search-field" placeholder="Photo URL (optional)" v-model="form.photo" />
            </div>
            <div class="review-row">
              <textarea class="search-field" rows="3" placeholder="Write a review" v-model="form.text" required></textarea>
              <div v-if="form.photo" class="review-preview"><img :src="form.photo" alt="Preview" class="thumb-img"/></div>
            </div>
            <div class="review-actions">
              <button class="btn-primary" type="submit">Submit Review</button>
            </div>
          </form>
        </div>
      </div>
    </aside>
  </div>
</template>
<script>
import ProductCard from './ProductCard.vue';
export default {
  name:'ProductDetails',
  components:{ ProductCard },
  data(){ return { index:0, spinning:false, startX:0, qty:1, selections:{}, showReviewForm:false, form:{ name:'', stars:5, text:'', photo:'' } } },
  computed:{
    open(){ return this.$store.getters['ui/productOpen']; },
    id(){ return this.$store.getters['ui/activeProductId']; },
    product(){ return this.$store.getters['products/allProducts'].find(p=>p.id===this.id); },
    gallery(){ return (this.product && this.product.gallery) ? this.product.gallery : [this.product?.image]; },
    currentImage(){ return this.gallery[this.index] || this.gallery[0]; },
    eta(){ const d=new Date(); d.setDate(d.getDate()+2); return d.toDateString(); },
    userReviews(){ return this.$store.getters['products/userReviews'](this.id); },
    reviewsCount(){ return (this.product?.reviews||0) + this.userReviews.length; },
    averageRating(){
      const baseCount = this.product?.reviews || 0;
      const baseAvg = this.product?.rating || 0;
      const userCount = this.userReviews.length;
      const userTotal = this.userReviews.reduce((s,r)=>s + Number(r.stars||0), 0);
      const totalCount = baseCount + userCount;
      if(!totalCount) return 0;
      return (baseAvg * baseCount + userTotal) / totalCount;
    },
    related(){
      const all = this.$store.getters['products/allProducts'];
      if(!this.product) return [];
      return all.filter(p=>p.category===this.product.category && p.id!==this.product.id).slice(0,4);
    }
  },
  methods:{
    close(){ this.$store.dispatch('ui/closeProduct'); },
    go(i){ this.index = i; },
    spin(){ this.index = (this.index+1)%this.gallery.length; },
    startSwipe(e){ this.startX = e.clientX; },
    endSwipe(e){ if(this.startX && Math.abs(e.clientX-this.startX)>30){ this.index = e.clientX<this.startX ? Math.min(this.index+1,this.gallery.length-1) : Math.max(this.index-1,0); } this.startX=0; },
    isSelected(name,opt){ return this.selections[name]===opt; },
    selectVariant(name,opt){ this.$set(this.selections, name, opt); },
    inc(){ this.qty++; },
    dec(){ this.qty = Math.max(1, this.qty-1); },
    add(){ if(this.product) this.$store.dispatch('cart/addToCart', { id:this.product.id, qty:this.qty }); },
    buyNow(){ this.add(); this.$store.dispatch('ui/gotoCheckout'); },
    addVia(id){ this.$store.dispatch('cart/addToCart', { id, qty:1 }); },
    submitReview(){ if(!this.id) return; const review = { ...this.form, date:new Date().toISOString() }; this.$store.dispatch('products/addReview', { id:this.id, review }); this.form={ name:'', stars:5, text:'', photo:'' }; this.showReviewForm=false; },
    setStars(n){ this.form.stars = n; },
    initial(name){ return (name||'?').trim().charAt(0).toUpperCase(); },
    formatDate(d){ try{ return new Date(d).toLocaleDateString(); } catch(e){ return ''; } }
  }
}
</script>
<style scoped>
.pd-mask{position:fixed;inset:0;background:rgba(2,6,14,.6);backdrop-filter:blur(2px);display:flex;justify-content:center;align-items:center;z-index:70}
.pd-panel{width:min(1100px,100%);max-height:95vh;overflow:auto;background:linear-gradient(180deg,#0b0f1a,#0b1020);border:1px solid rgba(255,255,255,.06);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);display:flex;flex-direction:column}
.pd-header{display:flex;align-items:center;justify-content:space-between;padding:var(--space-xl);border-bottom:1px solid rgba(255,255,255,.06)}
.pd-body{padding:var(--space-xl);display:flex;flex-direction:column;gap:var(--space-xl)}
.pd-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:var(--space-xl)}
@media(max-width:900px){.pd-grid{grid-template-columns:1fr}}
.pd-media{display:flex;flex-direction:column;gap:var(--space-md)}
.pd-image{border-radius:var(--radius-md);overflow:hidden;border:1px solid rgba(255,255,255,.06);background:#0c1326}
.pd-img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s}
.pd-img:hover{transform:scale(1.02)}
.pd-thumbs{display:flex;gap:.5rem;flex-wrap:wrap}
.pd-thumb{width:64px;height:64px;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.06)}
.pd-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.pd-360{padding:.4rem .6rem;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:var(--text)}
.pd-info{display:flex;flex-direction:column;gap:.75rem}
.pd-price{display:flex;align-items:center;gap:.5rem}
.pd-final{font-weight:900}
.pd-msrp{text-decoration:line-through;color:var(--muted)}
.pd-offer{background:rgba(34,197,94,.15);border:1px solid rgba(34,197,94,.35);padding:.1rem .4rem;border-radius:6px}
.pd-variants{display:flex;flex-direction:column;gap:.5rem}
.pd-variant-name{font-weight:700}
.pd-variant-options{display:flex;gap:.35rem;flex-wrap:wrap}
.pd-cta{display:flex;gap:.5rem;flex-wrap:wrap}
.pd-badges{display:flex;gap:.5rem;flex-wrap:wrap}
.pd-section{margin-top:.5rem}
.pd-related{margin-top:var(--space-xl)}
.review-form{display:flex;flex-direction:column;gap:.75rem}
.review-row{display:grid;grid-template-columns:1fr auto 1fr;gap:.5rem}
@media(max-width:900px){.review-row{grid-template-columns:1fr}}
.star-picker{display:flex;align-items:center;gap:.25rem;padding:.4rem .6rem;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.star-btn{background:transparent;border:0;color:#fbbf24;font-size:1rem;cursor:pointer}
.review-preview{width:96px;height:96px;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.06)}
.review-actions{display:flex;justify-content:flex-end}
.review-toolbar{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;margin-bottom:.5rem}
.review-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.5rem 0 1rem}
.review-stat{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:var(--radius-md);padding:.75rem}
.stat-label{margin:0 0 .25rem 0;color:var(--muted)}
.stat-value{font-weight:900;font-size:1.25rem}
.review-list{list-style:none;margin:0 0 1rem 0;padding:0;display:flex;flex-direction:column;gap:.75rem}
.review-card{display:flex;gap:.75rem;padding:.75rem;border-radius:var(--radius-md);border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04)}
.review-avatar{width:42px;height:42px;border-radius:50%;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,#1f2937,#0f172a);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--text)}
.review-avatar img{width:100%;height:100%;object-fit:cover;display:block}
.review-content{flex:1}
.review-head{display:flex;align-items:center;justify-content:space-between;gap:.5rem}
.review-name{margin:0;font-weight:700}
.review-meta{display:flex;align-items:center;gap:.5rem;color:var(--muted)}
.review-text{margin:.25rem 0 0 0}
@media(max-width:900px){.review-stats{grid-template-columns:1fr}}
</style>
