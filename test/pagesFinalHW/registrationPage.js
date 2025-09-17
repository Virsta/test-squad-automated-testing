class RegistrationPage {
  get title() {
    return $('[class="signups-rebrand__container-h1 color-fg-on-emphasis"]');
  }
  get inputEmail() {
    return $("#email");
  }
  get inputPassword() {
    return $("#password");
  }
  get inputUsername() {
    return $("#login");
  }
  get selectCountryButton() {
    return $('[aria-labelledby="country-dropdown-label"]');
  }
  get checkBox() {
    return $(
      '[data-target="signups-marketing-consent-fields.marketingConsentCheckbox"]'
    );
  }

  async clickOnsignUpBtn(value) {
    await this.signUpBtn.click(value);
  }

  async addValueInputEmail(value) {
    await this.inputEmail.addValue(value);
  }

  async addValueInputPassword(value) {
    await this.inputPassword.addValue(value);
  }

  async addValueInputUsername(value) {
    await this.inputUsername.addValue(value);
  }

  countryOption(value) {
    return $(`//li[contains(normalize-space(.), "${value}")]`);
  }

  async openCountryDropdown() {
    await this.selectCountryButton.waitForClickable();
    await this.selectCountryButton.click();
  }

  async selectCountry(value) {
    const option = await this.countryOption(value);
    await option.waitForDisplayed();
    await option.click();
  }

  async clickOnCheckBox() {
    await this.checkBox.click();
  }
}

export default new RegistrationPage();
