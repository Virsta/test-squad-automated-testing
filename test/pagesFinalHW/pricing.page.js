class PricingPage {
  get pricingPageHeader() {
    return $(
      "[class='p-responsive container-xl text-center pt-7 pt-md-8 pt-lg-9 mb-5 mb-lg-9'] h1"
    );
  }
  get compareFeaturesLink() {
    return $('[href="#compare-features"]');
  }
  get compareFeaturesHeader() {
    return $(".h1");
  }

  async isPricingPageHeaderExist() {
    await this.pricingPageHeader.isDisplayed();
  }

  async scrollToCompareFeaturesLink() {
    await this.compareFeaturesLink.scrollIntoView();
  }

  async clickOnCompareFeaturesLink() {
    await this.compareFeaturesLink.click();
  }

  async isCompareFeaturesHeaderExist() {
    await this.compareFeaturesHeader.scrollIntoView();
  }
}

export default new PricingPage();
