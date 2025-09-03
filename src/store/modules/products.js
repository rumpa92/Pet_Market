const state = () => ({
  items: [],
  categories: ['All','Food','Toys','Accessories','Health'],
  status: 'idle',
  userReviews: {}
});

const mutations = {
  setItems(state, payload){ state.items = payload; },
  setStatus(state, status){ state.status = status; },
  addUserReview(state, { id, review }){
    if(!state.userReviews[id]) state.userReviews[id] = [];
    state.userReviews[id].push(review);
  }
};

const actions = {
  async loadProducts({ commit, state }){
    if(state.items.length){ return; }
    commit('setStatus','loading');
    const data = [
      { id:'p1', name:'Grain-Free Kibble', category:'Food', price:24.99, msrp:29.99, discount:0.17, rating:4.6, reviews:128, freeShipping:true,
        image:'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?q=80&w=1600&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1558944351-9e7f0d9c5a5b?q=80&w=1600&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ weight:['1kg','5kg','10kg'], flavor:['Chicken','Salmon','Beef'] },
        features:['High-protein formula','Grain-free','Omega-3 for coat health'],
        care:['Feeding guide: 1 cup per 5kg weight','Store in a cool, dry place']
      },
      { id:'p2', name:'Organic Cat Treats', category:'Food', price:9.99, msrp:12.99, discount:0.23, rating:4.8, reviews:210, freeShipping:false,
        image:'https://images.unsplash.com/photo-1600712243349-457c5c2f1767?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1600712243349-457c5c2f1767?q=80&w=1600&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ flavor:['Chicken','Tuna','Turkey'] },
        features:['100% organic ingredients','No artificial colors'],
        care:['Feeding guide: 5-10 treats per day']
      },
      { id:'p3', name:'Rubber Chew Toy', category:'Toys', price:12.50, msrp:15.00, discount:0.17, rating:4.5, reviews:89, freeShipping:false,
        image:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1600&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ size:['S','M','L'], color:['Red','Blue','Green'] },
        features:['Durable rubber','Safe non-toxic material'],
        care:['Hand wash with mild soap']
      },
      { id:'p4', name:'Cat Teaser Wand', category:'Toys', price:8.25, msrp:9.99, discount:0.17, rating:4.7, reviews:156, freeShipping:false,
        image:'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ color:['Blue','Pink'] },
        features:['Interactive play','Feather teaser'],
        care:['Supervise playtime']
      },
      { id:'p5', name:'Adjustable Harness', category:'Accessories', price:19.90, msrp:24.99, discount:0.20, rating:4.4, reviews:63, freeShipping:false,
        image:'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ size:['XS','S','M','L'], color:['Black','Red'] },
        features:['Breathable mesh','Reflective strips'],
        care:['Hand wash, air dry']
      },
      { id:'p6', name:'Reflective Leash', category:'Accessories', price:14.75, msrp:18.99, discount:0.22, rating:4.3, reviews:52, freeShipping:false,
        image:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ size:['S','M','L'] },
        features:['Reflective stitching','Comfort handle'],
        care:['Wipe clean']
      },
      { id:'p7', name:'Grooming Brush', category:'Health', price:15.00, msrp:19.00, discount:0.21, rating:4.6, reviews:77, freeShipping:false,
        image:'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ size:['S','M'] },
        features:['Soft bristles','Gentle de-shedding'],
        care:['Rinse after use']
      },
      { id:'p8', name:'Shampoo Sensitive Skin', category:'Health', price:11.40, msrp:14.50, discount:0.21, rating:4.2, reviews:41, freeShipping:false,
        image:'https://images.unsplash.com/photo-1612538498858-a0b35b7357b7?q=80&w=1200&auto=format&fit=crop',
        gallery:[
          'https://images.unsplash.com/photo-1612538498858-a0b35b7357b7?q=80&w=1600&auto=format&fit=crop'
        ],
        variants:{ size:['250ml','500ml'] },
        features:['Hypoallergenic','Soothing formula'],
        care:['Avoid eye contact']
      }
    ];
    await new Promise(r=>setTimeout(r,300));
    commit('setItems', data);
    commit('setStatus','idle');
  },
  addReview({ commit }, payload){ commit('addUserReview', payload); }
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
  },
  userReviews: (state) => (id) => state.userReviews[id] || []
};

export default { namespaced: true, state, mutations, actions, getters };
