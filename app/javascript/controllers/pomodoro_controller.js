import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["display", "startBtn", "session", "matrixContainer"]
  static values = { duration: { type: Number, default: 25 } }

  connect() {
    this.seconds = this.durationValue * 60
    this.running = false
    this.sessions = 0
    this.buildMatrix()
    this.render()
  }

  buildMatrix() {
    if (!this.hasMatrixContainerTarget) return
    const container = this.matrixContainerTarget
    container.innerHTML = ""
    const rows = 3
    const cols = 20
    for (let r = 0; r < rows; r++) {
      const rowEl = document.createElement("div")
      rowEl.className = "matrix-row"
      for (let c = 0; c < cols; c++) {
        const cell = document.createElement("div")
        cell.className = "mb"
        cell.dataset.row = r
        cell.dataset.col = c
        rowEl.appendChild(cell)
      }
      container.appendChild(rowEl)
    }
    this.matrixCells = container.querySelectorAll(".mb")
  }

  toggle() {
    if (this.running) {
      this.pause()
    } else {
      this.start()
    }
  }

  start() {
    this.running = true
    this.startBtnTarget.textContent = "Pause"
    this.timer = setInterval(() => {
      this.seconds--
      if (this.seconds <= 0) {
        this.complete()
      } else {
        this.render()
      }
    }, 1000)
  }

  pause() {
    this.running = false
    this.startBtnTarget.textContent = "Start"
    clearInterval(this.timer)
  }

  reset() {
    this.pause()
    this.seconds = this.durationValue * 60
    this.render()
  }

  complete() {
    clearInterval(this.timer)
    this.running = false
    this.sessions++
    this.seconds = this.durationValue * 60
    this.sessionTarget.textContent = `Session ${this.sessions} done`
    this.startBtnTarget.textContent = "Start"
    this.render()
  }

  render() {
    const m = Math.floor(this.seconds / 60).toString().padStart(2, "0")
    const s = (this.seconds % 60).toString().padStart(2, "0")
    this.displayTarget.textContent = `${m}:${s}`

    if (!this.matrixCells || this.matrixCells.length === 0) return

    const total = this.durationValue * 60
    const elapsed = total - this.seconds
    const cols = 20
    const rows = 3
    const secondsPerCol = total / cols

    const currentCol = Math.min(cols - 1, Math.floor((elapsed / total) * cols))
    const colProgress = (elapsed % secondsPerCol) // seconds within current column
    const fillTime = 0.21 // 3 rows × 70ms
    let currentRow = 2
    if (colProgress < fillTime) {
      currentRow = Math.min(2, Math.floor(colProgress / 0.07))
    }

    this.matrixCells.forEach((cell) => {
      cell.classList.remove("lit", "dim")
      const c = parseInt(cell.dataset.col, 10)
      const r = parseInt(cell.dataset.row, 10)
      if (c < currentCol) {
        cell.classList.add("lit")
      } else if (c === currentCol) {
        if (r <= currentRow) {
          cell.classList.add("lit")
        } else if (r === currentRow + 1) {
          cell.classList.add("dim")
        }
      }
    })
  }
}
