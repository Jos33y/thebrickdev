A domain may have only one SPF record. If yours has two, mail services do not add them together. The check fails with a permanent error, and that can affect every email you send, not only the newest service. The [SPF standard](https://www.rfc-editor.org/rfc/rfc7208) is clear about it.

The good news is that this is a five-minute fix: join them into one line.

## See if you have the problem

Look at your DNS records, at the company that manages your domain. Find the TXT records that begin with `v=spf1`. If there is more than one for the same name, you have it.

You can also search for "SPF lookup" and type your domain into any free checker. The error is usually called "multiple SPF records" or "PermError".

> Other TXT records are fine. You can have ten of them. The rule is only about those that begin with `v=spf1`.

## How it happens

You connect a new tool. Its instructions say "add this TXT record", so you do. Nobody told you that you already had one. It is very common after adding a newsletter tool, an invoice app or a new mailbox, or after [moving a domain](/guides/transfer-domain-from-wix).

## How to join them

Say you have these two:

```
v=spf1 include:_spf.google.com ~all
v=spf1 include:example-newsletter.com ~all
```

Make one record with both parts in the middle:

```
v=spf1 include:_spf.google.com include:example-newsletter.com ~all
```

The rules are simple:

1. `v=spf1` appears once, at the start.
2. Every `include:` goes in the middle.
3. The `all` part appears once, at the end.

If one record ends in `-all` and the other in `~all`, use `~all` while you test.

## Change it in the right order

1. Copy both old records into a note.
2. **Edit** one of them so that it holds everything.
3. Delete the other one.
4. Wait an hour, and check again.

Do not delete both first. That leaves you with none.

## Remove what you no longer use

SPF allows [no more than ten DNS lookups](https://www.rfc-editor.org/rfc/rfc7208). Each `include:` uses at least one, and some use several. If you go over ten, the check fails in the same way. While you are there, remove the newsletter tool that you left two years ago.

Some services no longer need an SPF line at all. Shopify, for example, takes care of it with [its own CNAME records](/guides/shopify-emails-going-to-spam). Read each service's current page before you add anything.

## Test every service

Send a message from each one to a Gmail address: your mailbox, your invoices, your website form. Open it on a computer, click the three dots, then **Show original**, and look for `PASS`. If your mailbox passes and your invoices do not, see our guides for [QuickBooks](/guides/quickbooks-invoices-going-to-spam) and [Xero](/guides/xero-invoices-going-to-spam).

## What to fix next

SPF is one of three. DKIM signs your messages, and DMARC tells mail services what to do with fakes. If a report says that your [DMARC policy is not enabled](/guides/dmarc-policy-not-enabled), do this SPF fix first and that one second. If people are already [sending fake emails in your name](/guides/someone-is-sending-emails-as-my-business), do both this week.

If your record is long and you are afraid to touch it, [send us the domain](/#contact). SPF is public, so we can read it and write the correct line for you. It is part of our [email security service](/services/email-security).
