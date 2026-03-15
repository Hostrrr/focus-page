class FocusDaysController < ApplicationController
  def update
    @today = FocusDay.find_or_create_by(date: Date.today)
    focus_text = params.dig(:focus_day, :focus_text) || params[:focus_text]
    @today.update(focus_text: focus_text)
    redirect_to root_path
  end
end