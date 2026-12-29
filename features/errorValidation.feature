Feature: Error Validation
    @Validation
    Scenario Outline: placing the order
        Given A Login to Ecommerce Application2 with "<username>" and "<password>"
        Then Verify error message should be displayed on the page

    Examples:
    | username     | password          |
    | rahulshetty  | Learning@830$3mK2 |