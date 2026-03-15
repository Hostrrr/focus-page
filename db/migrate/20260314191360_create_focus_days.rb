class CreateFocusDays < ActiveRecord::Migration[8.1]
  def change
    create_table :focus_days do |t|
      t.string :focus_text
      t.date :date
      t.integer :pomodoros_count

      t.timestamps
    end
  end
end
