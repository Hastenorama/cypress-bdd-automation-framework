
import BasePage from "./BasePage";

class HomepagePage extends BasePage {
    navigateToHomepage() {
        super.navigate("");
    }

    clickOnContactUsButton() {
        cy.clickLinkInSameTab("#contact-us");
    }
    
    clickOnLoginButton() {
        cy.clickLinkInSameTab("#login-portal");
    }

}
export default HomepagePage;