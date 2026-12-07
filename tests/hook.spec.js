import {test, expect, chromium} from '@playwright/test';

let browser;
let page;
let context;

test.beforeAll (async()=>{
    console.log ("lauching brower...");
    browser = await chromium.launch();
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('http://127.0.0.1:5500/hook.html')
});

test.afterAll(async ()=>{
    console.log('Clonsing the browser...');
    await browser.close();
})

test ('Check heading text', async()=>{
    const title = page.locator('#title');
    await expect (title).toHaveText ('Welcome to PW');
});

test ('check input value', async()=>{
    const title = page.locator ('#nameInput');
    await expect (title).toHaveValue('test_user')
})