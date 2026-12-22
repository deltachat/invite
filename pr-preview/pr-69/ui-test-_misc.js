const kDefaultRoute = 'file://' + __dirname + '/index.html';

describe('DCInvite_Misc', () => {

  before(() => DCVisit(kDefaultRoute));

  it('shows hint to create links in the app', () => expect(page.locator('#no-invite')).toBeVisible());

  it('hides invite', () => expect(page.locator('#invite')).toBeHidden());

  context('address', () => {

    const address = Math.random().toString();

    before(() => DCVisit(kDefaultRoute + '#&a=' + address));

    it('binds address', () => expect(page.locator('#name')).toHaveText(address));

  });

  context('name', () => {

    const name = Math.random().toString();

    before(() => DCVisit(kDefaultRoute + '#&a=alfa&n=' + name));

    it('binds name', () => expect(page.locator('#name')).toHaveText(name));

  });

  context('group', () => {

    const group = Math.random().toString();

    before(() => DCVisit(kDefaultRoute + '#&a=alfa&n=username&g=' + group));

    it('binds group', () => expect(page.locator('#name')).toHaveText(group));

  });

  context('install', () => {

    const invite = 'FPR&a=alfa&n=' + Math.random().toString();

    before(async () => {
      await DCVisit(kDefaultRoute + '#' + invite);
      await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.click('#install');
    });

    it('copies invite link', async () => expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://i.delta.chat/#' + invite));

  });

  context('broadcast', () => {

    const broadcast = Math.random().toString();

    before(() => DCVisit(kDefaultRoute + '#&a=alfa&n=username&b=' + broadcast));

    it('binds broadcast', () => expect(page.locator('#name')).toHaveText(broadcast));

  });

});
