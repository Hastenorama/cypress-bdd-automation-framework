
import { Given, When, Before } from "@badeball/cypress-cucumber-preprocessor";
//import Base_PO from "../page_objects/Base_PO";
import HomepagePage from "../page_objects/HomepagePage";

const homePage = new HomepagePage();

Before(() => {
    cy.log("Executing commands inside Homepage Steps");
})

Given(`I navigate to the webdriveruniversity homepage`, () => {
    homePage.navigateToHomepage();
}) 

When('I click on the contact us button', () => {
    homePage.clickOnContactUsButton();
}) 

When('I click on the login portal button', () => {
    homePage.clickOnLoginButton();
}) 