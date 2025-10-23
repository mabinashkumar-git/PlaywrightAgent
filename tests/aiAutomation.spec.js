// const { test, expect } = require('@playwright/test');
import { test, expect } from '@playwright/test'
import {ai} from "@zerostep/playwright"

test('AI Automation Test', async({page}) => {
    const aiArgs = { page, test };
    await page.goto('https://www.automationexercise.com/');
    const title = await page.title();
    console.log("Page Title: ", title);
    // const title = await ai('Get the title of the page', aiArgs);
    expect(title).toBe('Automation Exercise');

    const priceMenTshirt = await ai('What is the price of "Men Tshirt"', aiArgs);
    console.log('Price of Men Tshirt:', priceMenTshirt);
    expect(priceMenTshirt).toBe('Rs. 400');
    const priceMenTshirtSplit = await ai('Split ${priceMenTshirt) with ". " and give 1st index value', aiArgs);
    console.log('Price of Men Tshirt after split:', priceMenTshirtSplit);
    // expect(priceMenTshirtSplit).toBe('400');

    const priceWomenTop = await ai (`What is the price of "Madame Top For Women"`, aiArgs); 
    console.log(`Price of Madame Top For Women:`, priceWomenTop);
    expect(priceWomenTop).toBe(`Rs. 1000`);
    const priceWomenTopSplit = await ai('Split ${priceWomenTop) with ". " and give 1st index value', aiArgs);
    console.log('Price of Madame Top For Women after split:', priceWomenTopSplit);
    // expect(priceWomenTopSplit).toBe('1000');

    const priceDifference = await ai('What is the difference between $(priceWomenTopSplit) and ${priceMenTshirtSplit)', aiArgs);
    console.log("Price Difference between both products: ", priceDifference);
    // expect(priceDifference).toBe('600');

    // const totalPrice = await ai('What is the total price if we buy both products', aiArgs);
    // const totalPrice = await ai('Calculate the sum for priceWomenTopSplit and priceMenTshirtSplit', aiArgs);
    const totalPrice = await ai('What is the sum of ${priceWomenTopSplit} and ${priceMenTshirtSplit}', aiArgs);
    console.log("Total Price of both products: ", totalPrice);
    // expect(totalPrice).toBe('1400');

    await ai('Click on the "Products" button in the navigation bar', aiArgs);
    // await page.waitForTimeout(3_000);

    // const isVisible = await ai('Check if the products list is visible on the page', aiArgs);
    // expect(isVisible).toBe(true);

});