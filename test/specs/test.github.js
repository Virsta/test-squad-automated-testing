import { browser, expect } from "@wdio/globals";

describe("Webdriverio main page", () => {
  ////Homework #3 - test github////
  ///Test-cases in file 'homework_3_testGitHub.txt'

  xit("Sign up for Github with email", async () => {
    await browser.url(`https://github.com/`);

    let inputEmail = await $("#hero_user_email");
    await inputEmail.click();
    await browser.pause(2000);
    await inputEmail.setValue("you@gmail.com");

    let signUpButton = await $(
      "[class='Primer_Brand__Button-module__Button___lDruK Primer_Brand__Button-module__Button--primary___xIC7G Primer_Brand__Button-module__Button--size-medium___EyCyw CtaForm-primaryAction CtaFormControl-button js-hero-action']"
    );
    await signUpButton.click();
    await browser.pause(1000);
    await expect(browser).toHaveUrl(
      "https://github.com/signup?source=form-home-signup&user_email=you%40gmail.com"
    );
  });

  xit("Verify search results for keyword 'car'", async () => {
    await browser.url(`https://github.com/`);

    let searchButton = await $(
      "header button[class='header-search-button placeholder input-button form-control d-flex flex-1 flex-self-stretch flex-items-center no-wrap width-full py-0 pl-2 pr-0 text-left border-0 box-shadow-none']"
    );
    await searchButton.click();
    await browser.pause(1000);

    const searchInput = await $("#query-builder-test");
    await searchInput.setValue("car");
    await browser.keys("Enter");

    await browser.pause(1000);
    await expect(browser).toHaveUrl(expect.stringContaining("car"));
  });

  xit("Sign in to Github with invalid credential", async () => {
    await browser.url(`https://github.com/`);

    let signInButton = await $(
      '[class="HeaderMenu-link HeaderMenu-link--sign-in HeaderMenu-button flex-shrink-0 no-underline d-none d-lg-inline-flex border border-lg-0 rounded px-2 py-1"]'
    );
    await signInButton.click();
    await browser.pause(1000);

    let inputUsername = await $("#login_field");
    await inputUsername.addValue("hhh@gmail.co");
    await browser.pause(1000);

    let inputPassword = await $("#password");
    await inputPassword.addValue("123");
    await browser.pause(1000);

    let submitButton = await $('input[type="submit"]');
    await submitButton.click();
    await browser.pause(1000);

    const warning = await $("[class='js-flash-alert']");
    let displayed = await warning.isDisplayed();
    console.log("Is warning displayed: " + displayed);
  });

  xit("Check that the page scrolls to the footer and contains working links", async () => {
    await browser.url(`https://github.com/`);

    const footerLink = await $('[href="https://github.community"]');
    await browser.pause(2000);
    await footerLink.scrollIntoView();
    await footerLink.click();

    await browser.pause(2000);
    await expect(browser).toHaveUrl(expect.stringContaining("community"));

    let subtitle = await $('[class="color-fg-default no-underline"]');
    console.log("Subtitle text is: " + (await subtitle.getText()));

    await expect(subtitle).toHaveText("GitHub Community");
  });

  xit("Verify that the recommended pricing plan is displayed on GitHub Pricing page.", async () => {
    await browser.url(`https://github.com/`);

    const navPricingLink = await $(
      '[class="HeaderMenu-link no-underline px-0 px-lg-2 py-3 py-lg-2 d-block d-lg-inline-block"]'
    );
    await navPricingLink.click();

    const recommendedPlan = await $(
      '[class="height-full position-relative rounded-3 px-2 pt-5 pb-2 js-pricing-plan js-forced-recommended-plan pricing-recommended-plan"]'
    );
    let displayedInViewport = await recommendedPlan.isDisplayed({
      withinViewport: true,
    });
    console.log(
      "Is recommended plan displayed in viewport: " + displayedInViewport
    );
  });
});
