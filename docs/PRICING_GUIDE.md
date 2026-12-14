# Pricing guide

Every price on the website comes from one file: `data/pricing.ts`. Change it there and every page that shows that package updates on the next build.

## Before you change anything

Make a restore point first:

```
git tag pre-pricing-update
```

(If that tag already exists, use a new name, such as `pre-pricing-2027-01`.)

To go back to how things were: `git checkout pre-pricing-update`.

## How to change a price

1. Open `data/pricing.ts`.
2. Find the package by its `id`, for example `id: 'portrait-2h'`.
3. Change the number after `price:`. Write it without a `$` or commas: `price: 450`.
4. Save, then run `npm run build`. Read the output for a pricing warning (see "The $100/hour rule").
5. Check the page in the browser, then commit.

You can also change `name`, `unit` and the `inclusions` list in the same way. Keep the wording rules in `docs/PRICING_SPEC.md` (Part 1.5).

## How to run a sale

Each package has two sale fields, both empty normally:

- `originalPrice`: the regular price, shown crossed out.
- `saleLabel`: a short label shown above it, such as `'Holiday price'`.

To start a sale on a package:

1. Set `originalPrice` to the regular price, for example `originalPrice: 400`.
2. Set `price` to the sale price, for example `price: 340`.
3. Set `saleLabel`, for example `saleLabel: 'Holiday price'`.
4. Build and check the page.

The crossed-out price only appears when `originalPrice` is higher than `price`. Screen readers hear "Original price" and "Sale price".

To end the sale:

1. Put `price` back to the regular price.
2. Set `originalPrice: undefined` and `saleLabel: ''`.
3. Build and check the page.

## The 25% first-booking rule

New clients get 25% off their first booking, but only on **Portraits, Events, Real Estate and Hourly Video Shoots**. Not on weddings, monthly plans, websites or SEO.

In the data file this is `firstBookingEligible: true` or `false`. Don't switch it on for a wedding, monthly plan or website package.

## The $100/hour rule

Nothing may be priced under $100 an hour, even after the 25% discount.

For every package with `firstBookingEligible: true` and `hours` set, the build checks:

```
price × 0.75 ÷ hours ≥ 100
```

If a package fails, `npm run build` (and `npm run dev`) prints a "PRICING WARNING" naming the package. Raise the price or lower the hours before you publish.

Quick sum: the lowest allowed price is **$134 × hours** (rounded up), for example $134 for 1 hour, $267 for 2 hours, $534 for 4 hours.
