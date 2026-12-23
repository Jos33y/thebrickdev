If your customers keep saying "it went to junk", the reason is usually the sender. Xero emails your invoices from its own address, `messaging-service@post.xero.com`. Your name is on it, but nothing in the address belongs to you.

As of December 2026 you cannot change that inside Xero. You can still make sure your invoices are seen.

## Will Xero let you send from your own domain?

It is working on it. On 21 October 2026, Xero marked the request as [in development](https://productideas.xero.com/forums/967115-invoices-quotes/suggestions/44960536-xero-mail-send-as-company-name-com-not-message), and gave no release date. Almost 500 people have voted for it. Until it arrives, use one of the fixes below.

> Changing your SPF record will not fix invoices that Xero sends. The message comes from Xero's domain, so the mail service checks Xero's records and not yours.

## Fix 1: set the sender name and reply address

This takes two minutes and does not cost anything. In Xero's email settings, set the sender name to the business name that your customers know, and set the reply-to address to a mailbox that somebody reads.

It does not change the sending address. It does help people to recognise you, open the message and reply to it. All of those help the next one arrive.

## Fix 2: send important invoices from your own mailbox

This is the most reliable fix today.

1. In Xero, open **Sales**, then **Invoices**, and open the draft invoice.
2. Click the arrow beside **Approve & email**.
3. Choose the PDF, or the option to get a link.
4. Send it from your normal email.
5. Go back to the invoice and [mark it as sent](https://trove.works/send-xero-invoice-from-your-own-email/), so that your overdue reminders still go out.

People often forget the last step, and then wonder why Xero never chased the customer.

If you copy the link, your customer can still pay online in the usual way.

## Fix 3: use a connected app

If you send many invoices, some apps connect to Xero and send from your own domain. Check these before you pay:

- Does the customer see your real address, such as `accounts@yourbusiness.co.uk`?
- Does it also send statements and reminders, or only invoices?
- Will Xero show the invoice as sent?
- What will you do with it when Xero releases its own version?

The last question matters. Do not sign a long contract for something that Xero has said it is building.

## Fix 4: ask your biggest customers to allow the sender

For a large customer, one email to their IT team can solve it for good:

> Our invoices are sent by Xero from messaging-service@post.xero.com. They are going to your junk folder. Could you please allow this sender for our account?

Ask them to allow that exact address. Fraudsters have used [addresses that look almost the same](https://blog.xero.com/news-events/staying-safe-online/), such as one without the dot after "post". If somebody is doing that to your own name, here is [what to do](/guides/someone-is-sending-emails-as-my-business).

## Before you switch, check your own email

Fixes 2 and 3 send from your domain, so your domain has to be in good order. Otherwise you will move the problem instead of solving it.

1. Send a message from your business address to a Gmail account.
2. Open it on a computer, click the three dots, then **Show original**.
3. Look for `PASS` beside SPF, DKIM and DMARC.

If you see three passes, go ahead. If one fails or is missing, [fix it first](/guides/why-business-emails-go-to-spam). Having [two SPF records](/guides/multiple-spf-records) is a common reason. This also prepares you for the day Xero lets you send from your own domain, because you will need the same records.

## How to tell if invoices are being missed

Look at the invoices that are overdue and still have not been opened. Xero shows when a customer has viewed an online invoice. If a customer who normally pays on time has not opened the last two, do not send another reminder. Call them. The invoice is probably in junk, and so is the reminder.

## What we would do

- **Under 20 invoices a month:** use Fix 1 and Fix 2.
- **One large customer who never receives them:** use Fix 4.
- **Many invoices and slow payments:** use Fix 3, on a monthly plan.

QuickBooks has the same problem with a different fix, so we wrote a [separate guide for QuickBooks](/guides/quickbooks-invoices-going-to-spam). If you would like your domain made ready before Xero releases its update, that is what our [email security service](/services/email-security) does.

If you are not sure about your domain, [send us the name](/#contact). SPF and DMARC are public, so we can check them without access to your Xero or your email.
