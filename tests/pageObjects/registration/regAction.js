import { RegistrationObjects } from "./regObjects";

export class Registration{
    constructor(page){
       this.page = page;
       const registrationLocator = new RegistrationObjects(page);
    }
    async clickOnAccountIcon(){
       await this.locator.accountIcon.click();
    }
     async clickOnCreateAccountLink(){
       await this.locator.CreateAccountLink.click();
    }

    
    async enterFullName(fullname){
       await this.locator.fullName.fill(fullname);
    }
    async enterEmail(email){
       await this.locator.emailInput.fill(email);
    }
    async enterPassword(password){
       await this.locator.passwordInput.fill(password);
    }
    async clickOnSignUpButton(){
       await this.locator.buttonSignUp.click();
    }
}

