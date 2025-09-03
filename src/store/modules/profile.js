const state = () => ({
  userName: 'Friend',
  pets: [
    { id:'dog1', species:'Dog', name:'Bruno', emoji:'🐶' },
    { id:'cat1', species:'Cat', name:'Kitty', emoji:'🐱' }
  ],
  selectedPetId: 'dog1',
  location: { status:'idle', city:'Your area', coords:null },
  recentlyViewed: []
});

const mutations = {
  setSelectedPet(state, id){ state.selectedPetId = id; },
  setUserName(state, name){ state.userName = name; },
  setLocationStatus(state, s){ state.location.status = s; },
  setLocation(state, payload){ state.location = { ...state.location, ...payload }; },
  addRecentlyViewed(state, id){
    const arr = state.recentlyViewed.filter(x=>x!==id);
    arr.unshift(id);
    state.recentlyViewed = arr.slice(0,8);
  }
};

const actions = {
  selectPet({ commit }, id){ commit('setSelectedPet', id); },
  detectLocation({ commit }){
    if(!('geolocation' in navigator)) return;
    commit('setLocationStatus','locating');
    navigator.geolocation.getCurrentPosition((pos)=>{
      commit('setLocation', { status:'ok', coords: { lat: pos.coords.latitude, lng: pos.coords.longitude }, city: 'Nearby' });
    }, ()=>{
      commit('setLocationStatus','error');
    });
  },
  addRecentlyViewed({ commit }, id){ commit('addRecentlyViewed', id); }
};

const getters = {
  selectedPet: s => s.pets.find(p=>p.id===s.selectedPetId),
  pets: s => s.pets,
  greeting: (s) => `Welcome back${s.userName ? ', ' + s.userName : ''}${s.selectedPetId ? ' ' : ''}`,
  location: s => s.location,
  recentlyViewed: s => s.recentlyViewed
};

export default { namespaced:true, state, mutations, actions, getters };
