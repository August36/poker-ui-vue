<script>
import { calculatePayouts } from '../utils/payouts'

export default {
  name: 'PokerView',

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

      blindLevels: [
        { smallBlind: 10, bigBlind: 20 },
        { smallBlind: 20, bigBlind: 40 },
        { smallBlind: 30, bigBlind: 60 },
        { smallBlind: 40, bigBlind: 80 },
        { smallBlind: 50, bigBlind: 100 },
        { smallBlind: 60, bigBlind: 120 },
        { smallBlind: 100, bigBlind: 200 },
        { smallBlind: 150, bigBlind: 300 },
        { smallBlind: 200, bigBlind: 400 },
        { smallBlind: 300, bigBlind: 600 },
        { smallBlind: 400, bigBlind: 800 },
        { smallBlind: 500, bigBlind: 1000 },
        { smallBlind: 600, bigBlind: 1200 },
        { smallBlind: 800, bigBlind: 1600 },
        { smallBlind: 1000, bigBlind: 2000 },
        { smallBlind: 1500, bigBlind: 3000 },
        { smallBlind: 2000, bigBlind: 4000 },
        { smallBlind: 3000, bigBlind: 6000 },
        { smallBlind: 4000, bigBlind: 8000 },
        { smallBlind: 5000, bigBlind: 10000 },
        { smallBlind: 6000, bigBlind: 12000 },
        { smallBlind: 8000, bigBlind: 16000 },
        { smallBlind: 10000, bigBlind: 20000 },
        { smallBlind: 12000, bigBlind: 24000 },
        { smallBlind: 15000, bigBlind: 30000 },
        { smallBlind: 20000, bigBlind: 40000 },
        { smallBlind: 25000, bigBlind: 50000 },
      ],

      currentLevelIndex: 0,

      isBreak: false,
      breakDuration: 600,
      breakTimeLeft: 600,

      secondsUntilBreak: 3600,
    }
  },

  computed: {
    formattedTime() {
      return this.formatTime(this.timeLeft)
    },

    formattedBreakTime() {
      return this.formatTime(this.breakTimeLeft)
    },

    formattedNextBreak() {
      return this.formatTime(this.secondsUntilBreak)
    },

    calcPayouts() {
      return calculatePayouts(
        Number(this.players),
        Number(this.totalPot)
      )
    },

    currentBlindLevel() {
      return this.blindLevels[this.currentLevelIndex] || {}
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

    formatTime(seconds) {
      const minutes = Math.floor(seconds / 60)
      const secs = seconds % 60

      return `${minutes}:${String(secs).padStart(2, '0')}`
    },

    startTimer() {
      if (this.timer) return

      this.timer = setInterval(() => {
        if (this.isBreak) {
          this.breakTimeLeft--

          if (this.breakTimeLeft <= 0) {
            this.endBreak()
          }

          return
        }

        this.timeLeft--
        this.secondsUntilBreak--

        if (this.secondsUntilBreak <= 0) {
          this.startBreak()
          return
        }

        if (this.timeLeft <= 0) {
          this.nextBlindLevel()
        }
      }, 1000)
    },

    pauseTimer() {
      clearInterval(this.timer)
      this.timer = null
    },

    nextBlindLevel() {
      if (this.currentLevelIndex < this.blindLevels.length - 1) {
        this.currentLevelIndex++
        this.playLevelSound()
      }

      this.timeLeft = Number(this.levelDuration) * 60
    },

    startBreak() {
      this.isBreak = true
      this.breakTimeLeft = this.breakDuration
      this.playLevelSound()

    },

    endBreak() {
      this.isBreak = false
      this.secondsUntilBreak = 3600
      this.breakTimeLeft = this.breakDuration
    },

    addBuyin() {
      this.rebuys++
      this.totalPot = Number(this.totalPot) + Number(this.buyin)
    },

    decreaseBuyin() {
      if (this.rebuys <= 0) return

      this.rebuys--
      this.totalPot = Number(this.totalPot) - Number(this.buyin)
    },
    playLevelSound() {
      const audio = new Audio('/sounds/beep.mp3')
      audio.play()
    },
  },

  mounted() {
    this.getUrlParams()
  },

  beforeUnmount() {
    clearInterval(this.timer)
  }
}
</script>

<template>
  <section>
    <article>
      <p>Blinds:</p>

      <h2>
      SB:
        {{ currentBlindLevel.smallBlind }}
        /
        BB:
        {{ currentBlindLevel.bigBlind }}
      </h2>

      <p v-if="isBreak">
        Break ends in {{ formattedBreakTime }}
      </p>
    </article>

    <article>
      <h2 v-if="!isBreak">{{ formattedTime }}</h2>
      <h2 v-else>Break: {{ formattedBreakTime }}</h2>

      <div>
        <button @click="startTimer">Start</button>
        <button @click="pauseTimer">Pause</button>
      </div>

      <p>Next break: {{ formattedNextBreak }}</p>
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
  border: solid 2px black;
  background: rgb(201, 115, 17);
  color: black;
  font-weight: 700;
  width: 7rem;
  height: 2.5rem;
}
</style>