class GlobalSearchPage {

  get paginationBtn() { return $("[class='gsc-cursor-page gsc-cursor-current-page']") }
  get numberOfPaginationBtn() { return $('[aria-label="Сторінка 2"]') }

  async scrollTopaginationBtn() {
    await this.paginationBtn.scrollIntoView()
  }

  async clickOnpaginationBtn() {
    await this.paginationBtn.click()
  }

  async isDisplayednumberOfPaginationBtnn() {
    await this.numberOfPaginationBtn.isDisplayed()
  }
}

export default new GlobalSearchPage()