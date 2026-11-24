# Positioning, messaging & SEO — Missing Piece

Sources: page copy (`../site/*/content.md`), meta tags/JSON-LD (`../site/*/meta.json`, `../templates/*/meta.json`), blog posts, Instagram bio, Wayback snapshots (`wayback/`).

## 1. One-line positioning
> "**A modern wedding invite that opens as a website.** Choose a template, customise in 10 minutes and share it with your guests." (home meta description, product-card meta)

Category they are creating: *"Wedding Invitation Website Templates"* — sitting between WhatsApp video invites (cheap, forgettable) and printed cards (expensive, static), framed as "**More premium than WhatsApp, more practical than printed cards.**"

## 2. Message architecture
| layer | message | where |
|---|---|---|
| Brand promise | "Website Templates for Wedding Invites" / "Invite Your Guests in 10 Minutes! — Choose. Customise. Share." | footer, every page |
| Brand story | the invite is the *missing piece* of an otherwise planned wedding — "That’s where Missing Piece steps in — to complete your puzzle. Made with love. In India." | about page |
| Earlier hook (Feb 2026) | "Weddings are expensive and hard to manage. We make one part easy. Your invite." | Wayback home |
| Hero | "Premium · Wedding Invitation Website Templates" | home |
| Gallery | "Designed for your BIG day. Easy-to-edit. Effortless to Share." / "Pick a template. Add your details. Share in minutes" | home, templates |
| Product line | "Perfect for <Hindu/Sikh/Muslim/South-Indian/Christian> weddings — effortless to edit, share. Designed to feel completely yours." | every card |
| Proof | comparison table (Cost Low / Customization Easy / Interactivity Responsive / Updating Instant), testimonials "One link. Endless compliments." | home §5–6 |

## 3. USPs (as claimed)
1. **Opens like a website** — interactive, links to venue maps, RSVP, Instagram ("Smart Links").
2. **Edit in ~10 minutes, no coding** — "If you can use Canva or Instagram, you’ll find Framer as easy." (disclaimed in terms §10).
3. **Edit anytime, even after sharing** — no re-sending; fixes venue/timing changes.
4. **Elder-friendly** — "No more squinting at tiny-boring whatsapp videos"; larger type.
5. **Ritual-ready / culturally specific** — Ganesha motif + editable mantra (Hindu), Urdu/Arabic invocations (Muslim "Raabta"), Gurmukhi-themed "Laavan" (Sikh), temple art (South-Indian "Meenaya"), Christian "Whimsical"/"Thalassa".
6. **Private event pages** — "Invite different guests to different events".
7. **Pre-wedding shoot showcase** — slideshow gallery.
8. **Cheaper than WhatsApp video & printed invites** — "Cheaper than most WhatsApp & printed invites *" (asterisk → terms §9 pricing disclaimer).
9. **No hidden costs / lifetime access** — free hosting (Framer free plan), custom domain optional, buy now use later.
10. **Animations & music** — "Smooth scroll effects that bring your wedding invite to life", upload any MP3.

## 4. Tone & visual voice
Short, confident, Apple-like declaratives; casual Indian-English ("tiny-boring whatsapp videos", "lowkey jealous", "easier than ordering food on Zomato"); heavy use of em-dashes; legal pages are unusually aggressive about copyright ("strict civil and criminal legal action", "Not for Re-Sale"). The shop is monochrome and minimal so the colourful templates pop.

## 5. Target audience
- **Primary:** urban Indian couples 25–35 (and the bride's/groom's siblings/friends who handle invites), mobile-first, Instagram-native, planning multi-event weddings (Mehendi, Haldi, Sangeet, Cocktail, Shaadi, Reception), who want something more "premium/aesthetic" than a WhatsApp video but don't want printed cards.
- **Secondary:** their parents/elders (copy repeatedly reassures on elder-friendliness and tradition — "Our parents wanted traditional. We wanted modern. This gave us both."), NRI/diaspora guests ("Available worldwide", geo-priced in 45 currencies, USD mentioned in policies).
- **Segmented by religion/region:** Hindu (North-Indian palace/city, Ayodhya, beach, mountain), Sikh (Laavan), Muslim (Raabta, Raabta 2), South-Indian (Meenaya, Meenaya 2), Christian (Whimsical, Thalassa), plus Save-the-date.
- Implied persona: comfortable on a laptop (Framer editing), willing to pay ₹3,999 for design, DIY-minded (no editing service).

## 6. SEO
### Titles & descriptions
| page | `<title>` | meta description |
|---|---|---|
| `/` | Wedding Invitation Templates – Missing Piece | Create a beautiful wedding invite that opens as a website. Choose a template, customise in 10 minutes and share it with your guests. |
| `/templates` | Wedding Invitation Templates Collection – Missing Piece | Browse premium website-style invites designed for Indian weddings. Clean layouts, elegant animations, and easy WhatsApp sharing. |
| `/about-page` | About Missing Piece – Modern Wedding Website Invites | We create modern website-style wedding invites built for today. Elegant designs, smart links, and effortless WhatsApp sharing for every guest. |
| `/contact-us` | Contact Missing Piece – Get Support | Need help with your wedding invite? Get quick support, customizations, and answers… |
| `/blogs/blog` | (reuses home title/description) | |
| blog posts | **reuse the About title/description** (SEO bug) | |
| legal pages | "Privacy Policy \| Missing Piece – Modern Wedding Website Invites" etc. | home description |
| demos | "<Name> – Indian / Hindu / Muslim / Christian / South Indian Wedding Invitation Website Template" (several demos still use the generic home title) | "A modern wedding invite that opens as a website. Customize instantly, add photos, and share with guests on WhatsApp. Perfect for every ceremony." |
| product cards | "<Name> - <Religion> Wedding Invitation Website Template" | same as demos |
JSON-LD: a single `WebSite` object ("Website-style wedding invites you can update anytime and share instantly on WhatsApp. Modern, simple, elegant.") with a `SearchAction` (`/?s=` — not functional). No `Product`/`Offer`/`Review` schema, no breadcrumbs. og:image identical on all pages. Image alt texts are long keyword-stuffed descriptions ("Bride's friends holding a Missing Piece digital wedding invitation website on a smartphone…").

### Target keywords (from titles, H1s, alts, blog)
`wedding invitation website template(s)`, `Indian wedding invitation website`, `digital wedding invitation`, `wedding website invite`, `website-style wedding invite`, `Hindu / Muslim / Sikh / Christian / South-Indian wedding invitation website template`, `WhatsApp wedding invite`, `WhatsApp video invite alternative`, `printed wedding cards vs digital`, `wedding invite with RSVP / Google Maps / countdown / music`, `pre-wedding shoot gallery`, `save the date website`, `modern Indian wedding invitation`, `elder-friendly wedding invite`, `edit wedding invite after sharing`.

### Content
2 blog posts (both 14 Aug 2026, Inter body, ~1,000 words each, listicle format, heavy brand mentions):
- "10 Reasons to Choose Missing Piece Over WhatsApp Invites and Printed Wedding Cards" — animations, single link, smart links, pre-wedding photos, elder-friendly, edit anytime, sacred elements, event-specific pages, responsive, "more premium than WhatsApp, more practical than printed cards".
- "Why Modern Couples Are Choosing Missing Piece Instead of Traditional Invitations" — beyond WhatsApp videos, premium design without premium price, ready in minutes, animations, share anywhere, smart hyperlinks, pre-wedding gallery, every generation, change after sharing.
Blog index hero: "Stories, Ideas & Inspiration for Modern Indian Weddings — From invitation etiquette and wedding websites to decor trends and guest experiences…" (only 2 posts so far).

### Technical SEO observations
Framer SSR (good), sitemap with 37 URLs, canonical tags, `robots: max-image-preview:large`; but duplicate titles/descriptions, 0.5–4 MB PNG images, ~100 font subsets declared per page, legal/blog pages sharing About metadata, no hreflang despite "worldwide" geo-pricing.

## 7. Takeaways for your own version
Steal the *structure* of the pitch (WhatsApp-vs-print-vs-website comparison, religion-specific templates, "edit after sharing", elder-friendly), not the copy or art. If ever public, fix the gaps they leave: real RSVP, mobile editing, per-guest links, bilingual text.
