const state = () => ({
  items: [],
  categories: ['All','Food','Toys','Accessories','Health'],
  status: 'idle'
});

const mutations = {
  setItems(state, payload){ state.items = payload; },
  setStatus(state, status){ state.status = status; }
};

const actions = {
  async loadProducts({ commit, state }){
    if(state.items.length){ return; }
    commit('setStatus','loading');
    const data = [
      { id:'p1', name:'Grain-Free Kibble', category:'Food', price:24.99, rating:4.6, reviews:128, image:'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?q=80&w=1200&auto=format&fit=crop' },
      { id:'p2', name:'Organic Cat Treats', category:'Food', price:9.99, rating:4.8, reviews:210, image:'https://images.unsplash.com/photo-1600712243349-457c5c2f1767?q=80&w=1200&auto=format&fit=crop' },
      { id:'p3', name:'Rubber Chew Toy', category:'Toys', price:12.50, rating:4.5, reviews:89, image:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop' },
      { id:'p4', name:'Cat Teaser Wand', category:'Toys', price:8.25, rating:4.7, reviews:156, image:'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format&fit=crop' },
      { id:'p5', name:'Adjustable Harness', category:'Accessories', price:19.90, rating:4.4, reviews:63, image:'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1200&auto=format&fit=crop' },
      { id:'p6', name:'Reflective Leash', category:'Accessories', price:14.75, rating:4.3, reviews:52, image:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1200&auto=format&fit=crop' },
      { id:'p7', name:'Grooming Brush', category:'Health', price:15.00, rating:4.6, reviews:77, image:'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop' },
      { id:'p8', name:'Shampoo Sensitive Skin', category:'Health', price:11.40, rating:4.2, reviews:41, image:'https://images.unsplash.com/photo-1612538498858-a0b35b7357b7?q=80&w=1200&auto=format&fit=crop' }
    ];
    await new Promise(r=>setTimeout(r,300));
    commit('setItems', data);
    commit('setStatus','idle');
  }
};

const getters = {
  allProducts: (state) => state.items,
  categories: (state) => state.categories,
  filteredProducts: (state, getters, rootState) => {
    const q = rootState.ui.searchQuery.trim().toLowerCase();
    const cat = rootState.ui.activeCategory;
    return state.items.filter(p => {
      const matchesQuery = !q || p.name.toLowerCase().includes(q);
      const matchesCat = cat === 'All' || p.category === cat;
      return matchesQuery && matchesCat;
    });
  }
};

export default { namespaced: true, state, mutations, actions, getters };
