# Contributing

## Adding a deal

New additions are stopped for this year. Hope you had a great time this Black Friday. See you next year. Submissions open about a month before next Black Friday, so you have plenty of time to list your deals.

## The rules

A deal is listed when all of these hold:

- **It is a real Black Friday 2026 deal** on a product a developer would use, stated on the page you link to.
- **The link is the seller's own https page.** Link shorteners and affiliate networks are refused. Referral and tracking parameters (`ref`, `via`, `aff`, `utm_*` and similar) are removed from the stored link.
- **The dates are real.** Start and end in `YYYY-MM-DD`. The end date can be left empty if the deal has none. The deal has not ended, it is running at some point in the Black Friday sale weeks, and it lasts no longer than 60 days. Deals that started early or run on into December are welcome.
- **The discount is specific.** "40% off annual plans" or "$50 off", in 60 characters or fewer. A percentage must be between 1 and 100.
- **The description is plain.** One sentence on what the product is, 160 characters or fewer, no sales copy.
- **A logo helps, and is optional.** A link to your product's logo or app icon: square, at least 128 pixels wide, png, jpg or webp. If you leave it empty, the icon your site declares is used.
- **The image is yours, and optional.** A link to your own banner or social image: png, jpg or webp, up to 5 MB. If you leave it empty, the social image from your page is used. It sits next to your deal on [dev.express](https://dev.express/black-friday/). The site keeps its own copy, so your server is not hit on every visit.
- **It is not already listed.**

Never listed: general retail (clothing, watches, beauty, household goods), gambling, adult content, crypto and get-rich schemes. The list is for software and tools that developers, founders and AI builders use.

## What the reply means

| Reply | Meaning | What to do |
|---|---|---|
| "is live" | The deal is in the README and on dev.express. A pull request is merged; a form issue is closed | Nothing. A star or a share is welcome; your listing stays either way |
| "nearly there" | A line is missing or malformed | Edit your file in the pull request (Files changed, the three dots, Edit file), or edit your issue if you used the form; it gets looked at again by itself |
| "nearly in" | Everything looks right, but the link would not open automatically | Nothing; you will get a reply once the maintainer has looked |
| "not one for this list" | The deal breaks a rule | Reply there if you think we got it wrong |

## Changing a deal that is already listed

Open a pull request that edits the deal's file in `deals/`. A change to a deal that is already listed is looked at by the maintainer, not merged automatically.

## Changing the code

```bash
npm test          # the review rules
npm run build     # regenerate the README tables and data/site.json
```

`data/site.json` is the same list as plain data. The website at [dev.express/black-friday](https://dev.express/black-friday/) reads it.
