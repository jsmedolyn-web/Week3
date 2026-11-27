import test, { expect } from "@playwright/test";

test ('Learn frames', async ({page}) => {

   await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm') // launch URL
  
   //locate the respective frame using frame locator
   const frame1 = page.frameLocator('#iframeResult')
   

   //using event listener
    page.on('dialog', async(alert)=>{

        await alert.accept() //get alert message
        const message = alert.message()
        console.log('Alert message is:',message)

        const type = alert.type() //get alert type
        console.log('Alert type is:',type);
})
       // retrieve the prompt msg
       await frame1.getByRole('button', {name:'Try it',exact: true}).click() 
        let promptMsg = await frame1.locator('#demo').innerText() 
       console.log('Prompt Message is:', promptMsg);

       // verifing prompt msg
       expect(frame1.locator('#demo')).toHaveText('You pressed OK!')
       


})


/*  for (let index = 0; index < allFrames.length; index++) {
        const url = allFrames[index].url();
        console.log(`URL of the page is ${url}`);
        const title = await allFrames[index].title()
        console.log(`Title of the frame is ${title}`);
         
        
    }
     */

     /* const frameClick = allFrames[1]
    frameClick.getByRole('button', {name:'Try it',exact: true}).click()
    console.log('frame1 is clicked')
    //expect(frameClick.locator('#demo')).toHaveText('You pressed OK!') */

    // const allFrames = page.frames() //get frame details
   //console.log(allFrames.length); // print frame length