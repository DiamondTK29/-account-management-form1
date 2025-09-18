<template>
  <v-card class="pa-4 mb-4">
    <v-row>
      <v-col cols="12" md="6">
        <v-text-field
          v-model="entry.labelString"
          label="Метка"
          :error="labelError"
          @blur="validateAndSave"
          hint="Метки разделяются знаком ;"
        ></v-text-field>
      </v-col>

      <v-col cols="12" md="6">
        <v-select
          v-model="entry.type"
          :items="['LDAP', 'Локальная']"
          label="Тип записи"
          @update:modelValue="validateAndSave"
          :error="typeError"
        ></v-select>
      </v-col>

      <v-col cols="12" md="6">
        <v-text-field
          v-model="entry.login"
          label="Логин"
          required
          :error="loginError"
          @blur="validateAndSave"
        ></v-text-field>
      </v-col>

      <v-col cols="12" md="6" v-if="entry.type === 'Локальная'">
        <v-text-field
          v-model="entry.password"
          label="Пароль"
          type="password"
          required
          :error="passwordError"
          @blur="validateAndSave"
        ></v-text-field>
      </v-col>
    </v-row>

    <v-btn color="error" class="mt-4" @click="removeAccount">
      Удалить
    </v-btn>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useAccountsStore, type Account, type AccountLabel } from '@/stores/accounts';

const props = defineProps<{
  account: Account;
}>();

const emit = defineEmits(['delete-account']);

const accountsStore = useAccountsStore();

const entry = ref({
  ...props.account,
  labelString: props.account.label.map(l => l.text).join(';'),
});

const loginError = ref(false);
const passwordError = ref(false);
const typeError = ref(false);
const labelError = ref(false);

const validateAndSave = () => {
  let isValid = true;

  if (!entry.value.login) {
    loginError.value = true;
    isValid = false;
  } else {
    loginError.value = false;
  }

  if (entry.value.type === 'Локальная' && !entry.value.password) {
    passwordError.value = true;
    isValid = false;
  } else {
    passwordError.value = false;
  }

  if (!entry.value.type) {
    typeError.value = true;
    isValid = false;
  } else {
    typeError.value = false;
  }

  if (entry.value.labelString.length > 50) {
    labelError.value = true;
    isValid = false;
  } else {
    labelError.value = false;
  }

  if (isValid) {
    const labels = entry.value.labelString
      .split(';')
      .filter(l => l.trim().length > 0)
      .map(l => ({ text: l.trim() }));

    accountsStore.updateAccount({
      ...entry.value,
      label: labels,
      password: entry.value.type === 'LDAP' ? null : entry.value.password,
    });
  }
};

const removeAccount = () => {
  emit('delete-account', entry.value.id);
};

watch(() => props.account, (newVal) => {
  entry.value = {
    ...newVal,
    labelString: newVal.label.map(l => l.text).join(';'),
  };
}, { deep: true });
</script>
