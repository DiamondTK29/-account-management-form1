import { defineStore } from 'pinia';

export interface AccountLabel {
  text: string;
}

export interface Account {
  id: string;
  label: AccountLabel[];
  type: 'LDAP' | 'Локальная' | null;
  login: string;
  password: string | null;
}

// Загрузка данных из localStorage при запуске
let initialAccounts: Account[] = [];
const savedAccounts = localStorage.getItem('accounts');
if (savedAccounts) {
  initialAccounts = JSON.parse(savedAccounts);
}

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: initialAccounts,
  }),
  actions: {
    addAccount() {
      const newAccount: Account = {
        id: crypto.randomUUID(),
        label: [],
        type: null,
        login: '',
        password: null,
      };
      this.accounts.push(newAccount);
    },
    updateAccount(updatedAccount: Account) {
      const index = this.accounts.findIndex((acc) => acc.id === updatedAccount.id);
      if (index !== -1) {
        this.accounts[index] = updatedAccount;
      }
    },
    deleteAccount(id: string) {
      this.accounts = this.accounts.filter((acc) => acc.id !== id);
    },
  },
});

// Подписка на изменения состояния и сохранение в localStorage
// Вызов useAccountsStore() здесь гарантирует, что подписка будет активирована
const accountsStore = useAccountsStore();
accountsStore.$subscribe((mutation, state) => {
  localStorage.setItem('accounts', JSON.stringify(state.accounts));
}, { detached: true });
