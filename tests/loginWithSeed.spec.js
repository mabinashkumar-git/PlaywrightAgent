// Login test with automatic account creation
import { test, expect } from '@playwright/test';
import { ai } from "@zerostep/playwright";

test('Login flow with account creation seed', async ({ page }) => {
    const aiArgs = { page, test };
    
    // 1. Navigate to site and verify we're on homepage
    await page.goto('https://www.automationexercise.com/');
    const title = await page.title();
    expect(title).toBe('Automation Exercise');

    // 2. Create a new account first (seed)
    const timestamp = Date.now();
    const testEmail = `qa+${timestamp}@example.com`;
    const testPassword = 'Test@123';
    
    await ai('Click on the Signup / Login button', aiArgs);
    await ai(`Enter "QA Tester ${timestamp}" as name in Name field associated with "New User Signup!"`, aiArgs);
    await ai(`Enter "${testEmail}" as email in Email Address field associated with "New User Signup!"`, aiArgs);
    await ai('Click Signup button', aiArgs);
    
    // Fill account details
    await ai('Select "Mr" associated with "Title"', aiArgs);
    await ai(`Enter "${testPassword}" as password in Password field`, aiArgs);
    await ai('Select the checkbox associated with "Sign up for our newsletter!"', aiArgs);
    await ai(`Enter "QA" as First name`, aiArgs);
    await ai(`Enter "Tester" as Last name`, aiArgs);
    await ai(`Enter "Test Company" as Company`, aiArgs);
    await ai(`Enter "123 Test St" as address in the Address field associated with "Address *"`, aiArgs);
    await ai(`Enter "Test State" as State`, aiArgs);
    await ai(`Enter "Test City" as City`, aiArgs);
    await ai(`Enter "12345" as Zipcode`, aiArgs);
    await ai(`Enter "1234567890" as Mobile Number`, aiArgs);
    await ai('Click on the "Create Account" button', aiArgs);
    
    const accountCreated = await ai('Confirm the successful account created text is displayed', aiArgs);
    expect(accountCreated).toBe(true);

    // 3. Logout to prepare for login test
    await ai('Click on Logout link', aiArgs);
    
    // 4. Perform login with created account
    await ai('Click on the Signup / Login button', aiArgs);
    await ai(`Enter "${testEmail}" in Login to your account email field`, aiArgs);
    await ai(`Enter "${testPassword}" in Login to your account password field`, aiArgs);
    await ai('Click Login button', aiArgs);
    
    // 5. Verify successful login
    const loggedIn = await ai('Verify Logged in as username is visible', aiArgs);
    expect(loggedIn).toBe(true);
    
    // 6. Verify session persistence
    await page.reload();
    const sessionPersists = await ai('Verify Logged in as username is still visible after reload', aiArgs);
    expect(sessionPersists).toBe(true);
    
    // 7. Logout and verify
    await ai('Click on Logout link', aiArgs);
    const loggedOut = await ai('Verify Signup / Login is visible (logged out state)', aiArgs);
    expect(loggedOut).toBe(true);
});