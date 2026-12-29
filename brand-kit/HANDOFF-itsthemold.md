# Brand + store template handoff: itsthemold.com

Paste this whole file into the itsthemold.com chat and say:
"Build itsthemold.com's product line, labels, print files and Shopify store with this exact template and design system. Same layout, same components, same rules. Only swap the brand name, product names, formulas, colors you pick for the pastels, and the copy."

Source files (public): https://github.com/youhave3eyes/It-s-the-parasites/tree/main/brand-kit
Live reference site: https://itstheparasites.com (pages: home, /shop.html, /guide.html)

---

## 1. Site design system (copy exactly)

Look: clean, clinical, light. Cream background, deep forest green text and buttons, moss green for main buttons, burnt orange for the "problem/warning" accent. Inspired by moldco.com.

| Token | Hex | Use |
|---|---|---|
| Background | #FBF4E2 | Page background |
| Card | #FFFCF5 | Cards, panels |
| Sand | #F0E6D5 | Hover, soft fills |
| Forest (ink) | #2F3A2C | Body text, dark buttons, active menu tab |
| Moss | #5A6B3A | Primary buttons ("go"), links |
| Sage | #C6D1A8 | Highlights, text selection |
| Burnt orange | #AC4E1D | Warnings, the "problem" color in animations, Shop tab |
| Muted text | #5F675B | Secondary text |
| Line | #E4DCCB | Borders |

Type:
- Headings and body: Poppins (600 for headings, 400 body).
- Accent words in headings: Lora italic (one or two words per heading, e.g. "Just follow *the numbers.*").
- Small labels: Geist Mono, uppercase, letter-spaced.

Components:
- All buttons, chips, toggles and filter tabs are pill-shaped (border-radius 999px).
- Primary button: moss fill, cream text. Secondary: card fill, line border, forest text.
- Sticky header with logo; after scrolling, a row of pill menu tabs appears under the logo (no hamburger). Active tab = forest pill. "Guide" tab = moss pill. "Shop" tab = burnt-orange pill.
- Cards: card fill, 1px line border, 16 to 20px radius, soft shadow (rgba(47,58,44,.06)).
- Chapters: big chapter number + mono label ("Chapter 04 · Binders") + heading with one Lora italic accent + lead paragraph.
- Animations: canvas/SVG, never gory. The problem (toxins) is burnt orange/pink dots; the solution (binder) is the bold green.
- Evidence tags on claims: small outlined mono tags such as "Traditional use", "Some evidence", "Proven for other uses", "Holistic claim". Label everything honestly.

## 2. Product line template (same structure)

- 6 numbered bottles. **Bottle #1 is always the binder** and it is the only bold color: green #1E9E4A, white number, black band that says **TAKE EVERY TIME**, tagline "The healthy binder that keeps you safe". Rule printed everywhere: "Green = safe. Take green with every other color, 2 hours apart."
- Bottles 2 to 6 are pastels, one color each. Parasites line uses: yellow #FFF1A8, pink #F7B7C3, peach #FFD1A8, blue #B8D8F8, lavender #D7C4F2. Pick a different pastel set for the mold line so the brands don't look identical (for example mint, sky, apricot, lilac, butter), but keep bottle #1 the same bold green.
- Numbers follow the order you start them. Short one-word names in caps (parasites line: BIND, DRAIN, BREAK, EVICT, RESTORE, CLEAR MIND).
- Formats: binder = capsules (90 count) or liquid 16 fl oz; herb bottles = alcohol-free glycerite tinctures, 2 fl oz; rebuild = powder 90 g or tincture.
- All organic, no fillers: herbs + organic vegetable glycerin + purified water for tinctures; organic pullulan capsules; no magnesium stearate, silica or rice flour. Minerals (charcoal, clay, zeolite) can't be certified organic, so the all-organic binder uses organic chlorella + organic apple pectin.
- Add-ons: frequency device, PEMF mat, printed manual (gray, teal, cream). Sold as wellness devices with no disease claims.
- Kits: Full kit (all 6 + calendar + e-book), Core kit (4), Refill (3), Deluxe (all 6 + device + manual).

## 3. Label template (print-ready)

Script: brand-kit/scripts/make_print_files.py (Python + reportlab). Change the STEPS list (names, colors, herbs, directions, warnings) and the brand text, then run it. It outputs:
- Bottle labels with 0.125 in bleed, one label per page, fonts embedded, plus versions with the logo.
- 45-day fridge calendar (letter) with colored number dots and checkboxes for AM / MID / PM.
- 5x7 quick-start card, front and back.

Label sizes (standard containers):

| Container | Label (W x H) |
|---|---|
| 2 oz dropper bottle | 4.0 x 2.0 in |
| 150 cc capsule bottle | 5.75 x 2.25 in |
| 8 to 9 oz straight jar (powder) | 7.75 x 2.25 in |
| 16 oz Boston round (liquid) | 6.5 x 3.0 in |

Label layout, left to right:
1. Color panel (full height, to the bleed): "BRAND NAME" small at top (or logo in the middle panel on logo versions), giant number, "STEP X OF 6" at bottom. Binder adds the black TAKE EVERY TIME band.
2. Middle panel: product name (bold caps), tagline in Lora italic in the bottle's deep color, format line, "Made with organic herbs · no fillers", one structure/function claim with *, directions, 6-dot progress bar (this bottle's dot outlined), net contents.
3. Right panel: FDA-style Supplement Facts box, other ingredients, warnings, FDA disclaimer, "Distributed by", LOT/EXP blanks.

Required on every label: Supplement Facts, other ingredients, directions, warnings, net contents, "Distributed by" + business name and full address, and this disclaimer:
"*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease."

## 4. Claim rules (keeps the store and the chat safe)

- Use "supports" wording only: "supports healthy liver and lymph function", "supports a healthy gut environment". Never "kills", "cures", "treats", "removes", or a disease name on labels, product pages, ads or social posts.
- Education pages can discuss research, labeled with evidence tags; product pages stay structure/function only.
- Devices: "wellness device", no disease claims, warnings for pacemakers/implants, pregnancy, epilepsy.

## 5. Shopify setup (same as itstheparasites)

- Collections: The Line (6 bottles), Kits, Frequency Tools.
- Product title format: "1 · BIND — Organic Chlorella Binder".
- Product description sections: bold one-line intro with the bottle number; What's inside; How to take it; Warnings; FDA disclaimer in italics.
- Variants for format (Capsules / Liquid, Powder / Tincture). Inventory not tracked until stock arrives.
- Product images: 1600x1600 bottle render on cream with a big soft circle in the bottle's color (template: brand-kit/scripts/product_images_template.html), plus a 2000x1400 lineup image for kits.
- Theme: a Shopify theme version of the site lives in /shopify-theme in the parasites repo. Copy it and swap text, colors and product handles.

## 6. Organic white-label sourcing (same type of makers)

- Glycerite tinctures, USDA organic: Cheryl's Herbs (private label from 100 bottles, 1 to 2 oz), Vera Herbals (custom blends), Cedar Bear Naturales (herbs, glycerin and water only).
- Capsules, organic and filler-free: Complete Natural Products (Utah; organic pullulan capsules, no magnesium stearate), Evolve Contract Manufacturing (Utah, certified organic, smaller minimums).
- Ask each for: USDA organic certificate, a quote at 100 / 500 units, sample bottles, and the bottle size so labels fit.
