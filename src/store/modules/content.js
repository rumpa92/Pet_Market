const state = () => ({
  hero: {
    title: 'Everything Your Pet Needs, All in One Place.',
    subtitle: 'Quality supplies, trusted services, and loving adoptions — all tailored for your best friend.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=1600&auto=format&fit=crop'
    },
    ctas: [
      { id: 'shop', label: 'Shop Now' },
      { id: 'service', label: 'Book a Service' },
      { id: 'adopt', label: 'Adopt a Pet' }
    ]
  },
  categories: [
    { id:'dog', name:'Dog Care', emoji:'🐶', image:'https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1200&auto=format&fit=crop' },
    { id:'cat', name:'Cat Care', emoji:'🐱', image:'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format&fit=crop' },
    { id:'bird', name:'Birds', emoji:'🐦', image:'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop' },
    { id:'fish', name:'Fish & Aquatic', emoji:'🐠', image:'https://images.unsplash.com/photo-1524704654690-b56dc8e1a4d5?q=80&w=1200&auto=format&fit=crop' },
    { id:'small', name:'Small Pets', emoji:'🐇', image:'https://images.unsplash.com/photo-1543862470-311b9d0b6006?q=80&w=1200&auto=format&fit=crop' }
  ],
  collections: [
    { id:'food', title:'Pet Food Deals', subtitle:'Healthy Meals for Happy Pets', filter:{ category:'Food' } },
    { id:'toys', title:'Best-Selling Toys', subtitle:'Interactive & durable toys', filter:{ category:'Toys' } },
    { id:'seasonal', title:'Seasonal Care', subtitle:'Grooming kits, flea/tick solutions', filter:{ category:'Health' } }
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
  topBanner: { text: 'Free 2-day shipping on orders over $49 • 24/7 Vet Chat', visible: true }
});

const mutations = {
  setTopBannerVisible(state, v){ state.topBanner.visible = v; },
  setAdoptionIndex(state, idx){
    const len = state.adoption.pets.length;
    state.adoption.index = ((idx % len) + len) % len;
  }
};

const actions = {
  dismissTopBanner({ commit }){ commit('setTopBannerVisible', false); },
  nextAdoption({ commit, state }){ commit('setAdoptionIndex', state.adoption.index + 1); },
  prevAdoption({ commit, state }){ commit('setAdoptionIndex', state.adoption.index - 1); }
};

const getters = {
  hero: s => s.hero,
  shopByPet: s => s.categories,
  collections: s => s.collections,
  services: s => s.services,
  adoptionPets: s => s.adoption.pets,
  adoptionIndex: s => s.adoption.index,
  blog: s => s.blog,
  loyaltyBanner: s => s.banner,
  topBanner: s => s.topBanner
};

export default { namespaced: true, state, mutations, actions, getters };
