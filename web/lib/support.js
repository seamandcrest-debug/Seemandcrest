// [size, chest up to (in), shoulder (in), sleeve (in), body length (in)]
export const SIZE_CHART = [
  ['XS', 34, 16.5, 24, 25],
  ['S', 37, 17.5, 24.5, 26],
  ['M', 40, 18.5, 25, 27],
  ['L', 43, 19.5, 25.5, 28],
  ['XL', 46, 20.5, 26, 29],
  ['XXL', 49, 21.5, 26.5, 30],
  ['3XL', 52, 22.5, 27, 30.5],
  ['4XL', 55, 23.5, 27.5, 31],
  ['5XL', 58, 24.5, 28, 31.5],
  ['6XL', 61, 25.5, 28.5, 32],
];

export const MEASURE_STEPS = [
  ['Chest', 'Wrap the tape around the fullest part of your chest, under the arms, keeping it level and snug but not tight.'],
  ['Shoulder', 'Measure across your back from the tip of one shoulder bone to the other.'],
  ['Sleeve', 'Start at the shoulder seam and measure down the outside of a slightly bent arm to the wrist bone.'],
  ['Length', 'From the base of the collar at the back of your neck straight down to where you want the hem to sit.'],
];

export const MATERIALS = [
  ['Melton wool', '24 oz wool blend with a dense, felted face. Warm, structured and the traditional varsity body fabric.', 'Varsity bodies & sleeves'],
  ['Cowhide leather', 'Genuine 1.0–1.2 mm cowhide. Tough, wind-proof and ages with a natural patina.', 'Varsity sleeves, full leather, bombers'],
  ['Lambskin leather', 'Lighter and softer than cowhide with a buttery hand feel.', 'Bombers, premium sleeves'],
  ['Faux (vegan) leather', 'Soft PU with a leather-like grain. Animal-free and wipe-clean.', 'Varsity sleeves'],
  ['Suede', 'Brushed leather with a velvet finish and relaxed drape.', 'Bombers'],
  ['Polyester satin', 'Glossy, lightweight satin with a quilted lining.', 'Satin varsity, bombers'],
  ['Cotton fleece', 'Brushed-back cotton fleece — soft, breathable and machine washable.', 'Fleece varsity'],
  ['Cotton twill', 'Tightly woven matte cotton that handles daily wear.', 'Twill varsity'],
  ['Nylon', 'Light, water-resistant shell used for flight-style bombers and puffers.', 'Bombers, puffers'],
  ['Denim', '12 oz pre-washed cotton denim in light, mid and dark washes.', 'Denim truckers'],
];

export const COLORS = [
  ['Black', '#14110f'], ['White', '#efe9dc'], ['Cream', '#e8dcc0'], ['Heather Grey', '#9a9aa0'],
  ['Charcoal', '#3d3d42'], ['Navy', '#1b2740'], ['Royal Blue', '#1f4fa3'], ['Columbia Blue', '#7aa7d8'],
  ['Red', '#9b1c1f'], ['Scarlet', '#c4202a'], ['Maroon', '#5a1a24'], ['Burgundy', '#6b1f2e'],
  ['Forest Green', '#1f4a2e'], ['Kelly Green', '#2f7a3d'], ['Olive', '#4a4f33'], ['Teal', '#1f6b6b'],
  ['Purple', '#4a2a73'], ['Pink', '#d98ca3'], ['Orange', '#d2632a'], ['Gold', '#d4a73c'],
  ['Mustard', '#b8862b'], ['Tan', '#a0693a'], ['Brown', '#3b2a20'], ['Khaki', '#b5a27e'],
];

export const TRIMS = [
  ['Two stripes', 'The classic: two thin stripes in your accent colour on collar, cuffs and hem.'],
  ['Three stripes', 'Bolder look with three stripes — popular for retro builds.'],
  ['Solid', 'Plain knit trim in one colour for a clean, modern finish.'],
  ['Tipped', 'A single contrast edge line on the collar and cuffs.'],
];

export const PATCHES = [
  ['Chenille', 'Raised, fuzzy yarn loops on a felt base — the iconic letterman letter.', 'Chest letters, mascots, back crests', 25],
  ['Embroidered', 'Flat satin-stitch thread work with crisp detail and up to 12 colours.', 'Names, logos, small crests', 15],
  ['Chenille + embroidery', 'Chenille body with embroidered outlines and fine details.', 'Mascots, detailed crests', 35],
  ['Woven', 'Very fine threads woven flat — ideal for small text and intricate logos.', 'Labels, sleeve badges', 12],
  ['Leather', 'Debossed or laser-engraved genuine leather patch.', 'Back labels, brand marks', 18],
  ['3D puff', 'Embroidery over foam for a raised, bold effect.', 'Initials, short words', 20],
  ['Printed', 'Full-colour printed patch for photos and gradients.', 'Complex artwork', 12],
];

export const PLACEMENTS = [
  ['Left chest', 'Chenille letter or school crest — the classic letterman spot.', 'Up to 6"'],
  ['Right chest', 'Name script, graduation year or small logo.', 'Up to 5"'],
  ['Back', 'Arch lettering with a mascot or large crest underneath.', 'Up to 12" wide'],
  ['Left sleeve', 'Year numbers, flags or sport icons.', 'Up to 4"'],
  ['Right sleeve', 'Jersey number, position or a second icon.', 'Up to 4"'],
  ['Collar & cuffs', 'Small embroidered initials or a woven label.', 'Up to 2"'],
];

export const CUSTOMIZE_STEPS = [
  ['Choose your build', 'Pick a style — varsity, bomber, puffer or denim — and the material, such as wool & leather or satin.'],
  ['Set your colours', 'Choose body, sleeve and trim colours. In the design lab you see every change live.'],
  ['Add names & patches', 'Place chenille letters, embroidered names, sleeve numbers and back lettering.'],
  ['Pick your size', 'Use the size guide or choose made-to-measure and send us your measurements.'],
  ['Approve your proof', 'We email a detailed digital proof within 24–48 hours. Production starts only after you approve it.'],
  ['Production & delivery', 'Your jacket is cut and sewn in 10–12 days, then shipped with tracking in 3–10 business days.'],
];

export const FAQ_GROUPS = [
  ['Ordering', [
    ['How do I order a custom jacket?', 'Design your jacket in the design lab or pick a style from a collection page and send an order request. We confirm details and email you a proof before production.'],
    ['Is there a minimum order?', 'No. You can order a single jacket. Orders of 10 or more get bulk pricing.'],
    ['Can I change my order after placing it?', 'Yes, any time before you approve the proof. After production starts, changes may not be possible.'],
    ['What payment methods do you accept?', 'Card, bank transfer and cash on delivery in supported regions.'],
  ]],
  ['Design & customization', [
    ['Can I send my own logo or sketch?', 'Yes. Send a vector file (AI, EPS, SVG or PDF) or a clear high-resolution image and we will digitize it for embroidery or chenille.'],
    ['Will I see my design before it is made?', 'Always. You receive a digital proof showing colours, placements and sizes. Nothing is cut until you approve it.'],
    ['How many patches can I add?', 'As many as fit. Most jackets carry three to six: chest letter, name, two sleeves and back lettering.'],
  ]],
  ['Sizing & fit', [
    ['How do I find my size?', 'Measure your chest and use the size finder on our size guide page. If you are between sizes, choose the larger one.'],
    ['Do you offer made-to-measure?', 'Yes. Choose made-to-measure in the design lab and send chest, shoulder, sleeve and length measurements.'],
    ['Are sizes unisex?', 'Yes, all jackets are cut in unisex sizes from XS to 6XL.'],
  ]],
  ['Production & shipping', [
    ['How long does production take?', 'Usually 10–12 days after proof approval. Rush production is available on request.'],
    ['How long does shipping take?', '3–10 business days with FedEx, DHL or UPS. You receive a tracking number when your jacket ships.'],
    ['Do you ship internationally?', 'Yes, we ship worldwide. Import duties, if any, are charged by your local customs office.'],
  ]],
  ['Returns & care', [
    ['Can I return a custom jacket?', 'Personalized jackets cannot be returned unless there is a manufacturing defect or an error on our side. We remake or repair at no cost in those cases.'],
    ['What if my jacket does not fit?', 'Contact us within 7 days of delivery. We offer one free alteration or a discounted remake for size issues.'],
    ['How do I care for wool and leather?', 'Spot clean wool, condition leather twice a year and have the jacket professionally dry-cleaned by a leather specialist. Never machine wash.'],
  ]],
];

export const ORDER_STATUSES = [
  ['new', 'Order received'],
  ['confirmed', 'Proof approved'],
  ['in_production', 'In production'],
  ['shipped', 'Shipped'],
  ['delivered', 'Delivered'],
];

export const BULK_TIERS = [
  ['10–24 jackets', '10% off', 'Free design proof, individual names'],
  ['25–49 jackets', '15% off', 'Free proof, free chest chenille letter'],
  ['50–99 jackets', '20% off', 'Dedicated account manager'],
  ['100+ jackets', 'Custom quote', 'Priority production slots'],
];
