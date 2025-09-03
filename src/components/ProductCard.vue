<template>
  <article class="card">
    <div class="card-media">
      <img :src="product.image" :alt="product.name" loading="lazy" />
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ product.name }}</h3>
      <p class="card-sub">{{ product.category }}</p>
    </div>
    <div class="card-actions">
      <span class="price">${{ product.price.toFixed(2) }}</span>
      <button class="btn-primary" @click="$emit('add')">Add to cart</button>
    </div>
  </article>
</template>

<script>
export default { name:'ProductCard', props:{ product:{ type:Object, required:true } } }
</script>
