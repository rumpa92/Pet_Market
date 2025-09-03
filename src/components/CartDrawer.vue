<template>
  <div v-if="open" class="drawer-mask" role="dialog" aria-modal="true" id="cart-drawer" @click.self="close">
    <aside class="drawer">
      <header class="drawer-header">
        <h2 class="brand-title">Your Cart</h2>
        <button class="icon-btn" @click="close">Close</button>
      </header>
      <div class="drawer-body" v-if="items.length">
        <div v-for="l in items" :key="l.id" class="line">
          <div class="thumb"><img class="thumb-img" :src="l.image" :alt="l.name" /></div>
          <div class="line-info">
            <h3 class="line-title">{{ l.name }}</h3>
            <div class="qty-wrap">
              <button class="qty-btn" @click="dec(l)">−</button>
              <span>{{ l.qty }}</span>
              <button class="qty-btn" @click="inc(l)">＋</button>
              <button class="icon-btn" @click="remove(l.id)">Remove</button>
            </div>
          </div>
          <div class="line-price">${{ (l.price*l.qty).toFixed(2) }}</div>
        </div>
      </div>
      <div class="drawer-body" v-else>
        <p class="card-sub">Your cart is empty.</p>
      </div>
      <footer class="drawer-footer">
        <div class="kv"><span>Subtotal</span><span class="value">${{ subtotal.toFixed(2) }}</span></div>
        <div class="kv"><span>Tax</span><span class="value">${{ tax.toFixed(2) }}</span></div>
        <div class="kv"><span>Total</span><span class="value">${{ total.toFixed(2) }}</span></div>
        <button class="checkout" @click="proceed">Proceed to Checkout</button>
      </footer>
    </aside>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name:'CartDrawer',
  computed: {
    ...mapGetters('ui', { open: 'cartOpen' }),
    ...mapGetters('cart', ['items','subtotal','tax','total'])
  },
  methods: {
    ...mapActions('ui', ['closeCart','openCart','toggleCart','gotoCheckout']),
    ...mapActions('cart', ['removeFromCart','updateQuantity']),
    close(){ this.closeCart(); },
    proceed(){ this.gotoCheckout(); this.closeCart(); },
    remove(id){ this.removeFromCart(id); },
    inc(l){ this.updateQuantity({ id: l.id, qty: l.qty + 1 }); },
    dec(l){ this.updateQuantity({ id: l.id, qty: Math.max(1, l.qty - 1) }); }
  }
}
</script>
