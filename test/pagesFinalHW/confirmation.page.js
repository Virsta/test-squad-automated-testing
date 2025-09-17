class ConfirmationPage {
  get confirmationHeader() {
    return $("#hero-section-brand-heading");
  }

  async isConfirmationHeaderExist() {
    await this.confirmationHeader.isDisplayed();
  }
}

export default new ConfirmationPage();
