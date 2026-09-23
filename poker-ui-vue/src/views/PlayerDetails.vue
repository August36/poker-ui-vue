<script>
import { calculatePayouts } from '../utils/payouts'

const SETUP_KEY = 'pokerSetup'

export default {
  name: 'PlayerDetail',

  data() {
    return {
      playerAmount: '',
      startStack: '',
      levelDuration: '',
      playerWhoStarts: '',
      buyin: '',
    }
  },

  computed: {
    totalPot() {
      return Number(this.playerAmount) * Number(this.buyin)
    },

    calcPayouts() {
      return calculatePayouts(
        Number(this.playerAmount),
        Number(this.totalPot)
      )
    }
  },

  methods: {
    whoStarts() {
      const amount = Number(this.playerAmount)

      if (!amount) return

      const randomPlayer = Math.floor(Math.random() * amount + 1)

      this.playerWhoStarts = `Player${randomPlayer}`
    },

    saveSetup() {
      localStorage.setItem(SETUP_KEY, JSON.stringify({
        playerAmount: this.playerAmount,
        startStack: this.startStack,
        levelDuration: this.levelDuration,
        playerWhoStarts: this.playerWhoStarts,
        buyin: this.buyin,
      }))
    },

    loadSetup() {
      const saved = JSON.parse(localStorage.getItem(SETUP_KEY))

      if (!saved) return

      this.playerAmount = saved.playerAmount || ''
      this.startStack = saved.startStack || ''
      this.levelDuration = saved.levelDuration || ''
      this.playerWhoStarts = saved.playerWhoStarts || ''
      this.buyin = saved.buyin || ''
    },

    navigateToPokerView() {
      if (!this.playerAmount || !this.startStack || !this.levelDuration || !this.playerWhoStarts || !this.buyin) {
        alert('Fill out all inputs first')
        return
      }

      this.saveSetup()

      this.$router.push({
        name: 'PokerView',
        query: {
          players: this.playerAmount,
          startStack: this.startStack,
          levelDuration: this.levelDuration,
          playerWhoStarts: this.playerWhoStarts,
          buyin: this.buyin,
          totalPot: this.totalPot,
        }
      })
    },
  },

  watch: {
    playerAmount: 'saveSetup',
    startStack: 'saveSetup',
    levelDuration: 'saveSetup',
    playerWhoStarts: 'saveSetup',
    buyin: 'saveSetup',
  },

  mounted() {
    this.loadSetup()
  },
}
</script>

<template>
  <main class="setup-page">
    <section class="setup-dashboard">

      <article class="setup-card form-card">
        <h1>Poker App</h1>
        <p class="subtitle">Set up your tournament</p>

        <form @submit.prevent="navigateToPokerView">
          <div class="input-group">
            <label for="player-amount">Number of players</label>
            <input id="player-amount" v-model="playerAmount" name="player-amount" type="text">
          </div>

          <div class="input-group">
            <label for="start-stack">Start stack</label>
            <input id="start-stack" v-model="startStack" name="start-stack" type="text">
          </div>

          <div class="input-group">
            <label for="level-duration">Level duration</label>
            <input id="level-duration" v-model="levelDuration" name="level-duration" type="text">
          </div>

          <div class="input-group">
            <label for="buyin">Buy-in</label>
            <input id="buyin" v-model="buyin" name="buyin" type="text">
          </div>
        </form>
      </article>

      <aside class="side-panel">
        <article class="roll-card">
          <p class="label">Button starts</p>
          <h2>{{ playerWhoStarts || 'Roll player' }}</h2>
          <button @click="whoStarts">Roll</button>
        </article>

        <article class="summary-card">
          <h3>Tournament summary</h3>

          <div class="info-list">
            <p><span>Players</span><strong>{{ playerAmount || '-' }}</strong></p>
            <p><span>Start stack</span><strong>{{ startStack || '-' }}</strong></p>
            <p><span>Level duration</span><strong>{{ levelDuration || '-' }} min</strong></p>
            <p><span>BTN starts</span><strong>{{ playerWhoStarts || '-' }}</strong></p>
            <p><span>Buy-in</span><strong>{{ buyin || '0' }} DKK</strong></p>
            <p><span>Total pot</span><strong>{{ totalPot }} DKK</strong></p>
          </div>

          <div class="payout-box">
            <h4>Payouts</h4>
            <p>{{ calcPayouts }}</p>
          </div>
        </article>

        <button class="next-btn" @click="navigateToPokerView">
          Next
        </button>
      </aside>

    </section>
  </main>
</template>

<style scoped>
.setup-page {
  min-height: 100vh;
  padding: 3rem;
  background:
    radial-gradient(circle at top, #0f766e 0%, #064e4a 45%, #032b2b 100%);
  font-family: Arial, sans-serif;
  color: #111;
}

.setup-dashboard {
  max-width: 1500px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.setup-card,
.roll-card,
.summary-card {
  background: linear-gradient(135deg, #f4fbf9, #d9eeee);
  border: 2px solid rgba(255, 255, 255, 0.7);
  border-radius: 1.4rem;
  box-shadow: 0 18px 35px rgba(0, 0, 0, 0.35);
}

.form-card {
  padding: 3rem;
  min-height: 620px;
}

.form-card h1 {
  margin: 0;
  color: #032b2b;
  font-size: 4rem;
  font-weight: 900;
  text-align: center;
}

.subtitle {
  margin: 0.5rem 0 3rem;
  text-align: center;
  color: #075e58;
  font-size: 1.3rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

form {
  display: grid;
  gap: 1.4rem;
  max-width: 650px;
  margin: 0 auto;
}

.input-group {
  display: grid;
  gap: 0.5rem;
}

label {
  color: #075e58;
  font-size: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

input {
  width: 100%;
  height: 3.6rem;
  border: 2px solid rgba(7, 94, 88, 0.25);
  border-radius: 0.7rem;
  padding: 0 1rem;
  background: white;
  font-size: 1.4rem;
  font-weight: 800;
}

input:focus {
  outline: none;
  border-color: #f08a16;
  box-shadow: 0 0 0 4px rgba(240, 138, 22, 0.2);
}

.side-panel {
  display: grid;
  gap: 1rem;
}

.roll-card {
  padding: 2rem;
  text-align: center;
}

.label {
  margin: 0;
  color: #075e58;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.roll-card h2 {
  margin: 0.8rem 0 1.5rem;
  font-size: 3rem;
  line-height: 1;
}

.summary-card {
  padding: 2rem;
}

.summary-card h3 {
  margin: 0 0 1.2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid rgba(7, 94, 88, 0.15);
  color: #032b2b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-list p {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin: 0;
  padding: 0.8rem 0;
  border-bottom: 1px solid rgba(7, 94, 88, 0.15);
}

.info-list span {
  color: #075e58;
  font-weight: 800;
  text-transform: uppercase;
}

.info-list strong {
  text-align: right;
  font-size: 1.1rem;
}

.payout-box {
  margin-top: 1.5rem;
  padding: 1rem;
  border: 1px solid rgba(7, 94, 88, 0.25);
  border-radius: 0.8rem;
  background: rgba(7, 94, 88, 0.08);
}

.payout-box h4 {
  margin: 0 0 0.6rem;
  color: #075e58;
  text-transform: uppercase;
}

.payout-box p {
  margin: 0;
  font-weight: 800;
  line-height: 1.5;
}

button {
  border: none;
  border-radius: 0.6rem;
  background: linear-gradient(180deg, #f08a16, #c96d08);
  color: white;
  font-weight: 900;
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

.roll-card button {
  width: 12rem;
  padding: 1rem;
  font-size: 1rem;
}

.next-btn {
  width: 100%;
  padding: 1.2rem;
  font-size: 1.2rem;
  text-transform: uppercase;
}
</style>