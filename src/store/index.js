import Vue from 'vue';
import Vuex from 'vuex';
import products from './modules/products';
import cart from './modules/cart';
import ui from './modules/ui';
import content from './modules/content';
import wishlist from './modules/wishlist';
import profile from './modules/profile';

Vue.use(Vuex);

export default new Vuex.Store({
  modules: { products, cart, ui, content, wishlist, profile },
  strict: process.env.NODE_ENV !== 'production'
});
