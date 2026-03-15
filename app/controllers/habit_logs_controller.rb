class HabitLogsController < ApplicationController
  def create
    @habit = Habit.find(params[:habit_id])

    unless @habit.completed_today?
      @habit.habit_logs.create!(logged_at: Date.today)
    end

    redirect_to root_path
  end

  def destroy
    @habit = Habit.find(params[:habit_id])
    log = @habit.habit_logs.find_by(logged_at: Date.today)
    log&.destroy

    redirect_to root_path
  end
end