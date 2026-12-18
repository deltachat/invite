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

  context('broadcast', () => {

    const broadcast = Math.random().toString();

    before(() => DCVisit(kDefaultRoute + '#&a=alfa&n=username&b=' + broadcast));

    it('binds broadcast', () => expect(page.locator('#name')).toHaveText(broadcast));

  });

});
