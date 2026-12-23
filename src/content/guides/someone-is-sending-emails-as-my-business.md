A customer calls about an invoice you never sent. Or your inbox fills with "message not delivered" notices for emails you did not write. Someone is using your business name. Here is what to do, starting with today.

## First, find out which of three things happened

Ask the customer to forward the fake email to you. Then look very closely at the address it came from, not only the name beside it.

1. **It is your exact address, and the message is in your Sent folder.** Somebody is probably inside your account. This is the most urgent case.
2. **It is your exact address, but you have no trace of it.** They are copying your address without having your password. This is called spoofing.
3. **It is almost your address.** For example, `yourbusines.com` with one letter missing, or a Gmail account with your business name on it. They are not using your domain at all.

If your Sent folder is empty but you are still not sure, treat it as the first case. An intruder can delete messages.

## If someone is inside your account

Do these in order, from a computer or phone you trust:

1. Change the password to one you have never used before.
2. Sign out of all other devices. Most mail services have a button for this in the security settings.
3. Turn on two-step login.
4. Check the forwarding settings and the mail rules. Intruders often leave a rule that sends them copies, or hides replies from you.
5. Check that the recovery phone number and email address are still yours.
6. Change the password anywhere else you used the same one, starting with your bank and [your domain account](/guides/take-ownership-of-a-website).

## Warn your customers today

Do not wait until you understand everything. A short message is enough:

> We have learned that someone is sending emails in our name. Please do not pay any invoice with new bank details unless you have confirmed it with us by phone, on the number you already have. We are sorry for the worry.

Send it by text message or phone as well as email, because the people you are warning have just learned not to trust your email.

If a customer has already paid, they should call their bank immediately. The sooner the bank knows, the better the chance of stopping the payment. Then report it to the police or the cybercrime unit in your country.

## If they are copying your address

By itself, email does not check that a sender is who they claim to be. You can add that check to your domain, and most mail services will respect it. It has three parts:

- **SPF** lists the services that are allowed to send your email.
- **DKIM** puts a signature on your real messages.
- **DMARC** tells other mail services what to do with messages that fail the first two.

The third one matters most here, and it is the one that is often left half finished. Many businesses have a DMARC setting that says "just watch". It looks like this:

```
v=DMARC1; p=none;
```

`p=none` means that fake messages are still delivered. To stop them, it has to say `p=quarantine`, which asks for them to go to spam, or `p=reject`, which asks for them to be refused.

> Do not jump straight to `p=reject`. If your invoices, newsletter or website forms are not set up properly, you will block your own email. Fix those first, move to `quarantine`, watch for a few weeks, then move to `reject`.

You can see where you stand with our [two-minute email check](/guides/why-business-emails-go-to-spam).

## If they are using a similar name

No setting on your domain can stop this, because the other domain is not yours.

- Look up the fake domain on [ICANN Lookup](https://lookup.icann.org/) and report it to the company that registered it. Include the email as evidence.
- If it is a Gmail or Outlook address, report it to Google or Microsoft.
- Consider buying the most likely misspellings of your own name before someone else does.

## Make the next attempt fail

The best protection is a rule that costs nothing: **bank details are never changed by email.** Tell your customers that you will always confirm a new account by phone. Use the same rule for your suppliers, because they can be copied too.

Then keep two-step login on for everyone with a business mailbox, and remove the accounts of people who have left.

For the technical part, start with our guide to the [DMARC policy](/guides/dmarc-policy-not-enabled), and check that you do not have [two SPF records](/guides/multiple-spf-records). Real invoices can look fake too, especially from [QuickBooks](/guides/quickbooks-invoices-going-to-spam) and [Xero](/guides/xero-invoices-going-to-spam). If you want it done for you, see our [email security service](/services/email-security).

If this is happening to you now and you would like help, [send us your domain name](/#contact). We can see from the public records whether your domain is open to copying, without needing any password.
