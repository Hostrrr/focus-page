<div align="center">

# Focus page 🎯

A **minimal productivity dashboard** that feels like an instrument, not an app.  
Built with **Ruby on Rails** + **Hotwire**.

<div align="center">
<img src="./screenshot.png" width="50%" />
</div>

</div>

---

## ✨ Features

- 🎯 **Today's Focus** — one main goal per day, font adapts to text length
- 🔵 **Habit Tracker** — daily habits with streak counter, inline add/edit/delete
- ⏱️ **Pomodoro Timer** — matrix-style block display, 25 min sessions
- 📊 **Weekly Activity** — bar chart of the last 7 days

---

## 🪟 Dashboard Blocks

| Block | Description |
|-------|-------------|
| Focus | Single text input, font scales with content |
| Streak | Largest current streak with 7-day mini chart |
| Pomodoro | 3×20 matrix display, staggered lighting effect |
| Habits | Inline CRUD, no page reloads |
| This Week | Daily habit completion chart |

---

## 🛠️ Tech Stack

- 💎 [Ruby on Rails 8](https://rubyonrails.org/)
- ⚡ [Hotwire](https://hotwired.dev/) — Turbo Frames + Stimulus
- 🗄️ SQLite
- 🔤 JetBrains Mono

---

## 🚀 Getting Started
```bash
git clone https://github.com/hostrrr/focus-page
cd focus-page
bundle install
bin/rails db:migrate
bin/rails server
```

Open `http://localhost:3000`

---

## 🙋 About the Author

Created by **Georgiy Nazarenko**