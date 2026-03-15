require "test_helper"

class FocusDaysControllerTest < ActionDispatch::IntegrationTest
  test "should get update" do
    get focus_days_update_url
    assert_response :success
  end
end
