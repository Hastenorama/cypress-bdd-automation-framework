@login @regression
Feature: WebdriverUniversity - Login Portal Page

    Background: Pre conditions
        When I wait for 5 seconds
        
        #Given I navigate to the webdriveruniversity homepage
        #When I click on the login portal button
        Given I navigate to the webdriveruniversity login page

    Scenario Outline: Validate Login Portal page
        And I type a username <username> and a password <password>
        And I click on login button
        Then I should be presented with text '<expectedAlertText>'

        Examples:
            | username  | password     | expectedAlertText    |
            | webdriver | webdriver123 | validation succeeded |
            | webdriver | webdriver    | validation failed    |
            | joe       | pass12345    | validation failed    |