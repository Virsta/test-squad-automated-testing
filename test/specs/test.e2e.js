import { browser, expect } from "@wdio/globals";
import LoginPage from "../pages/main.page";
import MainPage from "../pages/mainDou.page";
import GameDevPage from "../pages/gamedev.page";
import GameDevTopRatesPage from "../pages/gamedevToprates.page";

describe("Webdriverio main page", () => {
  ///Classwork///////////

  xit("done", async () => {
    await browser.url(`https://dou.ua/`);

    await MainPage.clickOnBandBtn();
    await browser.pause(2000);

    await MainPage.clickOnForumBtn();
    await browser.pause(2000);

    await MainPage.clickOnGameDevBtn();
    await browser.pause(2000);

    await GameDevPage.clickOnTopGameRateLink();

    expect(GameDevTopRatesPage.title).toHaveValue(
      "Матеріали на тему «топ ігор місяця»"
    );
  });

  xit("should show addValue command", async () => {
    await browser.url(`https://the-internet.herokuapp.com/login`);

    await LoginPage.setUsernameInput(123);
    await browser.pause(2000);

    await LoginPage.username.addValue("hello");
    await browser.pause(2000);

    await LoginPage.setPasswordInput("superpassword!");
    await browser.pause(2000);

    await LoginPage.clickOnLoginBtn();
  });

  xit("should have correct title", async () => {
    await browser.url("https://webdriver.io/");

    const title = await browser.getTitle();
    console.log(title);

    await expect(browser).toHaveTitle(
      "WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO"
    );
  });

  xit("should show addValue command", async () => {
    await browser.url(`https://the-internet.herokuapp.com/login`);

    let input = await $("#username");
    await input.addValue("hello");
    await browser.pause(2000);

    await input.addValue(123);
    await browser.pause(2000);

    await expect(input).toHaveValue("hello123");
  });

  xit("should show setValue command", async () => {
    await browser.url(`https://the-internet.herokuapp.com/login`);

    let input = await $("#username");
    await input.setValue("world");
    await browser.pause(2000);
    await input.setValue("hello");
    await browser.pause(2000);

    console.log(await input.getValue());
    await expect(input).toHaveValue("hello");
  });

  xit("should show click command", async () => {
    await browser.url(`https://the-internet.herokuapp.com/login`);

    let loginButton = await $(`.radius`);
    await browser.pause(2000);
    await loginButton.click();
    await browser.pause(4000);

    let inputUsername = await $("#username");
    await inputUsername.addValue("tomsmith");
    await browser.pause(2000);

    let inputPassword = await $("#password");
    await inputPassword.addValue("SuperSecretPassword");
    await browser.pause(4000);

    await loginButton.click();
    await browser.pause(4000);
  });

  xit("should show getAttribute command", async () => {
    await browser.url(`https://dou.ua/search`);

    let inputSearch = await $("#gsc-i-id1");
    let attr = await inputSearch.getAttribute("aria-label");
    console.log("Placeholder attribute is: " + attr);

    await inputSearch.setValue("Cat");
    attr = await inputSearch.getValue();
    await browser.pause(2000);
    console.log("Value attribute is" + attr);
  });

  xit("should show getLocation command", async () => {
    await browser.url(`https://dou.ua`);

    let inputSearch = await $("#txtGlobalSearch");
    let location = await inputSearch.getLocation();
    console.log("Location is" + location);

    let xLocation = await inputSearch.getLocation("x");
    console.log("Location by x is: " + xLocation);
  });

  xit("should show if an element is clickable", async () => {
    await browser.url(`https://webdriver.io`);

    const blogButton = await $('.button[href="/docs/gettingstarted"]');
    let clickable = await blogButton.isClickable();
    console.log("Is clickable:" + clickable); //true
  });

  xit("should show if an element is displayed", async () => {
    await browser.url(`https://webdriver.io`);

    const blogButton = await $('.button[href="/docs/gettingstarted"]');
    let displayed = await blogButton.isDisplayed();
    console.log("Is displayed: " + displayed); //true
  });

  xit("should show if an element is visible", async () => {
    await browser.url(`https://webdriver.io`);

    const blogButton = await $('.button[href="/docs/gettingstarted"]');
    let displayedInViewport = await blogButton.isDisplayed({
      withinViewport: true,
    });
    console.log("Is blog button displayed in viewport: " + displayedInViewport); //true

    const footer = await $('.footer__link-item[href="/docs/gettingstarted"]');
    let footerIsdisplayedInViewport = await footer.isDisplayed({
      withinViewport: true,
    });
    console.log(
      "Is blog button displayed in viewport: " + footerIsdisplayedInViewport
    ); //false
  });

  xit("should show if an element is enable", async () => {
    await browser.url(`https://webdriver.io`);

    const getStarterButton = await $('.button[href="/docs/gettingstarted"]');
    let isEnabled = await getStarterButton.isEnabled();
    console.log("Is get started button enabled: " + isEnabled); //true
  });

  xit("should show if an element is focused", async () => {
    await browser.url(`https://webdriver.io`);

    const getStarterButton = await $('.button[href="/docs/gettingstarted"]');
    let isFocused = await getStarterButton.isFocused();
    console.log("Is get started button enabled: " + isFocused);
    await browser.pause(2000);
    await getStarterButton.click();
    console.log("Is get started button focused after click: " + isFocused);
    await browser.pause(2000);
  });

  xit("should show movement to element action", async () => {
    await browser.url(`https://webdriver.io`);

    const getStarterLink = await $(
      '.footer__link-item[href="/docs/gettingstarted"]'
    );
    await browser.pause(2000);
    await getStarterLink.scrollIntoView();
    await browser.pause(2000);
  });

  xit("should show save screenshot command", async () => {
    await browser.url(`https://webdriver.io`);

    const getStarterLink = await $(
      '.footer__link-item[href="/docs/gettingstarted"]'
    );
    await browser.pause(2000);
    await getStarterLink.scrollIntoView();
    await browser.pause(2000);
    await getStarterLink.saveScreenshot("linkScreenshot.png");
  });

  xit("should switch to another window", async () => {
    await browser.url(`https://webdriver.io`);

    await browser.newWindow("https://google.com");
    await browser.pause(2000);

    await browser.switchWindow("https://webdriver.io");
    await browser.pause(2000);
  });

  xit("should show waitUntil command", async () => {
    await browser.url(`https://webdriver.io`);

    await browser.waitUntil(
      async () => {
        return $('.button[href="/docs/gettingstarted"]').isDisplayed();
      },
      5000,
      "Button is displayed"
    );
  });

  xit("should get html for certain elements", async () => {
    await browser.url(`https://webdriver.io`);

    const outerHTML = await $(".dropdown__menu").getHTML();
    console.log("outerHTML :" + outerHTML);

    const innerHTML = await $(".dropdown__menu").getHTML(false);
    console.log("outerHTML :" + innerHTML);
  });
});
