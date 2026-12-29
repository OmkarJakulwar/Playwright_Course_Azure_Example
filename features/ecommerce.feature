Feature: Ecommerce Validation
  @Regression
  Scenario: placing the order
    Given A Login to Ecommerce Application with "omkarjakulwar95@gmail.com" and "Omkar@1234"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in Cart
    When Enter valid details and Place the Order
    Then Verify placed order should be displayed in Order History Page

  @Validation
  Scenario Outline: placing the order
    Given A Login to Ecommerce Application2 with "<username>" and "<password>"
    Then Verify error message should be displayed on the page

    Examples:
      | username    | password          |
      | rahulshetty | Learning@830$3mK2 |