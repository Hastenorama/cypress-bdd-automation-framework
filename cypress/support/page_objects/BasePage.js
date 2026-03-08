
class BasePage {
    //baseUrl = "https://www.webdriveruniversity.com/";
   
    navigate(path) {
        cy.fixture("config.json").then((data) => {
            cy.visit(data.baseUrl + path)
        })
    }

    getPageTitle() {
        return cy.title();
    }
}
export default BasePage;