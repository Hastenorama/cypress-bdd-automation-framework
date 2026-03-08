@contact-us @regression

Feature: WebdriverUniversity - Contact Us Page

    Background: Pre conditions
        Given I navigate to the webdriveruniversity homepage
        When I click on the contact us button

    Scenario: Valid Contact Us Form Submission
        And I type a first name
        And I type a last name
        And I enter an email address
        And I type a comment
        And I click on submit button
        Then I should be presented with successful contact us submission message

    Scenario: Invalid Contact Us Form Submission
        And I type a first name
        And I type a last name
        And I type a comment
        And I click on submit button
        Then I should be presented with unsuccessful contact us submission message

    Scenario: Valid Contact Us Form Submission - Using specific data
        And I type a specific first name "John"
        And I type a specific last name "Black"
        And I type a specific email address "john_black101@gmail.com"
        And I type a specific word "hello123" and number 6788 within the comment input field
        And I click on submit button
        Then I should be presented with successful contact us submission message

    @smoke
    Scenario Outline: Validate contact us page
        And I type a first name <firstName> and a last name '<lastName>'
        And I type a '<emailAddress>' and comment '<comment>'
        And I click on submit button
        Then I should be presented with header text '<message>'

        Examples:
            | firstName | lastName | emailAddress          | comment | message                      |
            | John      | Jones    | john_jones@gmail.com  | Test 1  | Thank You for your Message!  |
            | Vera      | Blanco   | vera_blanco@gmail.com | Test 2  | Thank You for your Message!  |
            | Elena     | Azul     | elena_azul            | Test 3  | Error: Invalid email address |