<script>
export default {
  name: 'PlayerDetail',
  components: {
  },
  data() {
    return {
        playerAmount: '',
        startStack: '',
        levelDuration: '',
        playerWhoStarts: '',
    }
  },
  computed: {
  },
  methods: {
    whoStarts() {
        const amount = Number(this.playerAmount)

        const randomPlayer = Math.floor(Math.random() * amount + 1)

        this.playerWhoStarts = `Player${randomPlayer}`
  },
  navigateToPokerView() {
    if (!this.playerAmount || !this.startStack || !this.levelDuration || !this.playerWhoStarts) {
    alert('Fill out all inputs first')
    return
    }

    this.$router.push({
        name: 'PokerView',
        query: {
            players: this.playerAmount,
            startStack: this.startStack,
            levelDuration: this.levelDuration,
            playerWhoStarts: this.playerWhoStarts,
        }
    })
  }
},
  watch: {
  },
}
</script>

<template>
    <section>
        <h1>
            Poker App
        </h1>
        <article>
            <form @submit.prevent="navigateToPokerView">
                <div>
                    <label for="player-amount">Number of players: </label>
                    <input v-model="playerAmount" name="player-amount" type="text">
                </div>
                <div>
                    <label for="start-stack">Start stack: </label>
                    <input v-model="startStack" name="start-stack" type="text">
                </div>
                <div>
                    <label for="level-duration">Level duration: </label>
                    <input v-model="levelDuration" name="level-duration" type="text">
                </div>
            </form>
        </article>
        
        <article>
            <p>Who starts as BTN?</p>
            <button @click="whoStarts">Roll</button>
            <p>{{ playerWhoStarts }}</p> 
        </article>

        <article>
            <p>Players: <span>{{ playerAmount }}</span></p>
            <p>Start stack: <span>{{ startStack }}</span></p>
            <p>Level duration: <span>{{ levelDuration }}</span> minutes</p>
            <p>Player who starts as BTN: <span>{{ playerWhoStarts }}</span></p>
        </article>

        <button @click="navigateToPokerView">Next</button>

    </section>

</template>

<style scoped>
section {
    padding: 1rem;
    background: teal;
}

section h1 {
    display: flex;
    justify-content: center;
    font-weight: 800;
    color: rgba(10, 10, 10, 0.849);
}

article {
    margin: 1rem;
    padding: 1rem;
    background: rgb(189, 216, 216);
    border-radius: 1rem;
    box-shadow: 5px 2px 10px rgb(17, 15, 15);
}

article span {
    font-weight: 700;
}

form {
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    gap: 1rem;
}

form div {
    display: flex;
}

label {
    width: 12rem;
    font-weight: 700;
    
}

input {
    border-radius: 0.3rem;
    height: 1.5rem;
    border: solid 1px grey;
    padding-left: 2px;
    width: 4rem;
}

button {
    border-radius: 0.3rem;
    height: 1.5rem;
    border: solid 2px black;
    background: rgb(201, 115, 17);
    color: black;
    font-weight: 700;
    width: 4rem;
    height: 2rem;
    align-self: center;
}
</style>