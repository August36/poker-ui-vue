<script>
export default {
  name: 'AppHeader',
  components: {
  },
  data() {
    return {
        homeLink: '/',
    }
  },
  computed: {
  },
  methods: {
  },
  watch: {
  },
}
</script>

<template>
    <nav>
        <a :href="homeLink">MyPokerApp</a>
    </nav>
</template>

<style scoped>
nav {
    display: flex;
    justify-content: center;

    height: 3rem;
    background: rgba(1, 2, 10, 0.952);
}

nav a {
    margin: 1rem;
    text-decoration: none;
    color: black;
    font-weight: 700;
    color: whitesmoke;
}
</style>