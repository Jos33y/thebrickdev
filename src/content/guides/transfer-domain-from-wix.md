You can move your domain from Wix to another company, and you do not have to close your website to do it. The transfer is a few clicks. The part that hurts people is email: when the domain moves, [your DNS records do not come with it](https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749), and business email stops until you add them again.

So do it in this order.

## Before you start: do you need to transfer at all?

If you only want to use the domain with a new website, you can often leave it at Wix and point it to the new site. That is faster and easier to undo.

Transfer it if you are closing the Wix account, if you want all your domains in one place, or if [somebody else owns the Wix account](/guides/take-ownership-of-a-website).

## Check that you are allowed to move it

Wix lists the rules for names such as `.com`. You cannot transfer within 60 days of:

- buying the domain
- moving it from another company
- changing the owner's contact details

The third one catches people. **Do not correct your name or email address the day before the move,** unless the address is one that you cannot open. The code will be sent there.

If the domain has expired, renew it first. Here is [how long you have](/guides/domain-expired-how-to-get-it-back).

## Step 1: save every DNS record

In your Wix account, open the domain's DNS settings and export the records. Take screenshots too. The ones that matter most are:

- **MX:** where your email is delivered
- **TXT:** SPF, DKIM, DMARC and proof for other services
- **CNAME:** shops, booking tools and newsletters

## Step 2: prepare the new company

Open the account in the business name, with an email address that is **not** at the domain you are moving. If something goes wrong with that domain, you must still be able to log in.

If the new company lets you add records before the transfer, add them now.

## Step 3: get the code from Wix

1. Unlock the domain and turn off private registration.
2. Open **Domains**, and click the actions icon beside the name.
3. Choose **Transfer away from Wix**, then **Transfer Domain**.
4. Click **I Still Want to Transfer**.

Wix sends a code, called an EPP or authorisation code, to the owner's contact email.

## Step 4: start the transfer

Give the code to the new company and pay. A transfer usually adds a year to the domain. Wix says it can take up to seven days. Do not cancel anything at Wix while you wait.

**For `.uk` and `.co.uk` it works differently.** There is no code. You change something called the IPS tag, and the new company tells you which one.

## Step 5: put the records back and test

As soon as the domain arrives:

1. Add the MX and TXT records from step 1.
2. Point the domain to your website.
3. Send an email in and an email out.
4. Check for `PASS` on [SPF, DKIM and DMARC](/guides/why-business-emails-go-to-spam).

Add only one SPF record. When people copy old records and also accept the new company's suggestions, they often end up with [two](/guides/multiple-spf-records).

## Choose the day

Do it on a quiet morning and not on a Friday evening. Tell your team that email may be slow. If you send invoices at the end of the month, do it in the second week.

## What does not move

The domain is only the name. Your Wix pages, form entries, contacts and shop orders stay at Wix. Export the lists before you close the account. The pages have to be built again somewhere else, so read [how long a website takes](/blog/how-long-does-it-take-to-build-a-website) and [what one costs](/blog/small-business-website-cost) before you set a closing date. If your forms are the reason for leaving, first try [these fixes](/guides/wix-form-not-sending-email).

If you would like us to move it, that is part of our [domain and business email service](/services/domain-and-business-email). [Tell us the domain](/#contact) and where your email is now.
