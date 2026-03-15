class CreateHabits < ActiveRecord::Migration[8.1]
  def change
    create_table :habits do |t|
      t.string :name
      t.string :frequency
      t.string :color

      t.timestamps
    end
  end
end
