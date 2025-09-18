import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { useAccountsStore } from './stores/accounts';

const app = createApp(App);
const pinia = createPinia();
const vuetify = createVuetify({
  components,
  directives,
});

// 1. Сначала подключаем Pinia к приложению.
app.use(pinia);

// 2. Теперь, когда Pinia активна, можно работать со Store.
const accountsStore = useAccountsStore();

// Загружаем данные из localStorage при запуске
const savedAccounts = localStorage.getItem('accounts');
if (savedAccounts) {
  accountsStore.$patch({ accounts: JSON.parse(savedAccounts) });
}

// Подписываемся на изменения и сохраняем данные
accountsStore.$subscribe((mutation, state) => {
  localStorage.setItem('accounts', JSON.stringify(state.accounts));
}, { detached: true });

// 3. Подключаем Vuetify и монтируем приложение.
app.use(vuetify);
app.mount('#app');
