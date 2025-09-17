import { browser, expect } from "@wdio/globals";

describe("Webdriverio main page", () => {
  //Homework #1/////////////////////

  xit("should show subtitle text is Introduction", async () => {
    await browser.url(`https://webdriver.io/docs/api`);

    let subtitle = await $(
      '//*[@id="__docusaurus_skipToContent_fallback"]/div/div/main/div/div/div[1]/div/article/div[2]/header/h1'
    );
    console.log("Subtitle text is: " + (await subtitle.getText()));

    await expect(subtitle).toHaveText("Introduction");
  });

  xit("should show Breadcrumbs text is Introduction", async () => {
    await browser.url(`https://webdriver.io/docs/api`);

    let breadcrumbsLink = await $(
      '//*[@id="__docusaurus_skipToContent_fallback"]/div/div/main/div/div/div[1]/div/article/nav/ul/li[2]/span'
    );
    console.log(
      "Breadcrumbs link text is: " + (await breadcrumbsLink.getText())
    );

    await expect(breadcrumbsLink).toHaveText("Introduction");
  });

  xit("should show WebDriver has a link", async () => {
    await browser.url(`https://webdriver.io/docs/api`);

    let hasLinkAttribute = await $(
      "#__docusaurus_skipToContent_fallback > div > div > main > div > div > div.col.docItemCol_FHxs > div > article > div.theme-doc-markdown.markdown > p:nth-child(2) > a:nth-child(1)"
    );
    let attr = await hasLinkAttribute.getAttribute("href");
    console.log("Link attribute is: " + attr);

    await expect(hasLinkAttribute).toHaveLink("/docs/api/webdriver");
  });

  xit("should show click on Search and set value 'all is done", async () => {
    await browser.url(`https://webdriver.io/docs/api`);

    let searchButton = await $(
      "#__docusaurus > nav > div.navbar__inner > div.navbar__items.navbar__items--right > div.navbarSearchContainer_Wykr > button"
    );
    await browser.pause(2000);
    await searchButton.click();
    await browser.pause(2000);

    let inputSearch = await $("#docsearch-input");
    await inputSearch.setValue("all is done");
    await browser.pause(2000);

    let resetButton = await $(`.DocSearch-Reset`);
    await resetButton.click();
    await browser.pause(2000);
  });

  //Homework #2/////////////////////

  xit("should show click on API and if elevent displayed", async () => {
    await browser.url(`https://webdriver.io`);

    let navLinkAPI = await $('//*[@id="__docusaurus"]/nav/div[1]/div[1]/a[3]');
    await browser.pause(2000);
    await navLinkAPI.click();
    await browser.pause(2000);

    const footerLink = await $('.footer a[href="/blog"]');
    await browser.pause(2000);
    await footerLink.scrollIntoView();

    let isEnabled = await footerLink.isEnabled();
    console.log("Is footer link Blog enabled: " + isEnabled);

    const paginationButton = await $('li a[href="/docs/api/protocols"]');
    await browser.pause(2000);
    await paginationButton.scrollIntoView();

    let displayed = await paginationButton.isDisplayed();
    console.log("Is pagination Button displayed: " + displayed); //true

    let clickable = await paginationButton.isClickable();
    console.log("Is pagination Button clickable:" + clickable); //true

    const outerHTMLPaginationButton = await $(
      'li a[href="/docs/api/protocols"]'
    ).getHTML();
    console.log("outerHTML :" + outerHTMLPaginationButton);

    const innerHTMLPaginationButton = await $(
      'li a[href="/docs/api/protocols"]'
    ).getHTML(false);
    console.log("outerHTML :" + innerHTMLPaginationButton);

    await paginationButton.click();
    await browser.waitUntil(
      async () => {
        return $("#webdriver-protocol").isDisplayed();
      },
      5000,
      "Webdriver protocol is displayed"
    );
  });
});
