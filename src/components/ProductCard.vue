<template>
  <article class="card" @click="openDetails">
    <div class="card-media">
      <img :src="product.image" :alt="product.name" loading="lazy" />
      <button class="wish-btn" :aria-pressed="wished" @click.stop="toggleWish" aria-label="Toggle wishlist">
        <span v-if="wished">❤️</span>
        <span v-else>🤍</span>
      </button>
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ product.name }}</h3>
      <p class="card-sub">{{ product.category }}</p>
      <div v-if="product.rating" class="stars">{{ '★'.repeat(Math.round(product.rating)) }}{{ '☆'.repeat(5-Math.round(product.rating)) }} <span class="card-sub">({{ product.reviews }})</span></div>
    </div>
    <div class="card-actions">
      <span class="price">${{ product.price.toFixed(2) }}</span>
      <button class="btn-primary" @click.stop="onAdd">Add to cart</button>
    </div>
  </article>
</template>

<script>
export default {
  name:'ProductCard',
  props:{ product:{ type:Object, required:true } },
  computed:{
    wished(){
      const has = this.$store.getters['wishlist/has'];
      return typeof has === 'function' ? has(this.product.id) : false;
    }
  },
  methods:{
    onAdd(e){ if(e) e.stopPropagation(); this.$emit('add'); this.$store.dispatch('profile/addRecentlyViewed', this.product.id); },
    toggleWish(){ this.$store.dispatch('wishlist/toggleWishlist', this.product.id); },
    openDetails(){ this.$store.dispatch('ui/openProduct', this.product.id); }
  }
}
</script>
<style scoped>
.wish-btn{position:absolute;top:8px;right:8px;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:var(--text);cursor:pointer}
.wish-btn[aria-pressed="true"]{background:linear-gradient(180deg,#22c55e,#16a34a);color:#04130a;border-color:rgba(255,255,255,.08)}
</style>
