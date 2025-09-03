<template>
  <section aria-labelledby="checkout-title">
    <h2 id="checkout-title" class="section-title">Review & Confirm</h2>

    <div class="summary-grid">
      <div class="summary-col">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">Pet Details</h3>
            <div class="pet-card">
              <div class="pet-photo" v-if="pet && pet.photo"><img :src="pet.photo" :alt="pet.name" class="thumb-img"/></div>
              <div class="pet-info">
                <div><strong>Name:</strong> {{ pet && pet.name }}</div>
                <div><strong>Type:</strong> {{ pet && pet.species }}</div>
                <div v-if="pet && pet.breed"><strong>Breed:</strong> {{ pet.breed }}</div>
                <div v-if="pet && pet.age"><strong>Age:</strong> {{ pet.age }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-body">
            <h3 class="card-title">Delivery / Appointment</h3>
            <form class="checkout-form" @submit.prevent>
              <div class="form-row">
                <label class="visually-hidden" for="date">Date</label>
                <input id="date" type="date" class="search-field" :value="delivery.date" @input="setDelivery({ date: $event.target.value })"/>
                <label class="visually-hidden" for="time">Time</label>
                <input id="time" type="time" class="search-field" :value="delivery.time" @input="setDelivery({ time: $event.target.value })"/>
              </div>
              <label class="visually-hidden" for="addr">Address</label>
              <input id="addr" type="text" class="search-field" placeholder="Delivery address or appointment location" :value="delivery.address" @input="setDelivery({ address: $event.target.value })"/>
              <textarea class="search-field" rows="3" placeholder="Add special instructions for your pet (food preferences, grooming style, medical needs)" :value="notes" @input="updateNotes($event.target.value)"></textarea>
            </form>
          </div>
        </div>
      </div>

      <div class="summary-col">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">Items & Services</h3>
            <ul class="list">
              <li v-for="l in items" :key="l.id">{{ l.name }} × {{ l.qty }} — ${{ (l.price*l.qty).toFixed(2) }}</li>
              <li v-for="s in chosenServices" :key="'svc-'+s.id">Service: {{ s.title }}</li>
            </ul>
          </div>
        </div>
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">Pricing</h3>
            <div class="kv"><span>Subtotal</span><span class="value">${{ subtotal.toFixed(2) }}</span></div>
            <div class="kv"><span>Tax</span><span class="value">${{ tax.toFixed(2) }}</span></div>
            <div class="kv"><span>Discount</span><span class="value">-${{ discount.toFixed(2) }}</span></div>
            <div class="kv total"><span>Total</span><span class="value">${{ Math.max(0, (subtotal + tax - discount)).toFixed(2) }}</span></div>
          </div>
        </div>
        <div class="assurance">Your pet’s happiness is our priority ❤️</div>
        <div class="actions">
          <button class="icon-btn" @click="edit">Edit</button>
          <button class="checkout" @click="pay">Proceed to Payment</button>
        </div>
        <div class="badges" aria-label="Secure payment options">
          <span class="badge-pill">🔒 Secure</span>
          <span class="badge-pill">Visa</span>
          <span class="badge-pill">Mastercard</span>
          <span class="badge-pill">Amex</span>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters, mapActions } from 'vuex';
export default {
  name:'CheckoutSummary',
  computed:{
    ...mapGetters('cart', ['items','subtotal','tax','total']),
    ...mapGetters('ui', { delivery:'delivery', notes:'notes', discount:'discount', selectedServices:'selectedServices' }),
    pet(){ return this.$store.getters['profile/selectedPet']; },
    chosenServices(){
      const ids = new Set(this.selectedServices);
      const all = this.$store.getters['content/services'];
      return all.filter(s=>ids.has(s.id));
    }
  },
  methods:{
    ...mapActions('ui', ['gotoHome','updateDelivery','updateNotes']),
    setDelivery(payload){ this.updateDelivery(payload); },
    edit(){ this.gotoHome(); },
    pay(){ alert('Proceeding to payment'); }
  }
}
</script>
<style scoped>
.summary-grid{display:grid;grid-template-columns:2fr 1fr;gap:var(--space-xl)}
@media(max-width:900px){.summary-grid{grid-template-columns:1fr}}
.summary-col{display:flex;flex-direction:column;gap:var(--space-xl)}
.pet-card{display:flex;align-items:center;gap:var(--space-lg)}
.pet-photo{width:96px;height:96px;border-radius:999px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.06)}
.list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.35rem}
.kv{display:flex;align-items:center;justify-content:space-between;color:var(--muted)}
.kv.total{color:var(--text);font-weight:800}
.actions{display:flex;gap:var(--space-md);margin-top:var(--space-md)}
.badges{display:flex;gap:.5rem;margin-top:.5rem;flex-wrap:wrap}
.badge-pill{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:.25rem .5rem}
.assurance{margin-top:.5rem;color:var(--muted)}
.checkout-form{display:flex;flex-direction:column;gap:.5rem}
</style>
