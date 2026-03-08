
import BasePage from "./BasePage";

class ContactUsPage extends BasePage {
    elements = {
        commentTextField : () => cy.get('textarea[name="message"]'),
        submitButton : () => cy.get('[type="submit"]'),
        submissionHeaderText : () => cy.xpath("//h1 | //body")
    }
    
    navigateToContactUsPage() {
        super.navigate("/Contact-Us/contactus.html");
    }

    typeFirstName(firstName) {
        cy.get('[name="first_name"]').type(firstName);
    }

    typeLastName(lastName) {
        cy.get('[name="last_name"]').type(lastName);
    }

    typeEmailAddress(email) {
        cy.get('[name="email"]').type(email);
    }

    typeComment(comment) {
        this.elements.commentTextField().type(comment);
    }

    clickSubmitButton() {
        this.elements.submitButton().click();
    }

    validateSubmissionHeader(expectedText) {
        this.elements.submissionHeaderText().contains(expectedText);
        this.elements.submissionHeaderText().invoke('text').should('include', expectedText);
    }

}
export default ContactUsPage;