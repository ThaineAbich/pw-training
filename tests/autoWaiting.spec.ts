import {expect, test} from '@playwright/test';
import { TestScheduler } from 'rxjs-compat';

test.beforeEach(async({page}, testInfo) => {
    await page.goto('http://uitestingplayground.com/ajax');
    await page.getByText('Button Triggering AJAX Request').click();
    testInfo.setTimeout(testInfo.timeout + 2000) // this will increase the timeout for this test by 2 secondsfor all the tests in this suite
})

test('auto waiting', async({page}) => {

    const successButton = page.locator('.bg-success')

    //await successButton.click
    

    //const text = await successButton.textContent()
    // await successButton.waitFor({state: "attached"})
    // const text = await successButton.textContent()

    //expect(text).toContain('Data loaded with AJAX get request.');

    await expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout: 20000}) // this will wait for the text to be visible for 20 seconds, if it is not visible within 20 seconds, the test will fail;

    //const successMessage = page.getByText('Data loaded with AJAX get request.');
    //await expect(successMessage).toBeVisible();
})

test('alternative waits', async({page}) => {
    const successButton = page.locator('.bg-success')

    //Wait options:

    //__wait for element
    //await page.waitForSelector('.bg-success')

    //__wait for particular response
   // await page.waitForResponse('http://uitestingplayground.com/ajaxdata')

    //__wait for network calls to be finished ('NOT RECOMMENDED')
    //await page.waitForLoadState('networkidle')


    const text = await successButton.textContent()
    expect(text).toContain('Data loaded with AJAX get request.');
})

test('timeout', async({page}) => {
    //test.setTimeout(10000)
    test.slow() // this will mark the test as slow and will increase the timeout for this test to 30 seconds, if the test takes more than 30 seconds, it will fail
    const successButton = page.locator('.bg-success')
    await successButton.click()

    //await successButton.click({timeout: 18000}) // this will wait for the button to be clickable 
    // for 18 seconds, if it is not clickable within 18 seconds, the test will fail and will no consider the settings in the playwright.config.ts file

})
