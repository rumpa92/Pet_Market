const state = () => ({
  lines: [] // { id, name, price, image, qty }
});

const mutations = {
  addLine(state, line){
    const existing = state.lines.find(l => l.id === line.id);
    if(existing){ existing.qty += line.qty; } else { state.lines.push(line); }
  },
  removeLine(state, id){ state.lines = state.lines.filter(l => l.id !== id); },
  setQty(state, { id, qty }){
    const line = state.lines.find(l => l.id === id);
    if(!line) return;
    line.qty = Math.max(1, qty);
  },
  clear(state){ state.lines = []; }
};

const actions = {
  addToCart({ commit, rootState }, { id, qty = 1 }){
    const p = rootState.products.items.find(x => x.id === id);
    if(!p) return;
    commit('addLine', { id: p.id, name: p.name, price: p.price, image: p.image, qty });
  },
  removeFromCart({ commit }, id){ commit('removeLine', id); },
  updateQuantity({ commit }, payload){ commit('setQty', payload); },
  clearCart({ commit }){ commit('clear'); }
};

const getters = {
  count: (state) => state.lines.reduce((a,l)=>a+l.qty,0),
  items: (state) => state.lines,
  subtotal: (state) => state.lines.reduce((a,l)=>a + l.price * l.qty, 0),
  tax: (state, getters) => getters.subtotal * 0.07,
  total: (state, getters) => getters.subtotal + getters.tax
};

export default { namespaced: true, state, mutations, actions, getters };
