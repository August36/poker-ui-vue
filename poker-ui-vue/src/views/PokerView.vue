<script>
import { calculatePayouts } from '../utils/payouts'

export default {
  name: 'PokerView',
  components: {
  },
  data() {
    return {
      players: '',
      startStack: '',
      playerWhoStarts: '',
      buyin: '',
      totalPot: '',
      rebuys: 0,

      levelDuration: '',
      timeLeft: 0,
      timer: null,
    }
  },
  computed: {
      formattedTime() {
      const minutes = Math.floor(this.timeLeft / 60)
      const seconds = this.timeLeft % 60

      return `${minutes}:${String(seconds).padStart(2, '0')}`
    },
    calcPayouts() {
      return calculatePayouts(
      Number(this.players),
      Number(this.totalPot)
  )
}
  },
  methods: {
    getUrlParams() {
      this.players = this.$route.query.players
      this.startStack = this.$route.query.startStack
      this.levelDuration = this.$route.query.levelDuration
      this.playerWhoStarts = this.$route.query.playerWhoStarts
      this.buyin = this.$route.query.buyin
      this.totalPot = this.$route.query.totalPot
      this.timeLeft = Number(this.levelDuration) * 60

    },
    startTimer() {
      if (this.timer) return

      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--
        } else {
          clearInterval(this.timer)
          this.timer = null
        }
      }, 1000)
    },
    pauseTimer() {
      this.timer = clearInterval(this.timer)
      this.timer = null
    },
    addBuyin() {
      this.rebuys++

      this.totalPot = Number(this.totalPot) + Number(this.buyin)
    },
    decreaseBuyin() {
      if (this.rebuys <= 0) return
      this.rebuys--

      this.totalPot = Number(this.totalPot) - Number(this.buyin)
    }
  },
  mounted() {
    this.getUrlParams()
    // this.startTimer()
  },
  beforeUnmount() {
    clearInterval(this.timer)
  },
  watch: {
  },
}

</script>

<template>
  <section>
    <article>
      <p>Blinds:</p>
    </article>

      <article>
        <h2>{{  formattedTime }}</h2>
        <div>
          <button @click="startTimer">Start</button>
          <button @click="pauseTimer">Pause</button>
        </div>
        <p>Next break:</p>
      </article>
      <article>
        <p>Buy ins: <span>{{ players }}</span></p>
        <p>Rebuys: <span>{{ rebuys }}</span></p>
        <button @click="addBuyin">Add rebuy</button>
        <button @click="decreaseBuyin">Decrease rebuy</button>
        <p>Start stack: <span>{{ startStack }}</span></p>
        <p>Player who starts: <span>{{ playerWhoStarts }}</span></p>
        <p>Buy-in: <span>{{ buyin }}</span></p>
        <p>Total pot: <span>{{ totalPot }}</span></p>
        <p>Level duration: <span>{{ levelDuration }} min</span></p>
        <p>Payouts: <span>{{ calcPayouts }}</span></p>
      </article>
  </section>
</template>

<style scoped>
section {
    padding: 1rem;
    background: teal;
}

article {
    display: flex;
    flex-direction: column;
    margin: 1rem;
    padding: 1rem;
    background: rgb(189, 216, 216);
    border-radius: 1rem;
    box-shadow: 5px 2px 10px rgb(17, 15, 15);
}

article h2 {
  font-size: 58px;
}

article p {
  font-size: 32px;
}

article span {
    font-weight: 700;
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