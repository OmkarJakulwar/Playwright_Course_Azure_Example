# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidations.spec.js >> Visual Testing
- Location: tests/moreValidations.spec.js:49:1

# Error details

```
Error: A snapshot doesn't exist at /Users/omkar/Desktop/Playwright with Rahul/Lecture_1_Playwright_Automation/tests/moreValidations.spec.js-snapshots/landing-darwin.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [aria-hidden] [ref=e2]:
    - navigation [ref=e3]:
      - link [ref=e4] [cursor=pointer]:
        - /url: https://about.google/?fg=1&utm_source=google-IE&utm_medium=referral&utm_campaign=hp-header
        - text: About
      - link [ref=e5] [cursor=pointer]:
        - /url: https://store.google.com/IE?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IE
        - text: Store
      - generic [ref=e7]:
        - generic [ref=e8]:
          - link [ref=e10] [cursor=pointer]:
            - /url: https://mail.google.com/mail/&ogbl
            - text: Gmail
          - link [ref=e12] [cursor=pointer]:
            - /url: https://www.google.com/imghp?hl=en&ogbl
            - text: Images
        - button [ref=e15] [cursor=pointer]
        - link [ref=e20] [cursor=pointer]:
          - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
          - generic: Sign in
    - search [ref=e31]:
      - generic [ref=e33]:
        - generic [ref=e35]:
          - combobox [ref=e42]
          - generic [ref=e44]:
            - button [ref=e45] [cursor=pointer]
            - button [ref=e48] [cursor=pointer]
        - generic [ref=e52]:
          - button [ref=e53] [cursor=pointer]: Google Search
          - button [ref=e54] [cursor=pointer]: I'm Feeling Lucky
    - generic [ref=e57]:
      - text: "Google offered in:"
      - link [ref=e58] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_Jej-5q8pAv7_sWEA3vh8glGtjTE%3D&hl=ga&source=homepage&sa=X&ved=2ahUKEwjMxbTyx5qYAxXTYEEAHexcBMIQ2ZgBegQIABAV
        - text: Gaeilge
    - contentinfo [ref=e60]:
      - generic [ref=e61]: Ireland
      - generic [ref=e62]:
        - generic [ref=e63]:
          - link [ref=e64] [cursor=pointer]:
            - /url: https://www.google.com/intl/en_ie/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
            - text: Advertising
          - link [ref=e65] [cursor=pointer]:
            - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
            - text: Business
          - link [ref=e66] [cursor=pointer]:
            - /url: https://google.com/search/howsearchworks/?fg=1
            - text: How Search works
        - link [ref=e68] [cursor=pointer]:
          - /url: https://ai.google/helpful-tools/?utm_source=googlehpfooter&utm_medium=housepromos&utm_campaign=bottom-footer
          - text: Build, create, and do more with AI tools from Google
        - generic [ref=e69]:
          - link [ref=e70] [cursor=pointer]:
            - /url: https://policies.google.com/privacy?hl=en-IE&fg=1
            - text: Privacy
          - link [ref=e71] [cursor=pointer]:
            - /url: https://policies.google.com/terms?hl=en-IE&fg=1
            - text: Terms
          - button [ref=e75] [cursor=pointer]:
            - generic [ref=e76]: Settings
  - generic:
    - dialog "Before you continue to Google Search":
      - generic [ref=e83]:
        - generic [ref=e85]:
          - img "Google" [ref=e86]
          - generic [ref=e87]:
            - 'button "Language: ‪English‬" [active] [ref=e89] [cursor=pointer]':
              - generic [ref=e90]: en
            - link "Sign in" [ref=e92] [cursor=pointer]
        - generic [ref=e93]:
          - heading "Before you continue to Google" [level=1] [ref=e94]
          - generic [ref=e95]:
            - generic [ref=e96]:
              - text: We use
              - link "cookies" [ref=e97] [cursor=pointer]:
                - /url: https://policies.google.com/technologies/cookies?utm_source=ucbs&hl=en-IE
              - text: and data, including IP addresses, to
              - list [ref=e98]:
                - listitem [ref=e99]: Deliver and maintain Google services
                - listitem [ref=e100]: Track outages and protect against spam, fraud and abuse
                - listitem [ref=e101]: Measure audience engagement and site statistics to understand how our services are used and enhance the quality of those services
            - generic [ref=e102]:
              - text: If you choose to 'Accept all', we will also use cookies and data, including IP addresses, to
              - list [ref=e103]:
                - listitem [ref=e104]: Develop and improve new services
                - listitem [ref=e105]: Deliver and measure the effectiveness of ads
                - listitem [ref=e106]: Show personalised content, depending on your settings
                - listitem [ref=e107]: Show personalised ads, depending on your settings
              - generic [ref=e108]: If you choose to 'Reject all', we will not use cookies or IP addresses for these additional purposes.
            - generic [ref=e109]: Non-personalised content is influenced by things like the content that you’re currently viewing, activity in your active Search session, and your location. Non-personalised ads are influenced by the content that you’re currently viewing and your general location. Personalised content and ads can also include more relevant results, recommendations and tailored ads based on past activity from this browser, like previous Google searches. We also use cookies and data to tailor the experience to be age-appropriate, if relevant.
            - generic [ref=e110]: Select 'More options' to see additional information, including details about managing your privacy settings. You can also visit g.co/privacytools at any time.
        - generic [ref=e111]:
          - generic [ref=e112]:
            - button "Reject all" [ref=e113] [cursor=pointer]
            - button "Accept all" [ref=e114] [cursor=pointer]
          - link "More options for personalisation settings and cookies" [ref=e116] [cursor=pointer]:
            - generic "More options for personalisation settings and cookies" [ref=e117]: More options
        - generic [ref=e118]:
          - link "Privacy" [ref=e119] [cursor=pointer]:
            - /url: https://policies.google.com/privacy?hl=en-IE&fg=1&utm_source=ucbs
          - generic [aria-hidden] [ref=e120]: ·
          - link "Terms" [ref=e121] [cursor=pointer]:
            - /url: https://policies.google.com/terms?hl=en-IE&fg=1&utm_source=ucbs
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | 
  3  | // test.describe.configure({mode: "parallel"}); // to make every test run in parallel mode
  4  | // test.describe.configure({mode: "serial"}); // to make the test dependent in serial mode // if one test is dependent on other test then we will keep it in serial
  5  | 
  6  | test("@WEB popUp Validations", async ({page}) => {
  7  | 
  8  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  9  |     // await page.goto("www.google.com");
  10 |     // browser navigation
  11 |     // await page.goBack();
  12 |     // await page.goForward();
  13 | 
  14 |     await expect(page.locator("#displayed-text")).toBeVisible();
  15 |     await page.locator("#hide-texbox").click();
  16 |     await expect(page.locator("#displayed-text")).toBeHidden();
  17 | 
  18 | 
  19 |     // handle popups
  20 |     await page.locator("#alertbtn").click();
  21 |     page.on('dialog', dialog => dialog.accept()); // click on ok button we use dialog.accept() 
  22 | 
  23 |     await page.locator("#confirmbtn").click();
  24 |     page.on('dialog', dialog => dialog.dismiss()); // click on cancel button we use dialog.dismiss()
  25 | 
  26 |     // mouse hover
  27 |     await page.locator("#mousehover").hover();
  28 |   
  29 | 
  30 |     // Frames
  31 |     const framePage = page.frameLocator("#courses-iframe");
  32 | 
  33 |     await framePage.locator("li a[href*='lifetime-access']:visible").click();
  34 |     const textCheck = await framePage.locator(".text h2").textContent();
  35 |     console.log(textCheck.trim(" ")[1]);
  36 | })
  37 | 
  38 | test("screenshots & visual verifications", async ({page}) => {
  39 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  40 |     await expect(page.locator("#displayed-text")).toBeVisible();
  41 |     await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'})
  42 |     await page.locator("#hide-textbox").click();
  43 |     await page.screenshot({path: 'pageScreeenshot.png'})
  44 |     await expect(page.locator("#displayed-text")).toBeHidden();
  45 | })
  46 | 
  47 | // Initial screenshot -> store -> New screenshot compares both and check all the allignment and button etc and fails the test -> Visual Testing
  48 | 
  49 | test("Visual Testing", async ({page}) => {
  50 |     await page.goto("https://www.google.com/");
  51 |     await page.waitForLoadState('networkidle');
> 52 |     expect(await page.screenshot()).toMatchSnapshot('landing.png');
     |                                     ^ Error: A snapshot doesn't exist at /Users/omkar/Desktop/Playwright with Rahul/Lecture_1_Playwright_Automation/tests/moreValidations.spec.js-snapshots/landing-darwin.png, writing actual.
  53 | 
  54 | })
```