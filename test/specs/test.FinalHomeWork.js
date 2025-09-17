import { browser, expect } from "@wdio/globals";
import MainPage from "../pagesFinalHW/main.page";
import RegistrationPage from "../pagesFinalHW/registrationPage";
import CopilotPage from "../pagesFinalHW/copilot.page";
import ResourcesPage from "../pagesFinalHW/resources.page";
import ConfirmationPage from "../pagesFinalHW/confirmation.page";
import SearchPage from "../pagesFinalHW/search.page";
import PricingPage from "../pagesFinalHW/pricing.page";

//////Final Home Task//////////

describe("Check github page", () => {
  xit("Sign up for Github", async () => {
    await browser.url(`https://github.com/`);

    await MainPage.clickOnSignUpBtn();
    await expect(RegistrationPage.title).toHaveText("Create your free account");

    await RegistrationPage.addValueInputEmail("example123@gmail.com");
    await browser.pause(2000);
    await RegistrationPage.addValueInputPassword("supepuperpassword123");
    await RegistrationPage.addValueInputUsername("SuperMan");

    const consent = await $("#wcpConsentBannerCtrl button");
    if (await consent.isDisplayed()) {
      await consent.click();
    }

    await RegistrationPage.openCountryDropdown();
    await RegistrationPage.selectCountry("Ukraine");

    const selectedText = await RegistrationPage.selectCountryButton.getText();
    await expect(selectedText).toContain("Ukraine");

    await RegistrationPage.clickOnCheckBox();
  });

  xit("Are bottom header and copilot header exist", async () => {
    await browser.url(`https://github.com/`);

    await MainPage.isHeaderDisplayed();
    await MainPage.isCopilotBtnDisplayed();
    await MainPage.clickOnCopilotBtn();
    await CopilotPage.isCopilotHeaderExist();

    const consent = await $("#wcpConsentBannerCtrl button");
    if (await consent.isDisplayed()) {
      await consent.click();
    }

    await CopilotPage.clickOnTryNowBtn();
  });

  xit("Check subscribe button", async () => {
    await browser.url(`https://github.com/`);

    await MainPage.isSubscribeBtnDisplayed();
    await MainPage.isSubscribeBtnClickable();
    await MainPage.clickOnSubscribeBtn();

    await expect(browser).toHaveUrl("https://resources.github.com/newsletter/");

    await ResourcesPage.isResourcesHeaderExist();
    await ResourcesPage.addEmail("lalala@gmail.com");

    const consent = await $("#wcpConsentBannerCtrl button");
    if (await consent.isDisplayed()) {
      await consent.click();
    }

    await ResourcesPage.selectCountryByVisibleText("Ukraine");
    await ResourcesPage.clickOnCheckBox();
    await ResourcesPage.clickOnSubscribeBtn();
    await ConfirmationPage.isConfirmationHeaderExist();
  });

  xit("Check search", async () => {
    await browser.url(`https://github.com/`);

    await MainPage.clickOnSearchBtn();
    await MainPage.setValueInSearchInput("act");
    await browser.keys("Enter");
    await browser.pause(2000);

    await expect(SearchPage.resultWithSearchWord).toHaveAttribute(
      "href",
      expect.stringContaining("act")
    );
  });

  it("Check navigation 'Pricing'", async () => {
    await browser.url(`https://github.com/`);

    await MainPage.clickOnNavPricing();
    await PricingPage.isPricingPageHeaderExist();
    await PricingPage.scrollToCompareFeaturesLink();
    await PricingPage.isCompareFeaturesHeaderExist();
  });
});
