const state = () => ({
  heroSlides: [
    {
      title: 'Deals of the Day',
      subtitle: 'Save on food, grooming, toys and more.',
      media: { type:'image', src:'https://images.unsplash.com/photo-1546238232-20216dec9f18?q=80&w=1600&auto=format&fit=crop' },
      ctas: [ { id:'shop', label:'Shop Now' } ]
    },
    {
      title: 'Book Vet or Grooming Services Online',
      subtitle: 'Trusted professionals, at your convenience.',
      media: { type:'image', src:'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1600&auto=format&fit=crop' },
      ctas: [ { id:'service', label:'Book Service' } ]
    },
    {
      title: 'Adoption Spotlight',
      subtitle: 'Give a loving home to a pet near you.',
      media: { type:'image', src:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1600&auto=format&fit=crop' },
      ctas: [ { id:'adopt', label:'Adopt' } ]
    }
  ],
  heroIndex: 0,
  categories: [
    { id:'dog', name:'Dog Care', emoji:'🐶', image:'https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1200&auto=format&fit=crop' },
    { id:'cat', name:'Cat Care', emoji:'🐱', image:'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format&fit=crop' },
    { id:'bird', name:'Birds', emoji:'🐦', image:'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop' },
    { id:'fish', name:'Fish & Aquatic', emoji:'🐠', image:'https://images.unsplash.com/photo-1524704654690-b56dc8e1a4d5?q=80&w=1200&auto=format&fit=crop' },
    { id:'small', name:'Small Pets', emoji:'🐇', image:'https://images.unsplash.com/photo-1543862470-311b9d0b6006?q=80&w=1200&auto=format&fit=crop' },
    { id:'reptile', name:'Reptile', emoji:'🦎', image:'' }
  ],
  collections: [
    { id:'food', title:'Pet Food Deals', subtitle:'Healthy Meals for Happy Pets', filter:{ category:'Food' } },
    { id:'toys', title:'Best-Selling Toys', subtitle:'Interactive & durable toys', filter:{ category:'Toys' } },
    { id:'seasonal', title:'Seasonal Care', subtitle:'Grooming kits, flea/tick solutions', filter:{ category:'Health' } }
  ],
  popularCategories: [
    { id:'food', name:'Pet Food', emoji:'🍖', image:'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?q=80&w=800&auto=format&fit=crop' },
    { id:'toys', name:'Toys', emoji:'🎾', image:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800&auto=format&fit=crop' },
    { id:'beds', name:'Beds', emoji:'🛏', image:'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800&auto=format&fit=crop' },
    { id:'travel', name:'Carriers & Travel Bags', emoji:'👜', image:'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=800&auto=format&fit=crop' },
    { id:'grooming', name:'Grooming Tools', emoji:'✂️', image:'https://images.unsplash.com/photo-1612538498858-a0b35b7357b7?q=80&w=800&auto=format&fit=crop' },
    { id:'flea', name:'Flea & Tick Care', emoji:'🐾', image:'https://images.unsplash.com/photo-1612538498858-a0b35b7357b7?q=80&w=800&auto=format&fit=crop' },
    { id:'collars', name:'Collars & Leashes', emoji:'🦴', image:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=800&auto=format&fit=crop' }
  ],
  services: [
    { id:'vet', title:'Vet Consultation', desc:'Certified vets, online & in-clinic' },
    { id:'groom', title:'Grooming at Home', desc:'Spa care, right at your door' },
    { id:'train', title:'Pet Training', desc:'Obedience & socialization' },
    { id:'board', title:'Pet Boarding', desc:'Safe & comfortable stays' }
  ],
  adoption: {
    index: 0,
    pets: [
      { id:'a1', name:'Buddy', kind:'Dog', image:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop' },
      { id:'a2', name:'Mittens', kind:'Cat', image:'https://images.unsplash.com/photo-1547955922-26be8f1f3c86?q=80&w=1200&auto=format&fit=crop' },
      { id:'a3', name:'Sunny', kind:'Bird', image:'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop' }
    ]
  },
  blog: [
    { id:'b1', title:'How to Choose the Right Food', excerpt:'Match nutrition to your pet’s age and lifestyle.' },
    { id:'b2', title:'Training Basics', excerpt:'Build trust and good habits with consistency.' },
    { id:'b3', title:'Grooming Hacks', excerpt:'Keep coats shiny and nails trim with ease.' }
  ],
  banner: { text: 'Join Pet Lovers Club – Get Rewards & Exclusive Discounts.', cta: 'Sign Up Free' },
  topBanner: { text: 'Free 2-day shipping on orders over $49 • 24/7 Vet Chat', visible: true },
  reviews: [
    { id:'r1', stars:5, text:'Fantastic quality and fast delivery!', author:'Priya & Bruno' },
    { id:'r2', stars:4, text:'Great selection for my cat Kitty.', author:'Rahul & Kitty' },
    { id:'r3', stars:5, text:'Booking grooming was seamless.', author:'Aisha' }
  ]
});

const mutations = {
  setTopBannerVisible(state, v){ state.topBanner.visible = v; },
  setAdoptionIndex(state, idx){
    const len = state.adoption.pets.length;
    state.adoption.index = ((idx % len) + len) % len;
  },
  setHeroIndex(state, idx){
    const len = state.heroSlides.length;
    state.heroIndex = ((idx % len) + len) % len;
  },
  addReview(state, review){ state.reviews.push(review); }
};

const actions = {
  dismissTopBanner({ commit }){ commit('setTopBannerVisible', false); },
  nextAdoption({ commit, state }){ commit('setAdoptionIndex', state.adoption.index + 1); },
  prevAdoption({ commit, state }){ commit('setAdoptionIndex', state.adoption.index - 1); },
  nextHero({ commit, state }){ commit('setHeroIndex', state.heroIndex + 1); },
  prevHero({ commit, state }){ commit('setHeroIndex', state.heroIndex - 1); },
  addReview({ commit }, review){ commit('addReview', review); }
};

const getters = {
  heroSlides: s => s.heroSlides,
  heroIndex: s => s.heroIndex,
  shopByPet: s => s.categories,
  collections: s => s.collections,
  services: s => s.services,
  adoptionPets: s => s.adoption.pets,
  adoptionIndex: s => s.adoption.index,
  blog: s => s.blog,
  loyaltyBanner: s => s.banner,
  topBanner: s => s.topBanner,
  popularCategories: s => s.popularCategories,
  reviews: s => s.reviews
};

export default { namespaced: true, state, mutations, actions, getters };
