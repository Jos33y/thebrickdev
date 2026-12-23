If messages from your WordPress contact form land in spam, or never arrive, the usual reason is how the website sends them. By default, WordPress asks the web server to send the email. The web server is not your mail provider, so the message arrives with no proof that it came from you.

You may be losing enquiries and not know it. Start with a test.

## Test it now

1. Fill in your own form with a real message.
2. Check the inbox, then the spam folder.
3. Look in your form plugin for saved entries. Some plugins keep a copy of every message, and some keep nothing.

If nothing was saved and nothing arrived, that enquiry is gone. Fix the sending first, and turn on saved entries on the same day.

## Fix 1: look at the "From" address

This is a common mistake. Some forms are set to send the message "from" the visitor's own address. To a mail service, that looks like your website is pretending to be somebody else.

Set the form like this:

- **From:** an address at [your own domain](/guides/business-email-with-your-own-domain), such as `website@yourbusiness.com`
- **Reply-To:** the visitor's email address
- **To:** the mailbox that you read

You can still press Reply and answer the visitor, because of the Reply-To line.

## Fix 2: send through a real mail service

Install an SMTP plugin and connect it to a proper sender. WPForms, which makes one of the popular form plugins, [gives the same advice](https://wpforms.com/why-your-contact-form-emails-are-going-to-spam-how-to-fix-it/). You have two good choices:

- **Your own mailbox provider,** such as Google Workspace or Microsoft 365. This is fine for a normal contact form.
- **A sending service.** This is better if the site also sends order emails, password resets or many notices.

Do not leave your mailbox password in a plugin if the provider offers a safer way to connect. If it offers an app password or a "sign in" button, use that.

## Fix 3: add the service to your domain records

Your domain has a public list of who may send email for it, called SPF, and a signature called DKIM. The service that you chose in Fix 2 will give you both. Add them where your domain is managed.

Keep only one SPF record. If you already have one, add the new service to the same line. [Two SPF records](/guides/multiple-spf-records) make the check fail for all your email.

## Check that it worked

Send the form to a Gmail address for one test. Open the message on a computer, click the three dots, then **Show original**. You want `PASS` beside SPF, DKIM and DMARC. If one fails, see [why business emails go to spam](/guides/why-business-emails-go-to-spam).

Then test again after every big update to the site or the form plugin. A form can stop working without any warning. Testing it should be part of [what you pay for in maintenance](/blog/website-maintenance-cost).

## If you only have ten minutes

1. Change the From address to your own domain.
2. Turn on saved entries.
3. Add a phone number beside the form.

That will not fix everything, but you will stop losing messages today.

If your site is not on WordPress, we have separate steps for [Wix](/guides/wix-form-not-sending-email) and [Squarespace](/guides/squarespace-form-submissions-not-received). If you are thinking about leaving WordPress, read [WordPress or a custom website](/blog/wordpress-vs-custom-website) first.

If you would like us to do it for you, [send us your website address](/#contact). Tell us which form plugin you use, if you know it.
