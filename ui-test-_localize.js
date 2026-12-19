const kDefaultRoute = 'file://' + __dirname + '/index.html';

['en', 'de', 'es', 'fr', 'pl', 'ru', 'zh'].forEach(function (lang) {

  describe('DCInvite_Localize-' + lang, () => {

    let t;

    before(async () => {
      await DCVisit(kDefaultRoute, lang);
      t = await page.evaluate(() => t);
    });

    it('sets language', () => expect(page.locator('html')).toHaveAttribute('lang', lang));

    it('localizes logo', () => expect(page.locator('.logo-text')).toHaveText('Delta Chat'));

    context('without info', () => {

      it('localizes say hello', () => expect(page.locator('#no-invite h2')).toHaveText(t.sayHello + ' Delta\u00a0Chat\u00a0👋'));

      it('localizes install', () => expect(page.locator('#no-invite .button')).toHaveText(t.install));

      it('uses headline as title', () => expect(page).toHaveTitle(t.sayHello + ' Delta\u00a0Chat\u00a0👋'));

    });

    context('with info', () => {

      before(() => DCVisit(kDefaultRoute + '#&a=alfa&n=' + Math.random().toString(), lang));

      it('localizes join', () => expect(page.locator('#join')).toHaveText(t.sayHello));

      it('uses headline as title', async () => expect(page).toHaveTitle(await page.locator('#invite h2').textContent()));

      it('localizes install', () => expect(page.locator('#invite [href="https://get.delta.chat"]')).toHaveText(t.install));

      it('localizes chat', () => expect(page.locator('#dc-link')).toHaveText(t.openChat));

      it('localizes other-device', () => expect(page.locator('summary')).toHaveText(t.otherDevice));

    });

    context('with info (group)', () => {

      before(() => DCVisit(kDefaultRoute + '#&g=' + Math.random().toString(), lang));

      it('localizes group join', () => expect(page.locator('#join')).toHaveText(t.joinGroup));

    });

    context('with info (broadcast)', () => {

      before(() => DCVisit(kDefaultRoute + '#&b=' + Math.random().toString(), lang));

      it('localizes broadcast join', () => expect(page.locator('#join')).toHaveText(t.joinGroup));

    });

  });

});
