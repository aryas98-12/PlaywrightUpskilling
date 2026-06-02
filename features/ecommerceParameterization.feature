Feature: Ecommerce negative validations
  @Parameterization
  Scenario: Place order and verify
    Given a login to loginpagePractise application with "<username>" and "<password>"
    Then Verify Invalid Login message is shown
    Examples:
        | username          | password    |
        | anshika@gmail.com | Iamking@000 | 
        | hello@123         | Iamhello@12 |