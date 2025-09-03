const state = () => ({ ids: [] });
const mutations = {
  toggle(state, id){
    if(state.ids.includes(id)) state.ids = state.ids.filter(x=>x!==id);
    else state.ids.push(id);
  }
};
const actions = {
  toggleWishlist({ commit }, id){ commit('toggle', id); }
};
const getters = {
  count: s => s.ids.length,
  has: s => id => s.ids.includes(id)
};
export default { namespaced:true, state, mutations, actions, getters };
