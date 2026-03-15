# app/models/habit.rb
class Habit < ApplicationRecord
    has_many :habit_logs, dependent: :destroy
  
    def completed_today?
      habit_logs.exists?(logged_at: Date.today)
    end
  
    def streak
      days = habit_logs.order(logged_at: :desc).pluck(:logged_at)
      count = 0
      current = completed_today? ? Date.today : Date.yesterday
      days.each do |day|
        break unless day == current
        count += 1
        current -= 1.day
      end
      count
    end
  end
  
  # app/models/habit_log.rb
  class HabitLog < ApplicationRecord
    belongs_to :habit
  end