Feature: Ecommerce validations
  @Regression
  Scenario: Place order and verify
    Given a login to ecommerce application with "aryas@test.com" and "Aryas@123"
    When Add "iphone 13 pro" to cart
    Then Verify "iphone 13 pro" is displayed in the cart
    When Enter valid details, verify "aryas@test.com" is visible in checkkout page and place the order
    Then Verify order is present in the order history page

  @Regression
  Scenario: Place order and verify
    Given a login to ecommerce application with "aryas2@test.com" and "Aryas@123"
    When Add "ZARA COAT 3" to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details, verify "aryas@test.com" is visible in checkkout page and place the order
    Then Verify order is present in the order history page