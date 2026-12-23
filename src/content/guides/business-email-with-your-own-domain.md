An address such as `hello@yourbusiness.com` needs two things: a domain that you own, and a company that runs the mailbox. You can set it up in an afternoon. These are the choices that matter, in the order you will meet them.

## Step 1: get the domain, in your own name

If you have a website, you already have a domain. Use that one.

If not, buy one. A normal `.com` costs about [$10 to $25 a year](https://websitesetup.org/website-maintenance-costs). Choose a name that you can say on the phone without spelling it. Register it yourself, on your own account and with your own card. If somebody else does it for you, read [what must be in your name](/guides/take-ownership-of-a-website) first.

## Step 2: choose who runs the mailbox

Published prices go from about [$1 to $8.40 a month](https://titan.email/business-email-price/) for each person.

- **Google Workspace:** choose it if your team already lives in Gmail and Google Drive.
- **Microsoft 365:** choose it if you work in Word, Excel and Outlook all day.
- **Zoho Mail:** choose it if you want good email at a low price and do not need the rest.

Do not use the free mailbox that came with your web hosting for anything important. If the website has a problem, your email can stop with it.

## Can you get it free?

Partly. Some providers have a free plan for a small team, with limits that change by country, so check the current page. You can also forward `hello@yourbusiness.com` to your Gmail. That is fine for receiving. When you reply, though, people may see your Gmail address, or your message may fail the checks. For quotes and invoices, pay for one mailbox.

## Step 3: plan the addresses before you pay

You pay for people, not for names. One mailbox can receive mail for several addresses.

- `ada@` for a person: a paid mailbox
- `hello@`, `accounts@`, `bookings@`: free extra names, or a shared mailbox

Two people with four names between them usually need two mailboxes and not six.

## Step 4: add the records

Your provider shows you a list of records to add where your domain is managed.

1. **MX** tells the world where to deliver your mail.
2. **SPF** says that this provider may send for you. Keep [only one SPF record](/guides/multiple-spf-records).
3. **DKIM** signs each message. Add the record, then go back and switch it on.
4. **DMARC** protects your name. Begin with `p=none`, and [move up safely](/guides/dmarc-policy-not-enabled).

If you already have email on this domain, changing the MX records moves your new mail at once. Copy the old messages first.

## Step 5: test before you print anything

Send a message to a Gmail account and one to an Outlook account, and reply from both. Check for three passes with the [two-minute check](/guides/why-business-emails-go-to-spam). Then change your cards, your signature and your Google profile.

## Step 6: tell the services that send for you

Your website form, shop, invoices and booking tool still send the old way. Update each one. We have steps for [WordPress forms](/guides/wordpress-contact-form-emails-going-to-spam), [Shopify](/guides/shopify-emails-going-to-spam) and [QuickBooks](/guides/quickbooks-invoices-going-to-spam).

## Keep it safe

- Turn on two-step login for everybody.
- Give two people administrator access.
- Use a recovery address that is not on the same domain.
- Close the mailbox on the day that somebody leaves.
- Turn on auto-renew. If [the domain expires](/guides/domain-expired-how-to-get-it-back), your email goes with it.

## Is it worth it for one person?

If you send quotes, yes. A customer who is deciding between two people will look at the address. It also means that the contacts and the history belong to the business and not to one phone.

If you would like it ready without touching a DNS setting, see [domain and business email setup](/services/domain-and-business-email). If you are only starting, our [branding package](/services/small-business-branding-package) includes it. Or [tell us the name you want](/#contact).
