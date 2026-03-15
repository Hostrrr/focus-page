import { Controller } from "@hotwired/stimulus"

// Scales focus input font-size: huge when empty/short, smaller as more characters are entered.
export default class extends Controller {
  static targets = ["input"]

  connect() {
    this.scale()
  }

  scale() {
    if (!this.hasInputTarget) return
    const el = this.inputTarget
    const len = (el.value || "").trim().length
    // 64px at 0 chars, decrease ~1.8px per character, min 14px
    const size = Math.max(14, 64 - len * 1.8)
    el.style.fontSize = `${size}px`
  }
}
