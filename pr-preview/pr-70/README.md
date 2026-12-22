# Invite Links for Delta Chat

This repository contains the files for <https://i.delta.chat>
which is used to handle so called "Invite Links",
an alternative to get in contact **remotely** if you are not face-to-face.

You can share these links over any 3rd party platform that allows direct messaging.
Avoid sharing the links publicly.

If recipients tap the links, they are
either offered to install Delta Chat and tap an "Open Chat" link
or, depending on the platform, an installed Delta Chat opens directly.
In that case, the page is not even loaded, so it does not matter if the server is down.

Alternatively, you can scan a QR code to continue on another device
that may or may not have Delta Chat installed (the QR code contains the URL again).

Example:

```
https://i.delta.chat/#807051AD3E806754D35B209D788D9A0DDEAC3DB7&a=alice%40example.org&n=&i=7c5GSncKpIf&s=56k2HTPQCMd
```

The links contain the same data as Delta Chat's [OPENPGP4FPR](https://github.com/deltachat/interface/blob/master/uri-schemes.md#openpgp4fpr-) QR codes,
but with OPENPGP4FPR scheme removed.

To create real invite links,
open Delta Chat and select **QR code → Share Invite Link**

## Privacy

All data are added to the [URI Fragment](https://en.wikipedia.org/wiki/URI_fragment),
the part after the `#`, which browsers never send to the server.

<https://i.delta.chat> does not get any user data that way
and only exists to deliver some static files.

To check that yourself:
all code is in the one `<script>` at the end of [`index.html`](index.html), easy to read;
the only other script is the QR code generator `qr.min.js`, compiled from [`qr-src`](qr-src).
The CSS in `index.html` loads nothing, there is no `url()` or `@import`.
Also, the network tab of your browser's developer tools shows
that the page makes no requests after loading.


## Translations

The texts are in `texts` at the end of [`index.html`](index.html).
To add a language, copy the `en` block, translate the texts
and add the language code to the list in [`ui-test-_localize.js`](ui-test-_localize.js).
The page uses the first browser language it has texts for, English otherwise.


## Developing

You can clone this repository, edit the files and open `index.html` -
as everything's static[^1], you can test and play around.
Even "Open Chat" should work if Delta Chat is installed.

However, note, that local or other server's links cannot open Delta Chat directly.

To try an invite, add one after the `#`,
e.g. `index.html#807051AD3E806754D35B209D788D9A0DDEAC3DB7&a=alice%40example.org&n=Alice`,
and reload the page - changing only the part after the `#` does not reload it.
To try another language, change the language order in your browser's settings.

To run the tests, use `npm install` and `npm test`.

[^1]: if you want to change the qr code library `qr.min.js`, you instead need to edit its source in `qr-src` and then run `npm run build-qr-generator` to recompile it.
