<script>
import { calculatePayouts } from '../utils/payouts'

const GAME_KEY = 'pokerGame'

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
    resetGame() {
      const confirmed = confirm('Are you sure you want to reset the tournament?')

      if (!confirmed) return

      clearInterval(this.timer)
      this.timer = null

      localStorage.removeItem(GAME_KEY)
      localStorage.removeItem('pokerSetup')

      this.$router.push('/')
    },

    saveGame() {
      localStorage.setItem(GAME_KEY, JSON.stringify({
        players: this.players,
        startStack: this.startStack,
        playerWhoStarts: this.playerWhoStarts,
        buyin: this.buyin,
        totalPot: this.totalPot,
        rebuys: this.rebuys,
        levelDuration: this.levelDuration,
        timeLeft: this.timeLeft,
        currentLevelIndex: this.currentLevelIndex,
        isBreak: this.isBreak,
        breakTimeLeft: this.breakTimeLeft,
        secondsUntilBreak: this.secondsUntilBreak,
      }))
    },

    loadGame() {
      const saved = JSON.parse(localStorage.getItem(GAME_KEY))

      if (!saved) return false

      this.players = saved.players || ''
      this.startStack = saved.startStack || ''
      this.playerWhoStarts = saved.playerWhoStarts || ''
      this.buyin = saved.buyin || ''
      this.totalPot = saved.totalPot || ''
      this.rebuys = saved.rebuys || 0
      this.levelDuration = saved.levelDuration || ''
      this.timeLeft = saved.timeLeft || 0
      this.currentLevelIndex = saved.currentLevelIndex || 0
      this.isBreak = saved.isBreak || false
      this.breakTimeLeft = saved.breakTimeLeft || this.breakDuration
      this.secondsUntilBreak = saved.secondsUntilBreak || 3600

      return true
    },

    formatTime(seconds) {
      const minutes = Math.floor(seconds / 60)
      const secs = seconds % 60

      return `${minutes}:${String(secs).padStart(2, '0')}`
    },

    startTimer() {
      if (this.timer) return

      this.playStartSound()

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

    playStartSound() {
      const audio = new Audio('/sounds/start.mp3')
      audio.play()
    },
  },

  watch: {
    players: 'saveGame',
    startStack: 'saveGame',
    playerWhoStarts: 'saveGame',
    buyin: 'saveGame',
    totalPot: 'saveGame',
    rebuys: 'saveGame',
    levelDuration: 'saveGame',
    timeLeft: 'saveGame',
    currentLevelIndex: 'saveGame',
    isBreak: 'saveGame',
    breakTimeLeft: 'saveGame',
    secondsUntilBreak: 'saveGame',
  },

  mounted() {
    const hasSavedGame = this.loadGame()

    if (!hasSavedGame) {
      this.getUrlParams()
    }
  },

  beforeUnmount() {
    clearInterval(this.timer)
  }
}
</script>

<template>
  <main class="poker-page">
    <section class="dashboard">

      <div class="main-column">
        <article class="card blinds-card">
          <p class="label">Blinds</p>

          <h1>
          {{ currentBlindLevel.smallBlind }}
            <span>/</span>
          {{ currentBlindLevel.bigBlind }}
          </h1>
        </article>

        <article class="card timer-card">
          <p class="label" v-if="!isBreak">Next level</p>
          <p class="label" v-else>Break</p>

          <h2 v-if="!isBreak">{{ formattedTime }}</h2>
          <h2 v-else>{{ formattedBreakTime }}</h2>

          <div class="button-row">
            <button @click="startTimer">▶ Start</button>
            <button @click="pauseTimer">Ⅱ Pause</button>
          </div>

          <div class="next-break">
            <span>Next break</span>
            <strong>{{ formattedNextBreak }}</strong>
          </div>
        </article>
      </div>

      <aside class="info-panel">
        <h3>Tournament info</h3>

        <div class="stats-grid">
          <div>
            <span>Buy ins</span>
            <strong>{{ players }}</strong>
          </div>

          <div>
            <span>Rebuys</span>
            <strong>{{ rebuys }}</strong>
          </div>
        </div>

        <button class="full-btn" @click="addBuyin">+ Add rebuy</button>
        <button class="full-btn" @click="decreaseBuyin">− Decrease rebuy</button>

        <div class="info-list">
          <p><span>Start stack</span><strong>{{ startStack }}</strong></p>
          <p><span>Player who starts</span><strong>{{ playerWhoStarts }}</strong></p>
          <p><span>Buy-in</span><strong>{{ buyin }}</strong></p>
          <p><span>Total pot</span><strong>{{ totalPot }}</strong></p>
          <p><span>Level duration</span><strong>{{ levelDuration }} min</strong></p>
        </div>

        <div class="payout-box">
          <h4>Payouts</h4>
          <p>{{ calcPayouts }}</p>
        </div>
        <button class="full-btn" @click="resetGame">
          Reset tournament
        </button>
      </aside>

    </section>
  </main>
</template>

<style scoped>
.poker-page {
  min-height: 100vh;
  padding: 3rem;
  background:
    radial-gradient(circle at top, #0f766e 0%, #064e4a 45%, #032b2b 100%);
  font-family: Arial, sans-serif;
  color: #111;
}

.dashboard {
  max-width: 1500px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
}

.main-column {
  display: grid;
  gap: 1.5rem;
}

.card {
  background: linear-gradient(135deg, #f4fbf9, #d9eeee);
  border: 2px solid rgba(255, 255, 255, 0.7);
  border-radius: 1.4rem;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 0 18px 35px rgba(0, 0, 0, 0.35);
}

.label {
  margin: 0 0 1rem;
  color: #075e58;
  font-size: 1.5rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.blinds-card h1 {
  margin: 0;
  font-size: clamp(4rem, 7vw, 7rem);
  line-height: 1;
  font-weight: 900;
}

.blinds-card h1 span {
  color: #075e58;
  margin: 0 1rem;
}

.timer-card h2 {
  margin: 0;
  font-size: clamp(5rem, 9vw, 9rem);
  line-height: 1;
  font-weight: 900;
}

.button-row {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
}

button {
  border: none;
  border-radius: 0.6rem;
  background: linear-gradient(180deg, #f08a16, #c96d08);
  color: white;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 6px 0 #8b4600;
}

button:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}

button:active {
  transform: translateY(3px);
  box-shadow: 0 3px 0 #8b4600;
}

.button-row button {
  min-width: 13rem;
  padding: 1rem 1.5rem;
  font-size: 1.1rem;
}

.next-break {
  width: fit-content;
  margin: 0 auto;
  padding-top: 1.5rem;
  border-top: 2px solid rgba(7, 94, 88, 0.18);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  color: #075e58;
  font-size: 1.4rem;
  font-weight: 800;
  text-transform: uppercase;
}

.next-break strong {
  color: #111;
  font-size: 2.4rem;
}

.info-panel {
  background: rgba(4, 65, 62, 0.88);
  border: 2px solid rgba(95, 220, 210, 0.3);
  border-radius: 1.4rem;
  padding: 2rem;
  color: #f3fffd;
  box-shadow: 0 18px 35px rgba(0, 0, 0, 0.35);
}

.info-panel h3 {
  margin: 0 0 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(157, 236, 229, 0.3);
  color: #f3fffd;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
  margin-bottom: 1rem;
}

.stats-grid div {
  padding: 1rem;
  border-radius: 0.8rem;
  background: rgba(255, 255, 255, 0.07);
  text-align: center;
}

.stats-grid span {
  display: block;
  color: #75dcd4;
  font-weight: 800;
  text-transform: uppercase;
}

.stats-grid strong {
  font-size: 2rem;
}

.full-btn {
  width: 100%;
  padding: 1rem;
  margin: 0.4rem 0;
  font-size: 1rem;
}

.info-list {
  margin-top: 1.5rem;
}

.info-list p {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin: 0;
  padding: 0.9rem 0;
  border-bottom: 1px solid rgba(157, 236, 229, 0.2);
}

.info-list span {
  color: #d7eeee;
  font-weight: 700;
  text-transform: uppercase;
}

.info-list strong {
  text-align: right;
  color: white;
}

.payout-box {
  margin-top: 1.5rem;
  padding: 1rem;
  border: 1px solid rgba(117, 220, 212, 0.4);
  border-radius: 0.8rem;
  background: rgba(0, 0, 0, 0.12);
}

.payout-box h4 {
  margin: 0 0 0.8rem;
  color: #75dcd4;
  text-transform: uppercase;
}

.payout-box p {
  margin: 0;
  line-height: 1.5;
  font-weight: 700;
}
</style>