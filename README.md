# ShowMor

**A self-guided showing workflow for small landlords.**

I built ShowMor to run the showing process for my own rentals. A prospect can browse a listing, choose when to visit, and get their next steps without coordinating a tour over text. The property operator can review showings and manage listings in one admin workspace.

**[Open the live renter site](https://inwood.showmor.com/)** · **[Open the real date picker](https://inwood.showmor.com/?unit=203)**

Both links were opened without signing in. Please browse only: the live site serves actual rentals, and a submitted showing request is not a demo.

## See the product

<table>
<tr><td width="50%"><img src="ui/01-live-listing.jpg" alt="Live ShowMor rental listing card with tour and application actions"><br><strong>1 · Live listing</strong><br>A renter sees unit details, monthly rent, and separate tour and application actions.</td>
<td width="50%"><img src="ui/02-live-scheduler.jpg" alt="Live ShowMor date picker showing the next nine dates"><br><strong>2 · Live date picker</strong><br>The booking flow starts with a date. No booking was made to capture this screen.</td></tr>
<tr><td width="50%"><img src="ui/03-demo-confirmation.png" alt="Illustration of showing confirmation with fictional listing and date"><br><strong>3 · Illustrative confirmation</strong><br>Shows where the renter gets their showing details. This is not a live record.</td>
<td width="50%"><img src="ui/04-demo-admin.png" alt="Illustration of the admin showing queue with two fictional bookings"><br><strong>4 · Illustrative admin queue</strong><br>Shows how an operator can scan visit times and booking status. No live admin data is pictured.</td></tr>
</table>

The first two images are cropped from the deployed renter UI. The last two are labeled mockups with fictional data, not captures from a signed-in session. Listing details and available dates can change.

## How the code is organized

| Area | Implementation | What it does |
| --- | --- | --- |
| Renter website | `public/index.html` | Renders listings, rental information, and the public showing flow. |
| Public API | `routes/public.js` | Loads inventory for the selected property and prepares listing, rent, and promotion data for the browser. |
| Admin UI | `public/src/App.js`, `public/src/lib/constants.js` | React/Vite workspace with separate, dockable operator panels. |
| Operator data | `routes/admin.js`, `routes/units.js`, `routes/contacts.js` | Separate routes for dashboard/showing data, inventory, and prospect follow-up. |
| Persistence | `lib/db.js` | Database adapter behind the routes. Production data and configuration are not part of this showcase. |

### Public listing data

The public inventory route loads available units for the property. It keeps base rent separate from a promotion so the renter-facing offer does not rewrite stored rent. **Adapted excerpt** from `routes/public.js`, with request wiring and other response fields omitted:

```js
const propertyUnits = await loadPublicUnits(db, propertyId, publicDirectory);
const units = propertyUnits.map(unit => ({
  unit: unit.unit,
  beds: unit.beds,
  baths: unit.baths,
  base_rent: unit.rent,
  promotion: getPublicPromotion(propertyId, hostname, unit.unit, unit.rent),
}));
```

On the renter page, there is no promotion markup when there is no promotion to show. **Exact small excerpt** from `public/index.html`:

```js
function publicPromotionMarkup(promotion) {
  return promotion ? renderPublicPromotion(buildPublicPromotionPresentation(promotion)) : '';
}
```

## Inside the admin workspace

- **Overview and Showings:** Review activity and see the status of tour requests.
- **Units and Promos:** Maintain availability and renter-facing pricing.
- **Contacts and Conversations:** Follow the history of a prospect interaction.
- **Templates and Sent Messages:** Prepare operator messages and inspect delivery state separately from queue state.

The registered panel metadata supplies IDs, labels, and component references to the dockable layout. **Exact small excerpt** from `public/src/lib/constants.js`:

```js
export function makeTab(panelId) {
  const panel = PANEL_META[panelId];
  return {
    type: "tab",
    id: panel.id,
    name: panel.name,
    component: panel.component,
    enableClose: true,
    enableFloat: false,
    config: { panelId }
  };
}
```

## Chatbot and integrations

- **Leasing chatbot:** The public renter page includes a leasing assistant for common questions about available units, pricing, and move-in. It's separate from the showing and application actions.
- **Telegram:** ShowMor can notify the operator of showing activity, so they don't need to keep the admin dashboard open to notice a new booking.
- **CodeBox:** The showing flow supports CodeBox lockboxes as a way to provide access for self-guided tours. This showcase does not include access codes, hardware identifiers, messages, or integration configuration.

## Reproduce the small examples

Run `node --test examples/showcase.test.mjs`. The examples use fake data and no services. This runs the two small helpers above against fixtures, not ShowMor itself. In the private repo, a separate run of the three existing public inventory, rent-display, and promotion suites passed **16/16**. That run did not test production booking, mail delivery, or the admin session.

## What I’d build with Grok

I’d use Grok Build in a test environment to add and exercise booking scenarios that matter to small landlords: two renters requesting the same slot, a rescheduled tour, and a confirmation message that fails to deliver. I’d use a fixed set of scenarios to see what it catches, then share reproducible examples of what it misses.

This is an application work sample. The production repo, credentials, access codes, and renter records remain private.
