class ResourcesPage {
  get resourcesHeader() {
    return $("#hero-section-brand-heading");
  }
  get inputEmail() {
    return $('[type="email"]');
  }
  get selectCountry() {
    return $("#country");
  }
  get checkBox() {
    return $("#gated-agree-marketingEmailOptin1");
  }
  get subscribeBtn() {
    return $('[type="submit"]');
  }

  async isResourcesHeaderExist() {
    await this.resourcesHeader.isDisplayed();
  }

  async addEmail(value) {
    await this.inputEmail.addValue(value);
  }

  async selectCountryByVisibleText(value) {
    const select = await this.selectCountry;
    await select.selectByVisibleText(value);
  }

  async getSelectedCountryValue() {
    const select = await this.selectCountry;
    return await select.getValue();
  }

  async clickOnCheckBox() {
    await this.checkBox.click();
  }

  async clickOnSubscribeBtn() {
    await this.subscribeBtn.click();
  }
}

export default new ResourcesPage();
