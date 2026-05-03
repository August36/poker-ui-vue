export function calculatePayouts(players, totalPot) {
  if (!players || players <= 0 || !totalPot) {
    return ''
  }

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
      const amount = Math.round(totalPot * (percent / 100))
      return `${index + 1}. place: ${amount} DKK`
    })
    .join(' | ')
}