import {test} from "@playwright/test";
import { Registration } from "../pageObjects/registration/regAction";
test.describe("Evershop Ecommerce Registration Feature", () => {

        test("Succesfully register with valid information", async ({page})=>{
        const registration = new Registration(page);
        await page.url("https://demo.evershop.io/");
        await registration.clickOnAccountIcon();
        await registration.clickOnCreateAccountLink();
        await registration.enterFullName("Batch-14");
        await registration.enterEmail("batch_14_1@yopmail.com");
        await registration.enterPassword("password1234@");
        await registration.clickOnSignUpButton(); 
    });
    test("Unsuccesfully register with valid information", async ({page})=>{});
});