Order confirmations and shipping emails from your Shopify store land in spam mostly because your domain has not given Shopify permission to send for it. Until you do, Shopify may [change your sender address](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-your-email) to something like `store+123@shopifyemail.com`, and your customer sees a sender they do not recognise.

It takes about twenty minutes to fix, plus some waiting.

## Look at what your customer sees

Place a small test order with a Gmail address and open the confirmation.

- **The sender is** `store+numbers@shopifyemail.com`**:** your domain is not authenticated. Do step 1 and step 2.
- **The sender is your Gmail, Outlook or Yahoo address, or was changed from it:** Shopify cannot authenticate a free address for you. You need [email at your own domain](/guides/business-email-with-your-own-domain) first.
- **The sender is already your own domain:** go to step 3.

## Step 1: use an address at your own domain

In your Shopify admin, open **Settings**, then **Notifications**. Set the sender email to an address such as `orders@yourstore.com`. It must be a mailbox that works, because customers will reply to it.

## Step 2: authenticate the domain

If you bought the domain through Shopify, the records are [set up for you](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-your-email). If you bought it somewhere else:

1. On the same Notifications page, click **authenticate your domain**.
2. Shopify gives you some CNAME records. Copy them exactly.
3. Add them where your domain is managed, such as GoDaddy or Namecheap. This is often not the same company that runs your mailbox.
4. Check that you have a DMARC record. If you have none, a simple one with `p=none` is enough to start.

Shopify says that its CNAME records [take care of SPF](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/email-rewrites) as well, so do not add a second SPF record for it. Two of them break the check for all your email. Here is [how to fix multiple SPF records](/guides/multiple-spf-records) if you already have that problem.

> If you already use a strict DMARC policy and have not added Shopify's records, your order emails can be refused. Add the records first. Our guide to the [DMARC policy warning](/guides/dmarc-policy-not-enabled) explains the safe order.

## Step 3: test it properly

Wait a day, place another test order and open the email on a computer. Click the three dots, then **Show original**. You want `PASS` beside SPF, DKIM and DMARC. The [two-minute check](/guides/why-business-emails-go-to-spam) explains what each one means.

## Your email app is separate

If you send offers through Klaviyo, Omnisend, Mailchimp or another app, that app has its own records. Your order emails can pass while your newsletters fail. Repeat the steps in every app that sends for you.

## If everything passes and it still goes to spam

Then it is about reputation and not records.

- **Stop emailing people who never open.** Old lists do the most harm.
- **Keep order emails plain.** A receipt with three banners and a discount looks like advertising.
- **Do not send offers to people who did not ask.** Their complaints also hurt your receipts.
- **Slow down on a new domain.** Do not send to ten thousand people in the first week.

## What to tell customers today

While you fix it, add one line to the page that appears after checkout: "Your confirmation comes from orders@yourstore.com. Please check your spam folder." It will save you a day of "did my order go through?" messages.

## Is Shopify the problem?

No. The same thing happens with [QuickBooks invoices](/guides/quickbooks-invoices-going-to-spam), [Xero invoices](/guides/xero-invoices-going-to-spam) and [WordPress forms](/guides/wordpress-contact-form-emails-going-to-spam). Any service that sends for you needs permission from your domain. If you are thinking about moving for other reasons, read [Shopify or a custom website](/blog/shopify-vs-custom-website) before you do.

If you would like it done for you, that is our [email security service](/services/email-security). [Send us your store address](/#contact), and we will tell you which record is missing.
