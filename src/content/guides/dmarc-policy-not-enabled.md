You ran a check on your domain, or somebody sent you a report, and it says **"DMARC quarantine/reject policy not enabled"**. It sounds serious. It is not an emergency, and your email still works. It means that your domain is not protected against people who send fake emails in your name.

## What it means in plain words

DMARC is a public note on your domain. It tells other mail services what to do with a message that claims to be from you but cannot prove it. There are three possible answers:

- `p=none`: deliver it anyway, and send a report
- `p=quarantine`: put it in spam
- `p=reject`: refuse it

The warning means that you have the first one, or no note at all.

## Do you need to fix it today?

**Yes, soon,** if you send invoices, take donations, or have had fake emails sent in your name.

**There is no rush** if you are a small business with one mailbox. Still, put it on the list for this month.

**Never fix it in one step** by changing the record to `p=reject` and closing the tab. If your invoices or newsletters are not set up properly, you will block your own messages.

## How to fix it safely

### 1. List everything that sends email as you

Your mailbox, website forms, invoices, newsletters, booking tool, donation page, and the office scanner. People always forget one.

### 2. Make each one pass

Every service has a page called "authenticate your domain" or something similar. It gives you records to add. We have steps for [QuickBooks](/guides/quickbooks-invoices-going-to-spam), [Shopify](/guides/shopify-emails-going-to-spam) and [WordPress forms](/guides/wordpress-contact-form-emails-going-to-spam). Do this for each service on the list, then send yourself a test and check for `PASS`. Here is [the two-minute check](/guides/why-business-emails-go-to-spam).

### 3. Turn on reports and wait

Your record should have an address for reports:

```
v=DMARC1; p=none; rua=mailto:reports@example.org
```

Leave it for two to four weeks. The reports show who is sending email with your name. Use a free report reader, because the files are not made for people.

### 4. Move to quarantine

When all your real services pass:

```
v=DMARC1; p=quarantine; rua=mailto:reports@example.org
```

The warning should disappear from most tools now. Tell your team, and ask them to report anything that goes missing.

### 5. Move to reject

After a few quiet weeks, change it to `p=reject`. If your people write to mailing lists, staying at quarantine is a reasonable choice.

## Old advice to ignore

Many guides tell you to add `pct=10` and increase it slowly. The standard changed in May 2026, and [that tag was removed](https://dmarc.org/2026/05/ietf-publishes-updated-dmarc-specification/). Mail services that follow the new version ignore it, so your policy would apply to every message at once. Use the waiting time in step 3 instead.

## Where do I change it?

In the DNS settings, at the company that manages your domain. Look for a TXT record with the name `_dmarc`. If you see two of them, delete one, because with two of them, mail services ignore both. The same kind of mistake with SPF is [worse](/guides/multiple-spf-records).

## Will this stop all fake emails?

No. It stops people from using your exact address. It does not stop someone who registers a name that looks like yours. For that, see [what to do when someone sends emails as your business](/guides/someone-is-sending-emails-as-my-business).

Moving a domain to `p=reject` safely is part of our [email security service](/services/email-security). If you would like a second opinion before you change anything, [send us the domain](/#contact). The record is public, so we can read it without a password, and tell you which step you are on.
