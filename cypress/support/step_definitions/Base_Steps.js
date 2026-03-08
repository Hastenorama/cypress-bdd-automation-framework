
import { After, Before, When } from "@badeball/cypress-cucumber-preprocessor";

Before(() => {
    cy.log("Running setup before each scenario.");
    cy.clearLocalStorage();
})

Before({tags: "@smoke"}, () => {
    cy.log("Executing Smoke Pack.");
})

After(() => {
    cy.log("Running cleanup after each scenario.");
})

When("I wait for {int} seconds", (seconds) => {
    cy.wait(seconds * 1000);
})