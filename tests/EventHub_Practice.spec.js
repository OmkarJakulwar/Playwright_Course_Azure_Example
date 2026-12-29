const {test, expect} = require('@playwright/test');
const { Agent } = require('node:http');


// Register User on EventHub with happy path
test('Register User on EventHub', async ({page}) => {
    const registerLink = page.getByRole('link', { name: 'Register' });
    const emailField = page.getByLabel('Email');
    const passwordField = page.getByLabel('Password');
    const confirmPasswordField = page.getByPlaceholder('Repeat your password');
    const createAccountButton = page.getByRole('button', { name: 'Create Account' });

    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    console.log(page.title());
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');

    await registerLink.click();

    await emailField.fill('omkarjakulwar95@gmail.com');
    await passwordField.fill('Learning@1234');
    await confirmPasswordField.fill('Learning@1234');

    await createAccountButton.click();
})

// Register User on EventHub with negative path
test('Check all Negative Fields and validate', async ({page}) => {

    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    const registerLink = page.getByRole('link', { name: 'Register' });
    const emailField = page.locator('#register-email');
    const passwordField = page.locator('#register-password');
    const confirmPasswordField = page.getByRole('input', { name: 'Confirm Password' });
    const createAccountButton = page.getByRole('button', { name: 'Create Account' });

    await registerLink.click();
    await createAccountButton.click();

    console.log(await page.getByText('Enter a valid email').textContent());
    console.log(await page.getByText('Password does not meet the requirements below').textContent());

    await expect(page.getByText('Enter a valid email')).toContainText('Enter a valid email');
    await expect(page.getByText('Password does not meet the requirements below')).toContainText('Password does not meet the requirements below');
    
    await emailField.fill('');
    await passwordField.fill('');

    await emailField.fill('345@gmail.comm');
    await passwordField.fill('Learning@1234');
    await confirmPasswordField.fill('Learning@1234');
    
    await createAccountButton.click();
    console.log(await page.getByText('Passwords do not match').textContent());
    await expect(page.getByText('Passwords do not match')).toBeVisible();
})


test('Login User on EventHub', async ({page}) => {
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const loginButton = page.locator('[id="login-btn"]');
    const card1 = page.getByText('Dilli Diwali Mela');

    await emailField.fill('omkarjakulwar95@gmail.com');
    await passwordField.fill('Learning@1234');
    await loginButton.click();

    console.log(await card1.textContent());
    console.log("Login Successfull");
});
