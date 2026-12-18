const kDefaultRoute = 'file://' + __dirname + '/index.html';

['en', 'de', 'fr', 'ru'].forEach(function (lang) {

  describe('DCInvite_Localize-' + lang, () => {

    let t;

    before(async () => {
      await DCVisit(kDefaultRoute + '?lang=' + lang);
      t = await page.evaluate(() => t);
    });

    it('sets language', () => expect(page.locator('html')).toHaveAttribute('lang', lang));

    it('localizes title', () => expect(page).toHaveTitle(t.TitleText));

    it('localizes logo', () => expect(page.locator('.logo-text')).toHaveText('Delta Chat'));

    context('without info', () => {

      it('localizes create-hint', async () => expect(await page.locator('#no-invite p').innerHTML()).toEqual(t.CreateText));

    });

    context('with info', () => {

      before(() => DCVisit(kDefaultRoute + '?lang=' + lang + '#&a=alfa&n=' + Math.random().toString()));

      it('localizes join', () => expect(page.locator('#join')).toHaveText(t.JoinText));

      it('localizes download', () => expect(page.locator('#invite [href="https://get.delta.chat"]')).toHaveText(t.DownloadText));

      it('localizes chat', () => expect(page.locator('#dc-link')).toHaveText(t.ChatText));

      it('localizes other-device', () => expect(page.locator('summary')).toHaveText(t.OtherDeviceText));

    });

    context('with info (group)', () => {

      before(() => DCVisit(kDefaultRoute + '?lang=' + lang + '#&g=' + Math.random().toString()));

      it('localizes group join', () => expect(page.locator('#join')).toHaveText(t.JoinGroupText));

    });

    context('with info (broadcast)', () => {

      before(() => DCVisit(kDefaultRoute + '?lang=' + lang + '#&b=' + Math.random().toString()));

      it('localizes broadcast join', () => expect(page.locator('#join')).toHaveText(t.JoinGroupText));

    });

  });

});
