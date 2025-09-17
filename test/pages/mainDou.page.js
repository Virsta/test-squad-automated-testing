class MainPage {

    get forumBtn() { return $('a[href="https://dou.ua/forums/"]')}
    get bandBtn() { return $ ('a[href="https://dou.ua/lenta/"]')}
    get salariesBtn() { return $('a[href="https://jobs.dou.ua/salaries/"]')}
    get searchInput () { return $ ('#txtGlobalSearch') }
    get gameDevBtn() { return $('[class="menu-site menu-site__gamedev"]') }
    get jobBtn() { return $('[href="https://jobs.dou.ua/"]') }
    get globalSearchBtn() { return $('#txtGlobalSearch') }

    async clickOnForumBtn() {
      await this.forumBtn.click ()
    }
    
    async clickOnBandBtn() {
      await this.bandBtn.click()
    }

    async clickOnGameDevBtn() {
      await this.gameDevBtn.click()
    }

    async setSearchInput(value) {
      await this.searchInput.addValue(value)
    }

    async clickOnsalariesBtn() {
      await this.salariesBtn.click()
    }

    async clickOnJobBtn() {
      await this.jobBtn.click()
    }

    async clickOnglobalSearchBtn() {
      await this.globalSearchBtn.click()
    }

    async setValueInglobalSearchBtn(value) {
      await this.globalSearchBtn.setValue(value)
    }

}

export default new MainPage()