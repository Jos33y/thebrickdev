You send a quote, the customer says nothing arrived, and it turns out to be in the spam folder. The usual cause is not your wording. It is that the receiving server cannot confirm the message really came from you.

You can check that yourself in two minutes.

## The two-minute check

1. Send a message from your business address to a Gmail account.
2. Open it in Gmail on a computer.
3. Click the three dots beside Reply, then **Show original**.
4. Read the lines for SPF, DKIM and DMARC at the top.

You want to see `PASS` on all three. If one says `FAIL`, or is missing, start there.

## What the three checks mean

- **SPF** is a public list of the services allowed to send email for your domain.
- **DKIM** is a signature added to each message, which proves that it was not changed on the way.
- **DMARC** checks that SPF or DKIM matches the address people see, and says what to do with messages that fail. If a report says that your [DMARC policy is not enabled](/guides/dmarc-policy-not-enabled), start with that guide.

Google requires [SPF or DKIM from everyone](https://support.google.com/a/answer/81126) who sends to personal Gmail accounts, and all three from bulk senders. Google counts you as a bulk sender at [close to 5,000 messages a day](https://support.google.com/mail/answer/14229414?hl=en). It also recommends that everybody sets up all three, and so do we.

## The usual causes, in the order we check them

### 1. A service you use is not on your SPF list

Your mailbox may pass while your invoices fail, because the invoices are sent by another service. List everything that sends as you: your mailbox provider, website forms, invoicing, newsletters and booking tools. We have steps for [QuickBooks](/guides/quickbooks-invoices-going-to-spam), [Xero](/guides/xero-invoices-going-to-spam) and [Shopify](/guides/shopify-emails-going-to-spam). Each one has a setup page with the record it needs.

### 2. You have two SPF records

This happens when a new service says "add this record" and nobody merges it with the old one. A domain must have only one SPF record. With two, the check fails for everything. Our guide to [multiple SPF records](/guides/multiple-spf-records) shows how to join them. Put all the services in one line:

```
v=spf1 include:_spf.google.com include:example-newsletter.com ~all
```

SPF also allows no more than ten DNS lookups. If you have collected many services over the years, remove the ones you no longer use.

### 3. DKIM was never switched on

Many providers give you the DKIM record but do not turn on signing until you go back and press a button. Add the record, wait for it to appear, and return to finish the step.

### 4. Your website sends mail by itself

A contact form that sends straight from the web server often fails every check. Send it through your mailbox provider or a proper email service instead. Set the customer's address as **Reply-To**, never as the sender. Here are the steps for [WordPress forms](/guides/wordpress-contact-form-emails-going-to-spam).

### 5. People mark your messages as spam

Records prove who you are. They do not make people want the message. Google tells senders to keep reported spam [below 0.1%, and never reach 0.3%](https://support.google.com/a/answer/14229414?hl=en-GB). Write only to people who expect to hear from you, and make it easy to stop.

## After the fix

DNS changes can take from a few minutes to a day or two. Repeat the two-minute check, and test from each service that sends as you, not only from your mailbox.

Do not expect every message to move to the inbox on the same day. If your domain has been failing checks for months, mail services need time to see good messages from it.

> No one can honestly promise the inbox. What you can control is passing all three checks and writing to people who want to hear from you.

## When to ask for help

Fix it yourself if you have one mailbox and one or two services. Ask for help if you have many services, more than one person editing the DNS, or messages that fail only sometimes.

This is what our [email security service](/services/email-security) covers. If you would like us to look, [send us your domain](/#contact). SPF and DMARC are public records, so we can read them without any of your passwords.
