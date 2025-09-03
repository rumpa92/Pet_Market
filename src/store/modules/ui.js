const state = () => ({
  cartOpen: false,
  searchQuery: '',
  activeCategory: 'All',
  view: 'home',
  delivery: { date: '', time: '', address: '' },
  notes: '',
  discount: 0,
  selectedServices: [],
  productOpen: false,
  activeProductId: null
});

const mutations = {
  setCartOpen(state, v){ state.cartOpen = v; },
  setSearchQuery(state, v){ state.searchQuery = v; },
  setActiveCategory(state, v){ state.activeCategory = v; },
  setView(state, v){ state.view = v; },
  setDelivery(state, payload){ state.delivery = { ...state.delivery, ...payload }; },
  setNotes(state, v){ state.notes = v; },
  setDiscount(state, v){ state.discount = Math.max(0, Number(v) || 0); },
  setSelectedServices(state, arr){ state.selectedServices = Array.isArray(arr) ? arr : []; },
  setProductOpen(state, v){ state.productOpen = v; },
  setActiveProductId(state, id){ state.activeProductId = id; }
};

const actions = {
  openCart({ commit }){ commit('setCartOpen', true); },
  closeCart({ commit }){ commit('setCartOpen', false); },
  toggleCart({ commit, state }){ commit('setCartOpen', !state.cartOpen); },
  updateSearchQuery({ commit }, v){ commit('setSearchQuery', v); },
  selectCategory({ commit }, v){ commit('setActiveCategory', v); },
  gotoCheckout({ commit }){ commit('setView','checkout'); },
  gotoHome({ commit }){ commit('setView','home'); },
  updateDelivery({ commit }, payload){ commit('setDelivery', payload); },
  updateNotes({ commit }, v){ commit('setNotes', v); },
  updateDiscount({ commit }, v){ commit('setDiscount', v); },
  updateSelectedServices({ commit }, arr){ commit('setSelectedServices', arr); },
  openProduct({ commit }, id){ commit('setActiveProductId', id); commit('setProductOpen', true); },
  closeProduct({ commit }){ commit('setProductOpen', false); commit('setActiveProductId', null); }
};

const getters = {
  cartOpen: (state) => state.cartOpen,
  searchQuery: (state) => state.searchQuery,
  activeCategory: (state) => state.activeCategory,
  view: s => s.view,
  delivery: s => s.delivery,
  notes: s => s.notes,
  discount: s => s.discount,
  selectedServices: s => s.selectedServices,
  productOpen: s => s.productOpen,
  activeProductId: s => s.activeProductId
};

export default { namespaced: true, state, mutations, actions, getters };
