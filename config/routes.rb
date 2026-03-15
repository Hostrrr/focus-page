Rails.application.routes.draw do
  root "dashboard#index"

  resources :habits do
    resources :habit_logs, only: [:create, :destroy]
  end

  resource :focus_day, only: [:update]
end