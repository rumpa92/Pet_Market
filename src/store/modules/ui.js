const state = () => ({
  cartOpen: false,
  searchQuery: '',
  activeCategory: 'All'
});

const mutations = {
  setCartOpen(state, v){ state.cartOpen = v; },
  setSearchQuery(state, v){ state.searchQuery = v; },
  setActiveCategory(state, v){ state.activeCategory = v; }
};

const actions = {
  openCart({ commit }){ commit('setCartOpen', true); },
  closeCart({ commit }){ commit('setCartOpen', false); },
  toggleCart({ commit, state }){ commit('setCartOpen', !state.cartOpen); },
  updateSearchQuery({ commit }, v){ commit('setSearchQuery', v); },
  selectCategory({ commit }, v){ commit('setActiveCategory', v); }
};

const getters = {
  cartOpen: (state) => state.cartOpen,
  searchQuery: (state) => state.searchQuery,
  activeCategory: (state) => state.activeCategory
};

export default { namespaced: true, state, mutations, actions, getters };
