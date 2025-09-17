import { browser, expect } from "@wdio/globals";
import MainPage from "../pages/mainDou.page";
import SalaryPage from "../pages/salary.page";
import JobPage from "../pages/job.page";
import GlobalSearchPage from "../pages/globalSearch.page";

describe("Dou.ua main page", () => {
  ////Homework #4/////

  xit("Check dou.ua page", async () => {
    await browser.url(`https://dou.ua/`);

    await MainPage.clickOnsalariesBtn();
    await browser.pause(2000);

    expect(SalaryPage.subtitle).toHaveValue("I Квартиль");

    await MainPage.clickOnJobBtn();
    await browser.pause(2000);

    await expect(JobPage.searchBtn).toBeDisplayed();

    await JobPage.clickOnsearchBtn();
    await browser.pause(2000);

    await expect(JobPage.exampleBtn).toHaveText(
      expect.stringContaining("Швидкий перехід:")
    );

    await MainPage.clickOnglobalSearchBtn();
    await browser.pause(1000);

    await MainPage.setValueInglobalSearchBtn("новини");
    await browser.pause(1000);
    await browser.keys("Enter");

    await GlobalSearchPage.scrollTopaginationBtn();
    await GlobalSearchPage.isDisplayednumberOfPaginationBtnn();
  });
});
