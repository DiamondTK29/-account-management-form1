<template>
  <v-container>
    <v-card class="pa-6">
      <v-card-title class="d-flex justify-space-between align-center mb-4">
        <span class="text-h5">Учетные записи</span>
        <v-btn
          color="primary"
          @click="addAccount"
          prepend-icon="mdi-plus"
        >
          Добавить учетную запись
        </v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <p class="text-subtitle-2 mt-4 mb-4">
        Подсказка: В поле "Метка" можно вводить несколько меток, разделяя их знаком ";".
      </p>

      <div v-if="accountsStore.accounts.length">
        <AccountEntry
          v-for="account in accountsStore.accounts"
          :key="account.id"
          :account="account"
          @delete-account="deleteAccount"
        />
      </div>
      <v-alert v-else type="info" class="mt-4">
        Учетные записи пока не добавлены.
      </v-alert>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { useAccountsStore } from '@/stores/accounts';
import AccountEntry from './AccountEntry.vue';

const accountsStore = useAccountsStore();

const addAccount = () => {
  accountsStore.addAccount();
};

const deleteAccount = (id: string) => {
  accountsStore.deleteAccount(id);
};
</script>
