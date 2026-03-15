class DashboardController < ApplicationController
  def index
    @habits = Habit.all
    @today = FocusDay.find_or_create_by(date: Date.today) do |fd|
      fd.focus_text = ""
      fd.pomodoros_count = 0
    end
    @week_logs = HabitLog.where(logged_at: 6.days.ago..Date.today)
                         .group(:logged_at)
                         .count
  end
end