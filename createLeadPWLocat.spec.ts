import test from "@playwright/test";

test ('learn PW Locator', async({page})=>{

    await page.goto('https://leaftaps.com/opentaps/control/main') //launch URL
    await page.getByText("username").fill('Demosalesmanager') // Enter username
    await page.getByLabel("password").fill('crmsfa') // Enter password
    await page.getByRole("button", {name:'Login', exact:true}).click() // click login button
    await page.getByRole('link', {name: 'CRM/SFA', exact:true}).click() // click CRM/SFA link
    await page.getByText('Leads', {exact:true}).click() // Click on Leads tab
    await page.getByRole('link', {name: 'Create Lead', exact:true}).click() // Click on Create Lead tab
    await page.locator("#createLeadForm_companyName").fill('NBB BAH') // Fill company name
    await page.locator("#createLeadForm_firstName").fill('Jevin') // Fill 1st name
    await page.locator("#createLeadForm_lastName").fill('Daniel') // Fill last name
    await page.locator('#createLeadForm_personalTitle'). fill('Mr') // enter salutation
    await page.locator('#createLeadForm_generalProfTitle').fill('Lead') // enter Title
    await page.locator('#createLeadForm_annualRevenue').fill('1500000') //anual revenue
    await page.locator('#createLeadForm_departmentName').fill('IT') // department
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('9600493600') // Enter Phonenumber
    await page.locator('input[name="submitButton"]').click() // submit to create lead

})