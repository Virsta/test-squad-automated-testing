class MainPage {
  get signUpBtn() {
    return $(
      '[href="/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F&source=header-home"]'
    );
  }
  get header() {
    return $(".Primer_Brand__CTABanner-module__CTABanner-container___iRzd1 h2");
  }
  get copilotBtn() {
    return $('[class="CtaForm CTAForm-footer"] a');
  }
  get subscribeBtn() {
    return $('[class="btn-mktg mb-4 btn-muted-mktg"]');
  }
  get searchBtn() {
    return $('[aria-label="Search or jump to…"]');
  }
  get searchInput() {
    return $("#query-builder-test");
  }
  get navPricing() {
    return $('[href="https://github.com/pricing"]');
  }

  async clickOnSignUpBtn() {
    await this.signUpBtn.click();
  }

  async clickOnsignUpBtn() {
    await this.signUpBtn.click();
  }

  async isHeaderDisplayed() {
    await this.header.scrollIntoView();
  }

  async isCopilotBtnDisplayed() {
    await this.copilotBtn.isDisplayed();
  }

  async clickOnCopilotBtn() {
    await this.copilotBtn.click();
  }

  async isSubscribeBtnDisplayed() {
    await this.subscribeBtn.scrollIntoView();
  }

  async isSubscribeBtnClickable() {
    await this.subscribeBtn.isClickable();
  }

  async clickOnSubscribeBtn() {
    await this.subscribeBtn.click();
  }

  async clickOnSearchBtn() {
    await this.searchBtn.click();
  }

  async setValueInSearchInput(value) {
    await this.searchInput.setValue(value);
  }

  async clickOnNavPricing() {
    await this.navPricing.click();
  }
}

export default new MainPage();
