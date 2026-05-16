# Image Asset Requirements

Do not use Starbucks logos, the Starbucks siren/mermaid, copyrighted Starbucks packaging, or real brand names on cups. Use original coffee shop branding with a green, white, and black palette, warm lighting, clean modern styling, and generic labels.

Recommended folder structure:

```text
/public/images
  /brand
  /menu
  /locations
  /ui
```

## Brand And General Assets

| Asset name | Suggested path | Used on | Purpose | Size / ratio | Style | AI prompt | Required |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Generic coffee shop logo | `/public/images/brand/logo.png` | Header, favicon source, footer | Original brand mark placeholder | 1024x1024 square | Minimal green and black coffee cup mark, no text or copyrighted symbols | "Original minimalist coffee shop logo, simple generic cup icon, green black and white palette, modern flat vector look, no words, no mermaid, no Starbucks branding" | Required |
| Favicon | `/public/images/brand/favicon.png` | Browser tab | Small brand icon | 512x512 square | Simplified logo, high contrast | "Simple favicon icon for an original coffee shop, green cup silhouette on white background, clean edges, no text, no copyrighted logo" | Required |
| Home hero image | `/public/images/brand/home-hero.jpg` | Home hero section | Warm first impression for the shop | 2400x1200, 2:1 | Realistic coffee bar, modern cozy atmosphere | "Warm modern coffee shop counter with generic paper cups and espresso machine, green white black accents, natural light, realistic photography, no brand logos, no readable text" | Required |
| About story image | `/public/images/brand/about-story.jpg` | About page story section | Replace brand image placeholder | 1600x1200, 4:3 | Realistic beans, roasting, or barista scene | "Coffee beans and barista craft scene in an original independent coffee shop, warm lighting, green accents, realistic, no logos, no copyrighted packaging" | Required |
| Rewards visual | `/public/images/brand/rewards-visual.jpg` | Rewards page / promo section | Support rewards concept without implementing full rewards | 1600x900, 16:9 | Friendly coffee and simple card/app visual | "Generic coffee rewards concept, reusable cup beside a simple blank loyalty card, green and white palette, realistic product photo style, no brand names" | Optional |
| Contact page visual | `/public/images/brand/contact-visual.jpg` | Contact page side panel if added later | Humanize contact section | 1200x900, 4:3 | Friendly counter/service moment | "Friendly coffee shop service counter, generic cups, warm realistic lighting, green accents, no logos, no readable brand text" | Optional |

## Menu Product Images

These match the seeded menu items in `prisma/seed.ts`.

| Asset name | Suggested path | Used on | Purpose | Size / ratio | Style | AI prompt | Required |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Caffe Latte product image | `/public/images/menu/caffe-latte.jpg` | Menu card, featured drinks | Product image for Caffe Latte | 1200x1200 square | Realistic drink on neutral counter | "Caffe latte in a generic ceramic mug with latte art on a clean cafe counter, warm natural light, green accent background, no logos, no text" | Required |
| Cold Brew product image | `/public/images/menu/cold-brew.jpg` | Menu card, featured drinks | Product image for Cold Brew | 1200x1200 square | Clear iced coffee photo | "Cold brew coffee with ice in a clear generic glass, condensation, modern coffee shop counter, green white black accents, no logos, no text" | Required |
| Chai Tea Latte product image | `/public/images/menu/chai-tea-latte.jpg` | Menu card | Product image for Chai Tea Latte | 1200x1200 square | Warm spiced latte | "Chai tea latte in a generic mug with cinnamon sticks and subtle spice garnish, cozy cafe lighting, no brand logos, no readable text" | Required |
| Blueberry Muffin product image | `/public/images/menu/blueberry-muffin.jpg` | Menu card, featured drinks | Product image for Blueberry Muffin | 1200x1200 square | Bakery close-up | "Fresh blueberry muffin on a simple white plate in a modern coffee shop, warm natural light, no packaging, no logos" | Required |
| Protein Snack Box product image | `/public/images/menu/protein-snack-box.jpg` | Menu card | Product image for Protein Snack Box | 1200x1200 square | Clean grab-and-go food layout | "Healthy protein snack box with fruit, cheese, nuts, and crackers in generic compostable tray, clean cafe table, no brand text, realistic" | Required |
| Seasonal Mocha product image | `/public/images/menu/seasonal-mocha.jpg` | Admin/menu when available | Product image for Seasonal Mocha | 1200x1200 square | Limited seasonal drink | "Seasonal mocha in a generic cup with cocoa dusting and subtle festive garnish, warm cafe lighting, green accents, no logos, no copyrighted packaging" | Optional |

## Static Fallback Menu Images

These match `data/menuItems.js` fallback names.

| Asset name | Suggested path | Used on | Purpose | Size / ratio | Style | AI prompt | Required |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Example Latte fallback image | `/public/images/menu/example-latte.jpg` | Fallback menu state | Fallback latte visual | 1200x1200 square | Generic latte | "Generic latte with soft foam art on a white counter, modern cafe, green accents, no logos" | Optional |
| Example Cold Brew fallback image | `/public/images/menu/example-cold-brew.jpg` | Fallback menu state | Fallback cold brew visual | 1200x1200 square | Generic iced coffee | "Generic iced cold brew in a clear glass, condensation, cafe counter, no branding" | Optional |
| Example Muffin fallback image | `/public/images/menu/example-muffin.jpg` | Fallback menu state | Fallback bakery visual | 1200x1200 square | Generic muffin | "Fresh muffin on a plate in a coffee shop, warm natural light, no logo or packaging" | Optional |

## Account And Admin UI Assets

| Asset name | Suggested path | Used on | Purpose | Size / ratio | Style | AI prompt | Required |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Profile avatar placeholder | `/public/images/ui/profile-avatar.png` | Account page | Optional profile visual | 1024x1024 square | Abstract user avatar in brand colors | "Generic circular user avatar icon for coffee app, green and white palette, simple modern vector, no face detail, no text" | Optional |
| Admin dashboard illustration | `/public/images/ui/admin-dashboard.png` | Admin page side panel if added later | Optional admin empty-state visual | 1600x900, 16:9 | Clean dashboard illustration | "Simple modern illustration of coffee shop menu management dashboard, green black white palette, no brand logos, no readable text" | Optional |
| Empty cart illustration | `/public/images/ui/empty-cart.png` | Account cart empty state | Optional empty-order visual | 1200x900, 4:3 | Simple friendly cart/cup visual | "Generic empty shopping bag beside a coffee cup, clean modern style, green accents, no logos, no text" | Optional |

## Location Images

| Asset name | Suggested path | Used on | Purpose | Size / ratio | Style | AI prompt | Required |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Generic storefront image | `/public/images/locations/storefront.jpg` | Locations page / map placeholder | Store exterior visual | 1800x1200, 3:2 | Modern generic coffee shop exterior | "Original independent coffee shop storefront with green accents, warm lights, no Starbucks logo, no readable brand names, realistic photo" | Optional |
| Interior seating image | `/public/images/locations/interior-seating.jpg` | About/locations future section | Show coffee shop atmosphere | 1800x1200, 3:2 | Warm seating area | "Cozy modern coffee shop interior seating, wood tables, plants, green white black accents, realistic, no logos" | Optional |
| Coffee bar image | `/public/images/locations/coffee-bar.jpg` | Home/about future section | Show barista counter | 1800x1200, 3:2 | Espresso bar | "Modern espresso bar with generic cups and espresso machine, warm light, green accents, no brand names, no logos" | Optional |
| Seattle location visual | `/public/images/locations/seattle-pike-place.jpg` | Pike Place Market location card if expanded | City/location visual | 1600x900, 16:9 | City-inspired but generic | "Seattle-inspired street coffee shop exterior near a market district, rainy cozy atmosphere, no real brand signage, no copyrighted logos" | Optional |
| New York location visual | `/public/images/locations/new-york-midtown.jpg` | Midtown Manhattan location card if expanded | City/location visual | 1600x900, 16:9 | Urban coffee shop | "Modern coffee shop on a busy Manhattan-style street, green accents, generic signage with no readable brand, realistic" | Optional |
| Chicago location visual | `/public/images/locations/chicago-lakeside.jpg` | Lakeside Drive location card if expanded | City/location visual | 1600x900, 16:9 | Lakeside city cafe | "Coffee shop near a lakeside city street inspired by Chicago, modern storefront, warm interior lights, no logos or text" | Optional |
| Los Angeles location visual | `/public/images/locations/los-angeles-beverly-hills.jpg` | Beverly Hills location card if expanded | City/location visual | 1600x900, 16:9 | Sunny upscale cafe | "Sunny upscale generic coffee shop exterior in a Beverly Hills inspired neighborhood, clean green accents, no brand logos" | Optional |
| Miami location visual | `/public/images/locations/miami-south-beach.jpg` | South Beach location card if expanded | City/location visual | 1600x900, 16:9 | Bright coastal cafe | "Bright coastal coffee shop exterior inspired by South Beach Miami, tropical light, generic signage, no logos, no readable text" | Optional |
| Boston location visual | `/public/images/locations/boston-back-bay.jpg` | Back Bay location card if expanded | City/location visual | 1600x900, 16:9 | Historic neighborhood cafe | "Generic coffee shop storefront in a Boston Back Bay inspired brick neighborhood, warm lights, green accents, no logos or readable text" | Optional |
