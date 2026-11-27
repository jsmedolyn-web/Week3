import{test, expect} from "@playwright/test";

test('Learn CSS Selector', async({page})=>{
    await page.goto('http://leaftaps.com/opentaps/control/main') //launch URL
    await page.locator('#username').fill('Demosalesmanager') //to enter username
    await page.locator('#password').fill('crmsfa') // to enter password
    await page.locator('.decorativeSubmit').click() //to click login button
    await page.locator('text = CRM/SFA').click() // to click CRM/FSA
    await page.locator('[href="/crmsfa/control/leadsMain"]').click()// Click Leads
    await page.locator('[href="/crmsfa/control/createLeadForm"]').click()// Click create Lead
    await page.locator("#createLeadForm_companyName").fill('CTS') // Fill company name
    await page.locator("#createLeadForm_firstName").fill('ASJ') // Fill 1st name
    await page.locator("#createLeadForm_lastName").fill('Daniel') // Fill last name
    await page.locator('#createLeadForm_personalTitle'). fill('Mr') // enter salutation
    await page.locator('#createLeadForm_generalProfTitle').fill('QA Engg') // enter Title
    await page.locator('#createLeadForm_annualRevenue').fill('2500000') //anual revenue
    await page.locator('#createLeadForm_departmentName').fill('IT') // department
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('9600493600') // Enter Phonenumber
    await page.locator('input[name="submitButton"]').click() // submit to create lead

    //verifying company name, 1st name, last name and status
    expect(page.locator('#viewLead_companyName_sp')).toContainText('CTS')
    expect(page.locator('#viewLead_firstName_sp')).toHaveText('ASJ')
    expect(page.locator('#viewLead_lastName_sp')).toHaveText('Daniel')
    expect(page.locator('#viewLead_statusId_sp')).toHaveText('Assigned')
   
    // get page title
    const pageTitle = await page.title()
    console.log('Page Title is:', pageTitle)
})