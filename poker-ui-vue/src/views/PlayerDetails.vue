<script>
export default {
  name: 'PlayerDetail',
  components: {
  },
  data() {
    return {
        // opretter data properties (det er ikke variabler) der skal udfyldes af brugeren
        playerAmount: '',
        startStack: '',
        levelDuration: '',
        playerWhoStarts: '',
        buyin: '',
    }
  },
  computed: {
    // en computed property, der tager værdierne fra playerAmount og buyin og konvertere dem til number og derefter finder den totale pot
    // Vi bruger en computed property, da den kaldes hver gang dens dependencies opdateres - i dette tilfælde .thisplayerAmount eller this.buyin
    // Computed properties i Vue er cachede og genberegnes kun, når deres reaktive dependencies ændrer sig.
    totalPot() {
        return Number(this.playerAmount) * Number(this.buyin)
    },
    // Min version lavet uden AI:
    // calcPayouts() {
    //     const players = Number(this.playerAmount)

    //     if(players <= 4) {
    //         return `1 place: ${this.totalPot} DKK`
    //     } else if(players <= 6 ) {
    //         return `1 place: ${this.totalPot / 100 * 75} DKK 2 place: ${this.totalPot / 100 * 25} DKK`
    //     }
    // }
    // Bedre version:
    calcPayouts() {
        const players = Number(this.playerAmount)

        let payoutPercentages = []

        if (players <= 4) {
        payoutPercentages = [100]
        } else if (players <= 6) {
        payoutPercentages = [70, 30]
        } else if (players <= 9) {
        payoutPercentages = [50, 30, 20]
        } else if (players <= 18) {
        payoutPercentages = [45, 30, 15, 10]
        } else {
        payoutPercentages = [40, 25, 15, 10, 6, 4]
        }

        return payoutPercentages
        .map((percent, index) => {
            const amount = this.totalPot * (percent / 100)
            return `${index + 1}. place: ${amount} DKK`
        })
        .join(' | ')
    }
  },
  methods: {
    whoStarts() {
        const amount = Number(this.playerAmount)

        const randomPlayer = Math.floor(Math.random() * amount + 1)

        this.playerWhoStarts = `Player${randomPlayer}`
  },
  navigateToPokerView() {
    if (!this.playerAmount || !this.startStack || !this.levelDuration || !this.playerWhoStarts || !this.buyin) {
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
            buyin: this.buyin,
            // totalpot er en computed property
            // computed propertys opdateres så snart en værdi ændres
            // Kan bruges med interpolation osv. ligesom normale data properties
            totalPot: this.totalPot,
            payOuts: this.calcPayouts,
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
                    <input id="player-amount" v-model="playerAmount" name="player-amount" type="text">
                </div>
                <div>
                    <label for="start-stack">Start stack: </label>
                    <input id="start-stack" v-model="startStack" name="start-stack" type="text">
                </div>

                <div>
                    <label for="level-duration">Level duration: </label>
                    <input id="level-duration" v-model="levelDuration" name="level-duration" type="text">
                </div>

                <div>
                    <label for="buyin">Buy-in: </label>
                    <input id="buyin" v-model="buyin" name="buyin" type="text">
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
            <p>Buyin: <span>{{ buyin }} DKK</span></p>
            <p>Total pot: <span>{{ totalPot }} DKK</span></p>
            <p>Payouts: <span>{{ calcPayouts }}</span></p>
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
}
</style>