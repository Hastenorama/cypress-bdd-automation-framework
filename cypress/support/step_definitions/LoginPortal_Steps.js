
import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../page_objects/LoginPage";

const loginPage = new LoginPage();
let stub;

Given('I navigate to the webdriveruniversity login page', () => {
    loginPage.navigateToLoginPage();
})

When('I type a username {word} and a password {word}', (username, password) => {
    loginPage.typeUsername(username);
    
    loginPage.typePassword(password);
})

When('I click on login button', () => {
    stub = cy.stub();
    cy.on('window:alert', stub);
    loginPage.clickOnLoginButton();
})

Then('I should be presented with text {string}', ( expectedAlertText) => {
    expect(stub).to.have.been.calledWith(expectedAlertText);
})