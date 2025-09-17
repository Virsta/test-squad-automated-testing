class CopilotPage {
  get copilotHeader() {
    return $(
      '[class="Stack width-full p-4 border rounded-3 color-bg-default"] h1'
    );
  }
  get tryNowBtn() {
    return $(
      '[class="Button--primary Button--large Button Button--fullWidth mt-3"]'
    );
  }

  async isCopilotHeaderExist() {
    await this.copilotHeader.isDisplayed();
  }

  async clickOnTryNowBtn() {
    await this.tryNowBtn.click();
  }
}

export default new CopilotPage();
