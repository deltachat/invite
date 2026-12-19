const kDefaultRoute = 'file://' + __dirname + '/index.html';

// browser language -> expected page language
Object.entries({
  'en': 'en', 'de': 'de', 'es': 'es', 'fr': 'fr', 'pl': 'pl', 'ru': 'ru',
  'zh-CN': 'zh', 'zh-TW': 'en', 'zh-HK': 'en',
}).forEach(function ([locale, lang]) {

  describe('DCInvite_Localize-' + locale, () => {

    let t;

    before(async () => {
      await DCVisit(kDefaultRoute, locale);
      t = await page.evaluate(() => t);
    });

    it('sets language', () => expect(page.locator('html')).toHaveAttribute('lang', lang));

    it('localizes title', () => expect(page).toHaveTitle(t.TitleText));

    it('localizes logo', () => expect(page.locator('.logo-text')).toHaveText('Delta Chat'));

    context('without info', () => {

      it('localizes say hello', () => expect(page.locator('#no-invite h2')).toHaveText(t.JoinText + ' Delta\u00a0Chat\u00a0👋'));

      it('localizes install', () => expect(page.locator('#no-invite .button')).toHaveText(t.InstallText));

    });

    context('with info', () => {

      before(() => DCVisit(kDefaultRoute + '#&a=alfa&n=' + Math.random().toString(), locale));

      it('localizes join', () => expect(page.locator('#join')).toHaveText(t.JoinText));

      it('localizes install', () => expect(page.locator('#invite [href="https://get.delta.chat"]')).toHaveText(t.InstallText));

      it('localizes chat', () => expect(page.locator('#dc-link')).toHaveText(t.ChatText));

      it('localizes other-device', () => expect(page.locator('summary')).toHaveText(t.OtherDeviceText));

    });

    context('with info (group)', () => {

      before(() => DCVisit(kDefaultRoute + '#&g=' + Math.random().toString(), locale));

      it('localizes group join', () => expect(page.locator('#join')).toHaveText(t.JoinGroupText));

    });

    context('with info (broadcast)', () => {

      before(() => DCVisit(kDefaultRoute + '#&b=' + Math.random().toString(), locale));

      it('localizes broadcast join', () => expect(page.locator('#join')).toHaveText(t.JoinGroupText));

    });

  });

});
