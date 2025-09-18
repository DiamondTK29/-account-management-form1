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

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: [] as Account[],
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
