Your QuickBooks invoices go to spam because QuickBooks Online sends them from its own address, not yours. Your customer sees your business name, but the mail service sees a message from Intuit that says it is from you. Some mail filters do not like that.

The lasting fix is to send the invoice from your own address. How you do that depends on where your business email lives.

## Check which kind of problem you have

Send an invoice to yourself at a Gmail address and look at the sender.

- **It ends in** `intuit.com`**:** QuickBooks is sending for you. Go to the fix that matches your email below.
- **It is your own address:** your invoices already come from your own mailbox, so the problem is in your email settings. Go to "If it still lands in spam".

> You may read that you should add QuickBooks to your SPF record. That does not help when the message is sent from an Intuit address, because the mail service checks Intuit's domain and not yours.

## If your business email is on Google

QuickBooks Online lets you [connect one Gmail address](https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/use-gmail-address-send-invoices/L7bMJtO01_US_en_US) and send through it.

1. Open an invoice and choose **Review and send**.
2. Open the **From** list and choose **Add Gmail address**.
3. Sign in, and allow QuickBooks to send email on your behalf. If you leave that box empty, sending can fail.
4. Send one invoice to yourself and check the sender again.

If you pay Google for [email at your own domain](/guides/business-email-with-your-own-domain), sign in with that address and not a personal `@gmail.com` one. Your customer should see `accounts@yourbusiness.com`. QuickBooks' help page only says "Gmail", so test it with one invoice before you rely on it.

Then make sure Google is signing your email. In the Google admin console, turn on DKIM and add the record it gives you. Many businesses never finish this step.

## If your business email is on Microsoft 365 or anything else

QuickBooks' help pages describe connecting Gmail only, and its support team has said that [other providers are not available](https://quickbooks.intuit.com/learn-support/en-us/other-questions/send-invoice-using-my-company-email-not-gmail-or-intuit-possible/00/1104116). You have two choices.

**Send it yourself.** Save the invoice as a PDF, or copy its share link, and send it from your normal mailbox. It takes a minute, costs nothing, and works with every provider. For your five biggest customers, do this today.

**Use an app that connects to QuickBooks.** Several tools send invoices and reminders from your own domain for a monthly fee. This makes sense if you send dozens a week. Ask two questions first: does it send from my real domain, and what happens to my reminders if I stop paying?

Do not move your whole company to Google only to fix invoices.

## If you use QuickBooks Desktop

Desktop is different. It can send through Outlook or through a webmail account that you set up in its preferences, so messages may already come from your own address. In that case, your own domain settings do matter. Check them in the next section.

## If it still lands in spam

Once invoices come from your address, your own domain has to prove itself.

1. Send an invoice to a Gmail account and open it on a computer.
2. Click the three dots, then **Show original**.
3. Look for `PASS` beside SPF, DKIM and DMARC.

If one fails, fix that first. The most common causes are [two SPF records on one domain](/guides/multiple-spf-records), and DKIM that was never switched on. Our guide on [why business emails go to spam](/guides/why-business-emails-go-to-spam) goes through all of them.

## What to do for invoices you have already sent

Do not send the same invoice again from the same address. It will probably go to the same place. Send a short message from your normal mailbox:

> Hi, I sent invoice 1042 on Monday and I think it went to your spam folder. The sender was QuickBooks. I have attached a copy here. Could you mark the original as "not spam", so that the next one reaches you?

When a customer marks it as "not spam", their mail service is more likely to accept the next one. For large companies, ask who manages their email and have that person allow the sender.

## A safer habit

Fake QuickBooks invoices are a common trick, so some of your customers are right to be careful. If one has been sent in your name, read [what to do when someone copies your business email](/guides/someone-is-sending-emails-as-my-business). Put one line in your email signature: "Our bank details never change by email. If you are unsure, call us." Then a customer who finds your invoice in spam has a way to check it.

## Which fix should you choose?

- **A few invoices a month:** send them from your own mailbox.
- **Your email is on Google:** connect it to QuickBooks and turn on DKIM.
- **Many invoices, and your email is on Microsoft:** use a connected app.
- **Desktop:** check your own domain settings.

If you use Xero for another company, the cause is the same and the steps are different: see [Xero invoices going to spam](/guides/xero-invoices-going-to-spam). We can also set all of this up for you as part of our [email security service](/services/email-security).

If you would like someone to do it with you, [send us your domain name](/#contact) and tell us which QuickBooks you use. We can read your public email records without any password, and tell you what is missing.
