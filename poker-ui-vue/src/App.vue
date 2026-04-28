<script>
import AppHeader from './components/AppHeader.vue';
import PlayerDetails from './views/PlayerDetails.vue';

export default {
  name: 'App',
  components: {
    PlayerDetails,
    AppHeader,
  }
}
</script>

<template>
  <AppHeader />
  <RouterView />
</template>
