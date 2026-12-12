// Content for the per-project gallery (/projects/[slug]) and case-study
// (/projects/[slug]/case-study) pages. Screenshots live under
// public/asset/<Folder>/. Captions/case-study copy are easy to edit.

export const PROJECTS = {
  "villa-aurelia": {
    name: "Villa Aurelia",
    tagline: "Real Estate · Luxury Residence",
    summary:
      "A cinematic sales site for a private waterfront villa on Palm Jumeirah — a scroll-driven walkthrough of the residence, an interactive floor plan and a private-viewing funnel.",
    video: "/asset/Real%20Estate/video.mp4",
    hero: "/asset/Real%20Estate/hero.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept build",
      overview:
        "Villa Aurelia is a single high-end residence, so the site is built to sell one property the way a private agent would show it — slowly, room by room, at golden hour. A black-and-gold identity, editorial serif type and full-bleed footage carry the visitor from the approach to the terrace before a single form appears.",
      sections: [
        { title: "The Challenge", body: "Luxury listings usually arrive as a grid of photos and a spec table, which flattens a one-off home into a commodity. The site needed to convey scale, light and setting — and still give a serious buyer every number they need to book a viewing." },
        { title: "The Approach", body: "The homepage is a guided walkthrough: each scroll step moves the camera through the villa — the approach, the living room, the terrace, the view at sunset — with a short line of copy and key figures per scene. Below it, a room-by-room gallery, an interactive floor plan, a specification grid and a location map give the hard detail, ending in a private-viewing request." },
        { title: "The Outcome", body: "The result feels like being shown the house rather than browsing a listing. Emotion comes first and the facts follow in calm, well-structured sections, so the path from first impression to “Request the viewing” is clear and unhurried." },
      ],
    },
    shots: [
      { src: "/asset/Real%20Estate/hero.webp", title: "Hero — Where the Horizon Comes Home", body: "An aerial view of the villa above the water opens the site, with “Villa Aurelia” set in a light serif with a gold italic accent. A Start the Walkthrough button, the guide price and quick facts — bedroom suites, bathrooms, built area and infinity-pool length — sit along the bottom." },
      { src: "/asset/Real%20Estate/1.webp", title: "The Approach", body: "The first stop of the scroll-driven walkthrough: the camera drifts over the limestone canopy and pool while the copy describes the arrival. Each scene carries its own numbered label and a row of figures, so the tour reads like chapters." },
      { src: "/asset/Real%20Estate/2.webp", title: "Living Room", body: "Inside, the tour moves past a floating oak staircase into a double-height living room that opens straight onto the sea. Warm cove lighting and full-height glazing do the selling — the interface steps back and lets the footage lead." },
      { src: "/asset/Real%20Estate/3.webp", title: "Two Hundred Metres of Open Air", body: "The upper terrace scene frames the bay through frameless glass, yachts on the water and the hills beyond — the moment the site uses to sell the setting, not just the square metres." },
      { src: "/asset/Real%20Estate/4.webp", title: "The Whole of It, at Golden Hour", body: "The walkthrough closes at sunset over the coastline with a summary of the plot, built area and private beach, and a final call to start the full tour or request the brochure." },
      { src: "/asset/Real%20Estate/5.webp", title: "Gallery — Room by Room", body: "A large image viewer with a thumbnail strip steps through the commissioning shoot. Each frame comes with a title, a short caption and the relevant specs, such as the front elevation’s pool length and materials." },
      { src: "/asset/Real%20Estate/6.webp", title: "Floor Plans — Every Metre Accounted For", body: "An interactive plan of the ground level. Hovering a room in the list highlights it on the drawing, with its area in square metres, and tabs switch between levels — the terrace and infinity pool are marked as outdoor space." },
      { src: "/asset/Real%20Estate/7.webp", title: "Specification — What Is Built In", body: "A grid of amenity tiles — infinity pool, private beach, sky lounge, wellness suite, cinema, chef’s kitchen, gallery garage, staff quarters and smart home — sits beside a technical schedule covering structure, glazing, stone and climate control." },
      { src: "/asset/Real%20Estate/8.webp", title: "Private Viewing — Come and See It", body: "The booking form asks for name, email, phone, a preferred date and a time slot (including a sunset slot), next to notes on private appointments led by the architect and the listing’s permit and reference details." },
      { src: "/asset/Real%20Estate/9.webp", title: "Footer", body: "A quiet black footer repeats the tagline, address and contact details, lists the residence and enquiry links and closes with a large “VILLA AURELIA” wordmark." },
    ],
  },

  "vyn-interior": {
    name: "VYN Interior",
    tagline: "Interior Design · Studio Website",
    summary:
      "A full-screen, scroll-driven site for a Zürich interior-fit-out studio — each service is its own cinematic room, from floor coverings and shading to acoustics and installation.",
    video: "/asset/Interior%20Design/video.mp4",
    hero: "/asset/Interior%20Design/hero.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept build",
      overview:
        "VYN Interior fits out offices and homes — floors, ceilings, curtains, shading, furniture and acoustics. Rather than a list of services, the site walks the visitor through a building: every scroll step is a new space showing one service in place, with a short headline and a single paragraph.",
      sections: [
        { title: "The Challenge", body: "Fit-out studios offer many services that are hard to tell apart from text alone — a “raised floor” or an “acoustic ceiling” means little until you see it. The site had to explain eleven services quickly while still feeling like a premium design studio." },
        { title: "The Approach", body: "A full-screen, section-snapping layout turns each service into a dark, warmly lit room with a serif headline, one line of copy and a side index showing progress (01 — 11). Transitions move the camera from the entrance through the building, then into a portfolio wall, an about section and a contact page." },
        { title: "The Outcome", body: "The site reads like a guided tour of finished work. Each service is shown rather than described, the calm palette and type keep it high-end, and the contact section closes the tour with a clear enquiry form and both office addresses." },
      ],
    },
    shots: [
      { src: "/asset/Interior%20Design/hero.webp", title: "Entrance", body: "The tour starts outside the studio’s building at night — a lit entrance under the VYN Interior canopy, a minimal header with email and menu, and a vertical index on the right that tracks progress through the eleven sections." },
      { src: "/asset/Interior%20Design/1.webp", title: "Service 01 — Floor Coverings", body: "The camera glides across an open-plan office as the first service fades in: floor coverings, from carpet tile to solid country-house plank, chosen for use, acoustics and upkeep." },
      { src: "/asset/Interior%20Design/2.webp", title: "Service 02 — Raised Floors", body: "The floor opens up to reveal the raised-floor grid beneath, showing the service in place — power, data and climate hidden under the usable surface, with layouts that stay changeable." },
      { src: "/asset/Interior%20Design/3.webp", title: "Service 04 — Shading", body: "Close-up timber blinds fill the frame for the shading service — glare-free work and a calm façade, with systems matched to orientation, glazing and heat load." },
      { src: "/asset/Interior%20Design/4.webp", title: "Service 05 — Furniture", body: "A row of oak desks under pendant lights introduces furniture: from contemporary design to antique single pieces, sourced, combined and reupholstered so old and new speak one language." },
      { src: "/asset/Interior%20Design/5.webp", title: "Acoustics", body: "The camera looks up into a slatted timber ceiling with concealed lighting — the acoustics section, shown as a finished space rather than a technical diagram." },
      { src: "/asset/Interior%20Design/6.webp", title: "Service 07 — Installation & Assembly", body: "A furnished lounge with a fluted wood media wall represents installation: delivery, fitting and finish by the studio’s own crews, measured on site and handed over clean." },
      { src: "/asset/Interior%20Design/7.webp", title: "Portfolio — Nine Works", body: "Nine framed project photos hang on a gallery wall inside the room, turning the portfolio into part of the tour instead of a separate grid page." },
      { src: "/asset/Interior%20Design/8.webp", title: "About — We Stand Up for Our Values", body: "A bold sans-serif statement sits beside a framed portrait of the founder, Elias Brunner, adding a human face to the studio before the closing contact section." },
      { src: "/asset/Interior%20Design/9.webp", title: "Contact — Let’s Talk About Your Project", body: "The tour ends back at the building at night with an enquiry form (name, email, phone, project), the studio’s email and phone, and the Zürich and Zug office addresses." },
    ],
  },

  "sam-automobiles": {
    name: "Sam Automobiles",
    tagline: "Car Showroom · Dealership Website",
    summary:
      "An immersive showroom site for a car dealership — step inside, browse cars on the floor, then explore a Mercedes-Benz engine, interior and rear profile through interactive hotspots.",
    video: "/asset/Showroom/video.mp4",
    hero: "/asset/Showroom/hero.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept build",
      overview:
        "Sam Automobiles sells certified pre-owned premium cars. The site recreates a visit to the dealership: a branded loader, the storefront, a walk into the showroom and a close look at a car — engine, cabin and rear — before browsing the collection and booking a visit.",
      sections: [
        { title: "The Challenge", body: "Dealership websites tend to be stock-photo grids and filter panels that feel nothing like walking onto a showroom floor. The goal was to bring that in-person experience online while still making it quick to see what’s in stock and get in touch." },
        { title: "The Approach", body: "A scroll-driven sequence moves from the storefront through the glass doors into a lit showroom, where a carousel switches between cars on the floor. Scrolling further opens the bonnet and the door, and glass-panel hotspots label key specs — engine output, displays, ambient lighting, alloys and tail lights — before a collection grid and a booking form." },
        { title: "The Outcome", body: "The site feels like a guided walk around the car with a salesperson. The detailed hotspots build trust in each listing, and the path from browsing to “Book a visit” stays short and obvious." },
      ],
    },
    shots: [
      { src: "/asset/Showroom/hero.webp", title: "The Storefront", body: "After a branded loader with a car speeding across a progress bar, the site opens on the Sam Automobiles storefront with cars parked out front — the starting point of the virtual visit." },
      { src: "/asset/Showroom/1.webp", title: "On the Floor — BMW", body: "Scrolling walks you through the glass doors into the showroom. A carousel (01 / 02) puts a black BMW M5 at the centre of the floor under track lighting, with arrows to switch cars." },
      { src: "/asset/Showroom/2.webp", title: "On the Floor — Mercedes-Benz", body: "The carousel moves to a white Mercedes-Benz E-Class (02 / 02) with a “Scroll to explore” cue, which starts the close-up tour of this car." },
      { src: "/asset/Showroom/3.webp", title: "Engine", body: "The bonnet lifts and the camera pushes into the engine bay. A section menu — Engine, Exterior, Interior, Rear — shows where you are in the tour." },
      { src: "/asset/Showroom/4.webp", title: "Interior — Hotspots", body: "The driver’s door opens onto the cabin. Glowing hotspots label the dual 12.3” displays, 64-colour ambient lighting, Burmester sound, AMG steering, brushed steel pedals and heated memory seats, summarised in a glass panel with an “Explore 360° view” button." },
      { src: "/asset/Showroom/5.webp", title: "Rear Profile", body: "The car turns to show its rear, with a spec panel listing the 2.0L turbo engine, 255 HP, 0–100 km/h in 6.2 s and a 250 km/h top speed, plus hotspots on the full-LED tail lights, AMG badge, spoiler, 19” alloys and twin chrome tips." },
      { src: "/asset/Showroom/6.webp", title: "The White Collection", body: "The car drives out onto a city road while a panel lists certified pre-owned Mercedes-AMG models — GT S, C 63 S, E 63 S and GLE 43 — each with mileage, year and price." },
      { src: "/asset/Showroom/7.webp", title: "Book a Visit", body: "The tour ends back at the storefront with a Book a Visit form — name, phone, email, the car you’re interested in and a message — so the next step is a real visit to the dealership." },
    ],
  },


  tcs: {
    name: "TCS",
    tagline: "Logistics · Website Revamp",
    summary:
      "A full visual revamp of TCS — Pakistan's largest courier network — reimagined with a cleaner, tracking-first experience and a modern, trustworthy interface.",
    video: "/asset/TCS/lv_0_20260703185935.mp4",
    hero: "/asset/TCS/hero.webp",
    original: "https://www.tcsexpress.com/",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept revamp",
      overview:
        "TCS is Pakistan's largest courier and logistics network. This revamp reimagines the marketing and tracking experience with a cleaner, tracking-first interface that feels modern and trustworthy while staying instantly recognisable as TCS.",
      sections: [
        { title: "The Challenge", body: "The original site packs an enormous amount of services, links and information into dense pages, which makes the primary action — tracking a shipment — harder than it should be. The challenge was to modernise the look and simplify the hierarchy without losing the breadth of services users rely on." },
        { title: "The Approach", body: "I led with a bold, motion-driven hero and pulled tracking and core services to the front with strong contrast and clean components. Content was reorganised into focused, scannable blocks with a consistent design system, calmer colours and generous spacing, so the experience feels premium yet familiar." },
        { title: "The Outcome", body: "The redesign delivers a far more confident first impression and a clearer, faster route to the actions customers care about most. The unified components and improved hierarchy make the site feel trustworthy and effortless to navigate from top to bottom." },
      ],
    },
    shots: [
      { src: "/asset/TCS/hero.webp", title: "Hero — Suspended Container Landing", body: "A red shipping container hangs by cables in the centre of the screen, framed by the giant word “Pakistan” top-left and “Deliverer” bottom-right. Its face carries the TCS logo and an “Enter your Tracking Number” search bar with a Track Shipment button, while animated stat counters tick up on the right — 40+ Years, 500+ Towns & Cities, 50,000+ Customer Interactions. The fixed navbar sits above it. The container is “lowered in” as the anchor for everything that follows." },
      { src: "/asset/TCS/1.webp", title: "TCS Express Centre — Red Curtain Drop", body: "As you scroll, a solid red panel drops down from the top like a full-bleed overlay, wiping over the still-pinned container so only its lower edge peeks out beneath. The panel reveals the “TCS Express Centre” heading and history copy — started 1983, 1,000+ retail centres, COCO / Franchised / Shop-in-Shop / Agents / IBRS — alongside a Become a Business Partner button." },
      { src: "/asset/TCS/2.webp", title: "Product & Services — Sliding Panels", body: "The container is centred and pinned while two red panels fly in from off-screen: Express enters from the left (xPercent: -110 → 0) to sit above the container's left edge at z-30, and Logistic enters from the right (xPercent: 110 → 0) to tuck behind its right edge at z-10. Their service icons fade and rise in with a stagger, then the central “Product & Services” card pops with a back.out scale bounce at z-40 — fully reversible on scroll-up." },
      { src: "/asset/TCS/3.webp", title: "E-com Solutions — Layered Cards", body: "The background switches to a photo of a TCS worker taping a box in a warehouse. A frosted-glass card on the right holds “E-com Solutions” with an Explore APIs button, while on the left a stack of cards — a white one behind and a red “TCS Developer Portal” card in front — animate and overlap in a layered card-shuffle that promotes the developer API story." },
      { src: "/asset/TCS/4.webp", title: "CSR Activities — Modal Gallery", body: "This section is presented like an opened dialog, complete with a ✕ close button at the top. The heading “TCS's CSR Activities In Pakistan” sits above two cards — TCF and Khadija School — each showing a fanned-out stack of tilted, polaroid-style photos over its description. The photo stacks read as an entrance-fan / spread-on-hover gallery." },
      { src: "/asset/TCS/5.webp", title: "Customer Support — Radial Layout", body: "A centred radial layout places the “Customer Support” title and paragraph in the middle, with four photo cards floating into the corners — Call Centres (top-left), WhatsApp (top-right), Social Media (bottom-left) and 24/7 Support (bottom-right). Each card carries a soft red glow and animates inward to settle symmetrically around the central text." },
      { src: "/asset/TCS/6.webp", title: "Footer", body: "A clean, light footer in four columns — Company Information, Product & Services, the Karachi Head Office address, and a Signup for Updates block with an email field and Follow Us social icons. A bottom bar carries the copyright, Terms / Privacy / FAQs links and a red scroll-to-top button, rounding out the experience." },
    ],
  },




  pia: {
    name: "PIA — Pakistan International Airlines",
    tagline: "Airline · Website Revamp",
    summary:
      "A concept revamp of Pakistan International Airlines built around a booking-first experience — flight search up front, clear cabin classes, a modern fleet showcase and a global route map.",
    video: "/asset/PIA/Screen%20Recording%202026-08-11%20140016.mp4",
    hero: "/asset/PIA/Hero.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept revamp",
      overview:
        "A reimagining of the PIA experience with a calm, premium interface in the airline’s green-and-gold identity. The focus was to make booking effortless while showcasing cabins, fleet, destinations and offers with confidence.",
      sections: [
        { title: "The Challenge", body: "National-carrier sites tend to bury the primary action — searching a flight — under dense navigation. The revamp needed to lead with booking while still presenting the airline’s breadth: cabins, fleet, routes and fares." },
        { title: "The Approach", body: "A full-bleed cabin hero carries a prominent Round Trip / One Way / Multi City search panel. Below it, cabin classes, a modern fleet carousel with real specs, a special-offers slider and an animated global route map each get a focused, scannable section in a consistent design system." },
        { title: "The Outcome", body: "The result feels modern and trustworthy — international quality with a Pakistani heart — with the fastest route to booking front and centre and the rest of the airline’s story presented cleanly around it." },
      ],
    },
    shots: [
      { src: "/asset/PIA/Hero.webp", title: "Hero — Find Your Perfect Flight", body: "A cabin-interior hero frames a large flight-search panel with Round Trip / One Way / Multi City tabs, From/To (KHI → DXB), dates, passengers and class, plus a green Search Flights button. Trust markers — Best Fare Guarantee, Flexible Booking, Trusted Airline, Secure Payment — sit beneath." },
      { src: "/asset/PIA/Cabin%20Class.webp", title: "Cabin Class — Choose How You Fly", body: "Three cabin cards — Economy, Economy Plus and Business — each list their perks (seating, entertainment, meals, baggage) with an Explore action, over a softly blurred cabin backdrop and a supporting service-promise bar." },
      { src: "/asset/PIA/fleet.webp", title: "Fleet — Modern Fleet, Global Standards", body: "A carousel of aircraft cards — Boeing 777-300ER, 777-200LR, Airbus A320-200 — each showing capacity, range and cruise speed with a short description and a View Details link, headed by a “Modern Fleet. Global Standards.” title." },
      { src: "/asset/PIA/offers.webp", title: "Offers — Fly More, Save More", body: "A special-offers carousel centres a Dubai fare card with a 30% OFF badge, discounted price and Book Now, flanked by blurred neighbouring destinations, over a green-and-gold PIA tailfin. A benefits bar (Best Fares, Extra Baggage, Flexible Options, Secure Booking) anchors the section." },
      { src: "/asset/PIA/location.webp", title: "Destinations — Global Route Map", body: "An animated world map plots PIA’s network with golden arcs radiating from Pakistan to destinations across Asia, the Middle East, Europe, Africa and North America, each marked with a labelled pin." },
      { src: "/asset/PIA/Contact.webp", title: "Contact — Let’s Get You Airborne", body: "A split contact section pairs call, email, head-office and ticketing-hours cards on the left with a “Send us a message” form (name, email, subject, message) on the right, over an aircraft backdrop." },
      { src: "/asset/PIA/footer.webp", title: "Footer", body: "A dark green footer organises Explore, Support, Airline and Contact columns alongside a “Fare alerts” newsletter signup and social links, closing with the “Connecting Pakistan with the world since 1946” line." },
    ],
  },

  "samurae-punk": {
    name: "Samurae Punk",
    tagline: "Game · Landing Page",
    summary:
      "A cinematic landing page for a fictional open-world action-RPG — a neon-samurai world rendered in a bold red-on-black identity, with feature reveals, dispatches and a strong call to play.",
    video: "/asset/Samurae%20punk/Screen%20Recording%202026-08-11%20173941.mp4",
    hero: "/asset/Samurae%20punk/hero.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept build",
      overview:
        "A concept marketing site for “Samurae Punk”, a cyberpunk-samurai action-RPG. The brief was pure atmosphere — a landing page that sells a world and a mood as much as a game, and pushes players toward Play Now.",
      sections: [
        { title: "The Idea", body: "Set in a dying neon megacity where feudal honour meets machine-age chaos, the site had to feel like a AAA game portal — dramatic character art, glitch typography and a relentless red-on-black palette." },
        { title: "The Build", body: "A full-bleed character hero opens with the tagline and platform badges, flowing into a numbered “Forged in Steel & Code” feature grid, a “From the Dojo” news wall (patch notes, lore, tournaments) and a final “Enter the Iron Age” call to action." },
        { title: "The Result", body: "The page reads as a confident, immersive game landing — every section reinforces the world and funnels attention to Play Now, closing on studio and community links." },
      ],
    },
    shots: [
      { src: "/asset/Samurae%20punk/hero.webp", title: "Hero — Rise as the Last Iron Ronin", body: "A neon-lit samurai stands centre-frame beside the glitch-styled “Samurae Punk” logotype, with a “Season One” tag, a short world pitch and Play Now / Watch Trailer actions. Player rating (4.9) and “2.4M+ active warriors” float on the right." },
      { src: "/asset/Samurae%20punk/Screenshot%202026-08-11%20173703.webp", title: "Core Features — Forged in Steel & Code", body: "A numbered feature grid pairs “Blade Combat Evolved” (a fluid, responsive combat system) with “Open World Neon City” (explore the megacity of Tokkyo), each over moody cityscape imagery with red accent labels." },
      { src: "/asset/Samurae%20punk/Screenshot%202026-08-11%20173714.webp", title: "From the Dojo — Latest Dispatches", body: "A three-up news wall — tagged Patch Notes, Lore and Tournament — surfaces the latest updates with dated cards, character art and Read More links, under a bold “From the Dojo” heading." },
      { src: "/asset/Samurae%20punk/Screenshot%202026-08-11%20173725.webp", title: "Enter the Iron Age", body: "A full-bleed closing hero centres “Enter the Iron Age” over the armoured protagonist, with Play Free Now / Watch Trailer buttons and PC · PlayStation 5 · Xbox Series X availability." },
      { src: "/asset/Samurae%20punk/Screenshot%202026-08-11%20173733.webp", title: "Footer — Iron Ghost Studios", body: "A dark footer organises Game, Community and Company links into columns beside a short description of the title, closing with the studio credit and social icons." },
    ],
  },

  highfy: {
    name: "Highfy",
    tagline: "Beauty & Cosmetics · E-commerce",
    summary:
      "A beauty and cosmetics e-commerce concept — a category-rich storefront with animated product showcases, brand spotlights and a bright, trustworthy shopping experience.",
    video: "/asset/highfy/video.mp4",
    hero: "/asset/highfy/hero.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept build",
      overview:
        "A storefront concept for Highfy, a beauty marketplace carrying thousands of authentic products. The goal was to make a very large catalogue feel curated and friendly, with motion that adds delight without getting in the way of shopping.",
      sections: [
        { title: "The Challenge", body: "Beauty platforms juggle huge catalogues across skincare, makeup, haircare and fragrance. The design had to make that breadth navigable while feeling premium and reassuring about authenticity." },
        { title: "The Approach", body: "A clean purple-accented system leads with search and a full category nav, then flows into a fanned promo carousel, a best-seller row, animated brand spotlights (including a Korean-beauty showcase) and an FAQ, all built to keep browsing effortless." },
        { title: "The Outcome", body: "The result feels like a trusted, well-organised beauty destination — large and varied, but easy to scan, with authenticity and delivery promises reinforced throughout." },
      ],
    },
    shots: [
      { src: "/asset/highfy/hero.webp", title: "Hero — Pakistan’s Most Trusted Beauty Platform", body: "The storefront opens with a search bar and a full category nav (Skincare, Makeup & Nails, Perfumes, Haircare, Bodycare, Beauty Tools, Personal Care), a “10,000+ authentic products” promo banner and a fanned deck of brand/offer cards below." },
      { src: "/asset/highfy/best%20seller.webp", title: "Best Seller — Customer Favourites", body: "A horizontal row of product cards — hair masks, setting sprays, tools and more — each with authentic badges, discount tags, star ratings, price and Add to Cart, under a “Best Seller” heading." },
      { src: "/asset/highfy/korean.webp", title: "Korean Beauty — Brand Spotlight", body: "A playful radial layout arranges Korean-beauty brands — Beauty of Joseon, numbuzin, AXIS-Y, Anua, Dr.Althea — as tilted discount cards around a central “Korean Beauty” label on a soft pink backdrop." },
      { src: "/asset/highfy/FAQ.webp", title: "FAQ — Good To Know", body: "An accordion of common questions (what Highfy is, how to order, delivery, shipping, returns, authenticity) with an expanded answer styled in the brand’s purple, under a bold “Frequently Asked Questions” heading." },
      { src: "/asset/highfy/footer.webp", title: "Footer", body: "A reassurance bar (Easy Returns, 100% Authentic, Fast Delivery) sits above a multi-column footer — Contact, Policies, Company, Categories, Top 5 Brands and Work With Us — closing with the “Pakistan’s largest beauty destination” line." },
    ],
  },

  "boss-leaf": {
    name: "Boss Leaf",
    tagline: "Natural Leaf Wraps · Website (18+)",
    summary:
      "A dark, premium storefront for Boss Leaf, a natural tobacco leaf-wraps brand — cinematic product staging, a flavour-led shop and a wholesale funnel. Intended for adults 18+.",
    video: "/asset/boss-leaf/Screen%20Recording%202026-08-11%20180539.mp4",
    hero: "/asset/boss-leaf/Screenshot%202026-08-11%20180230.webp",
    caseStudy: {
      role: "Design & Front-End Development",
      timeline: "Concept build",
      overview:
        "A product-led site for Boss Leaf, a natural leaf-wraps brand. The design leans into cinematic, high-contrast product staging to present the range confidently, with a clear path to shop and a dedicated wholesale/retailer funnel. (Adults 18+.)",
      sections: [
        { title: "The Challenge", body: "The brand needed a premium, grown-up presence that showcases a broad flavour range and supports both retail shoppers and wholesale/retailer partners, with age-appropriate framing throughout." },
        { title: "The Approach", body: "A near-black palette with cinematic red lighting stages each pack like a product shoot. A bold hero and brand-story section lead into flavour-led shop rows, a “Tru Cuts” range and a stats-driven wholesale block with a clear Apply for Wholesale action." },
        { title: "The Outcome", body: "The result reads as a confident, premium product site — dramatic staging and a clear structure that make the range easy to browse while routing retailers cleanly toward wholesale." },
      ],
    },
    shots: [
      { src: "/asset/boss-leaf/Screenshot%202026-08-11%20180230.webp", title: "Hero — Premium Collection", body: "A dramatic hero stages a “Black Cherry Gelato” pack on a lit pedestal in cinematic red smoke, with a large product title, Explore Now action and an age/legal compliance bar across the bottom." },
      { src: "/asset/boss-leaf/Screenshot%202026-08-11%20180240.webp", title: "Natural Leaf Wraps 7pk", body: "A product spotlight pairs a big “Natural Leaf Wraps 7pk” headline with the featured pack and quick feature badges — 100% Natural Leaf, Slow Burning, Premium Quality — plus Add to Cart and a View More link." },
      { src: "/asset/boss-leaf/Screenshot%202026-08-11%20180256.webp", title: "Who We Are — Better Leaf. Better Smoke.", body: "A brand-story section sets a giant “Better leaf. Better smoke.” statement against copy about hand-picked, hand-cut whole leaf, closed by a scrolling marquee — Hand Cut · Slow Burning · 100% Natural Tobacco Leaf." },
      { src: "/asset/boss-leaf/Screenshot%202026-08-11%20180318.webp", title: "Shop — Flavour Range", body: "A product grid presents flavours — Aromatic, Cookie Dream, Dark XO, Gasconsin Milky White — each staged in its own coloured lighting with price and Add to Cart, over a “View More” call to the full shop." },
      { src: "/asset/boss-leaf/Screenshot%202026-08-11%20180357.webp", title: "Tru Cuts — Hand-Graded Range", body: "A “Tru Cuts” showcase fans four numbered product cards — Aromatic Classic, Original Natural, Dark Diamond, Vanilla Caramel Cream — in warm, smoky lighting with per-card Add to Cart actions." },
      { src: "/asset/boss-leaf/Screenshot%202026-08-11%20180421.webp", title: "The Range & Wholesale", body: "A stats band — 6 collections, 24 flavours, 100% natural leaf, slow burning — sits above a “Put Boss Leaf on your shelf” retailer block with case-pricing perks and an Apply for Wholesale action." },
    ],
  },
};
