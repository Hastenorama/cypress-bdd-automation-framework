
import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ContactUsPage from "../page_objects/ContactUsPage";

const contactUsPage = new ContactUsPage();


When('I type a first name', () => {
    contactUsPage.typeFirstName('Natalia');
})

When('I type a last name', () => {
    contactUsPage.typeLastName('FoxClover');
})

When('I enter an email address', () => {
    contactUsPage.typeEmailAddress('hastenorama@gmail.com');
})

When('I type a comment', () => {
    contactUsPage.typeComment('Natalias Comments');
})

When('I click on submit button', () => {
    contactUsPage.clickSubmitButton();
})

Then('I should be presented with successful contact us submission message', () => {
    contactUsPage.validateSubmissionHeader('Thank You for your Message!');
})

Then('I should be presented with unsuccessful contact us submission message', () => {
    contactUsPage.validateSubmissionHeader('Error: Invalid email address');
})

When('I type a specific first name {string}', (firstName) => {
    contactUsPage.typeFirstName(firstName);
})

When('I type a specific last name {string}', (lastName) => {
    contactUsPage.typeLastName(lastName);
})

When('I type a specific email address {string}', (email) => {
    contactUsPage.typeEmailAddress(email);
})

When('I type a specific word {string} and number {int} within the comment input field', (word, number) => {
    contactUsPage.typeComment(word + " " + number);
})

When('I type a first name {word} and a last name {string}', (firstName, lastName) => {
    contactUsPage.typeFirstName(firstName);
    contactUsPage.typeLastName(lastName);
})

When('I type a {string} and comment {string}', (email, comment) => {
    contactUsPage.typeEmailAddress(email);
    contactUsPage.typeComment(comment);
})

Then('I should be presented with header text {string}', (message) => {
    contactUsPage.validateSubmissionHeader(message);
})