<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import { setHoliday } from './service/useAboutWork'
setHoliday()
// import axios from 'axios'
// ;(() => {
//   const holiday_session_storage = 'holiday'
//   axios.get('https://holidays-jp.github.io/api/v1/date.json').then((response) => {
//     console.log(response.data)
//     sessionStorage.setItem(holiday_session_storage, JSON.stringify(response.data))
//   })
// })()
onMounted(() => {
  console.log('mounted')

  useRouter().push({ name: 'home' })
})

const drawer = ref<boolean>(true)
</script>

<template>
  <v-app>
    <v-app-bar app fixed elevate-on-scroll>
      <v-btn class="" icon @click="drawer = !drawer">
        <v-icon>mdi-menu</v-icon>
      </v-btn>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer">
      <v-list nav dense>
        <v-list-item to="/" active-class="text-primary">
          <v-list-item-title>Home(説明)</v-list-item-title>
        </v-list-item>
        <v-list-item to="/about2" active-class="text-primary">
          <v-list-item-title>時間入力</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <RouterView />
    </v-main>
  </v-app>
</template>

<style scoped>
/* #app {
  width: 100%;
} */
</style>
