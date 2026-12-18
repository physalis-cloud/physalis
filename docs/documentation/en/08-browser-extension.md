---
title: Browser extension
order: 8
icon: RiPuzzle2Line
summary: Fill in credentials, 2FA codes, passkeys, profile and payment cards from your Physalis vault.
---

# Browser extension

The Physalis extension (Chrome / Firefox) brings your vault to the web: it
fills in your credentials and 2FA codes, offers to save the accounts you
create, generates strong passwords, handles site passkeys, and fills your
contact details and payment cards into forms.

> ✅ **Status**: the extension is **published on the stores** — Chrome Web
> Store and Firefox Add-ons. This page describes **version 0.9.5**.
> Install it from the banner in your dashboard or straight from your
> browser's store.

## Installation

The **installation banner** shows in your Physalis dashboard while the
extension is not detected, with a link to your browser's store. It goes
away as soon as the extension is installed.

Keyboard shortcut to open the extension: **Alt + Shift + P**.

## Signing in

Two ways to connect the extension to your account:

- **From the web**: sign in at `<your-slug>.physalis.cloud`. If the
  extension is installed, it **picks up your session automatically**.
  This is the only way for enterprise SSO or social sign-in accounts
  (without a Physalis password).
- **From the extension window**: Physalis email and password, plus the
  two-factor code **if your account has it enabled**.

### Sign-in duration

Chosen when you sign in (in the extension, or on the web sign-in page):

| Duration | Behaviour |
|---|---|
| **1 h / 4 h / 8 h** | Signed out after this long **without using** the extension, and at most 24 h after signing in |
| **Until locked** | Signed out when the computer locks or goes to sleep, and at most after 24 h |

Pick 1 h on a shared computer. Closing the browser always signs the
extension out.

One session per **installation**: signing in on Chrome does not close the
Firefox session, but a new sign-in in the same browser replaces the old
one.

### Managing sessions

In Physalis: **My account** → **Security & access** section → **Active
plugin sessions**. You see the open sessions and can revoke one, for
example if you forgot to sign out on a computer.

## Filling in a credential

On a sign-in form, the extension puts its **icon** in the field. Clicking
it opens, **below the field**, the menu of credentials saved for this site
(personal vault, team vaults, accounts and services of your projects). Pick
a line: the extension fills in, then submits the form.

- **Two-step sign-in** (username first, password on the next screen): the
  extension carries on with the next step by itself.
- **2FA code**: if the entry has two-factor authentication, the code is
  filled in on the screen that asks for it, right after.
- **Quick sign-in banner**: when your vault has a credential for the site,
  a banner at the top of the sign-in page offers to sign you in with one
  click. The site's other accounts are in its "Other accounts" drawer.
- **"Continue with Google"** and other third-party sign-ins: the extension
  remembers that a site opens with a given provider, and clicks the button
  for you next time.
- **Forms inside a frame** (an editor preview, a sign-in widget): supported
  when the frame belongs to the same site as the page.

The menu only asks your vault for the password once you pick a line, and
only opens on an action of yours. It never offers a credential from a site
other than the tab's.

## The extension window

Click the Physalis icon in the toolbar:

- **Search** and the **This site**, **Vault**, **Services**, **Accounts**
  tabs; favourites and recent entries first;
- the entry's card on the right: show, copy, edit, **Fill the page**
  (only for an entry of the tab's site);
- **password generator** and adding an entry;
- **2FA QR code**: on an entry of your personal vault, a button reads the
  QR code shown on screen and adds two-factor authentication to the entry.
  The image is read inside the extension and never sent;
- 🔔 **notifications** and news from your dashboard;
- 👤 **profile** and 💳 **payment cards** (see below).

## Creating an account on a site

On a sign-up form, the menu below the field offers:

- **Generate a strong password**: filled into the password field(s) and
  copied to the clipboard;
- **Use my username** and **Use my email**: those of your default profile,
  shown before they are filled in. The menu opens on the email field as
  well as on the username field.

When the form is sent, the extension offers to **save** the account — also
on sites that create the account without reloading the page.

## Saving a password

When you sign in or create an account with a credential your vault does not
know, a **banner** offers to save it in your personal vault. If the
password has changed, it offers to **update** the existing entry — in
place, including when it is a project account or service.

"**Don't ask again for this site**" adds the site to a list you can review
and edit in the extension's **Settings** (⚙).

## 2FA codes for sites

If an entry holds two-factor authentication (an `otpauth://` key), the
extension computes the code itself and fills it into the site's field — no
copy-paste. Non-standard settings (SHA-256, 8 digits, 60 s period) are
honoured. The secret is never sent to the page.

See [Vaults](vaults) to add two-factor authentication to an entry.

## Passkeys

When a site offers to create a **passkey**, the extension can store it in
your Physalis vault; when a site asks for a passkey to sign you in, it
offers the ones in your vault. Each creation and each sign-in is confirmed
in an extension window. Physical security keys (YubiKey…) stay with the
browser.

## Profile

The **profile** (👤) holds your contact details: first name, last name,
**username**, email, phone, company, job title, date of birth, address and
photo. You create and edit it in the extension or in your vault, and can
have several (personal, work); the **default** one shows when the extension
opens.

**Fill the page** completes the visible fields of the form: name,
address, phone, date of birth, profile photo… Nothing is sent: you review
and submit yourself.

## Payment cards

The 💳 icon lists the cards in your personal vault: name, brand, last
4 digits and expiry. Open a card to show or copy the cardholder, number,
expiry, security code and PIN (masked by default).

**Fill the page** completes the cardholder, number and expiry date of the
payment form, including the secure fields of payment providers (Stripe,
Adyen, Braintree…).

> 🔒 The **security code is never filled in**: type it yourself when you
> pay. Neither it nor the PIN ever leaves the extension window.

Cards are created and edited in your vault, on Physalis.

## Settings

In the extension, ⚙ **Settings**:

- **Automatic sign-in**: submit the form after filling it in;
- **In-page menu**: open the menu when clicking into an empty sign-in
  field (otherwise, only when clicking the icon);
- **Quick sign-in banner**: show it or not;
- **Sites ignored** for password saving;
- **Sign-in duration** and language (French, English, Spanish).

## Extension security

| Guarantee | Mechanism |
|---|---|
| Nothing is filled in without you | The menu, the banner and the window only fill on your click; a page cannot trigger a fill |
| No credential on a fake site | Your vault only returns a password for the site it belongs to |
| No leak into a hidden frame | Credentials only go to the main page (and its same-site frames), a card only to accepted payment frames; profiles and cards only fill visible fields |
| Nothing written to disk | Passwords, profiles and cards stay in memory, just long enough to show or fill them |
| Menus unreadable by the page | Menus and banners live in a closed Shadow DOM |
| Session token protected | Hashed (SHA-256) server-side; passkeys also require a non-exportable key specific to the installation |
| Checked origin | The extension API only accepts the Physalis extension's origins |
| Everything is logged | Every credential, profile or card read and every save is in the audit log |

The extension's privacy policy details what it sends, receives and keeps
on your computer.

## Going further

- [Vaults](vaults) — where the entries the extension uses live
- [Getting started](getting-started) — create your account and enable
  two-factor authentication
