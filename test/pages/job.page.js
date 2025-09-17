class JobPage {

  get searchBtn() { return $('[class="btn-search"]') }
  get exampleBtn() { return $('.example') }

  async clickOnsearchBtn() {
    await this.searchBtn.click()
  }
}

export default new JobPage()