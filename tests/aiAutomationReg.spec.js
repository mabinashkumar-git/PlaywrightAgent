// const { test, expect } = require('@playwright/test');
import { test, expect } from '@playwright/test'
import {ai} from "@zerostep/playwright"

test('AI Automation Registration', async({page}) => {
    const aiArgs = { page, test };
    await page.goto('https://www.automationexercise.com/');
    const title = await page.title();
    console.log("Page Title: ", title);
    // const title = await ai('Get the title of the page', aiArgs);
    expect(title).toBe('Automation Exercise');

    await ai('Click on the Signup / Login button', aiArgs);
    await ai('Enter "Abinash" as name in Name field associated with "New User Signup!"', aiArgs);
    await ai('Enter "mabinashkumar704412@gmail.com" as email in Email Address field associated with "New User Signup!"', aiArgs);
    await ai('Click Signup button', aiArgs)
    await ai('Select "Mr" associated with "Title" ', aiArgs);
    await ai('Enter "Passowrd@123" as password in Password field', aiArgs);
    // await ai('Select "20" as Day, "January" as Month and "1994" as Year from dropdown field for "Date of Birth" selection', aiArgs);
    await ai('Select the checkbox associated with "Sign up for our newsletter!"', aiArgs);
    await ai('Enter "Abinash" as First name', aiArgs);
    await ai('Enter "Mallick" as Last name', aiArgs);
    await ai('Enter "Google" as Company', aiArgs);
    await ai('Enter "Flat-1055" as address in the Address field associated with "Address *"', aiArgs);
    // await ai('Select "India" from Country dropdown', aiArgs);
    await ai('Enter "Telangana" as State', aiArgs);
    await ai('Enter "Hyderabad" as City', aiArgs);
    await ai('Enter "500084" as Zipcode', aiArgs);
    await ai('Enter "9876543210" as Mobile Number', aiArgs);
    await ai('Click on the "Create Account" button', aiArgs);
    const bool = await ai('Confirm the successful account created text is displayed', aiArgs);
    expect(bool).toEqual(true);



});