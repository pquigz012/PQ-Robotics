/* PQ Robotics shop (white redesign preview).
   One product list, three ways to open details:
   data-detail="modal" (popup), "inline" (opens under the row), "drawer" (slides in from the right).
   Reserve buttons pick the item in the order form (#f-item) and scroll to it. */
(function () {
  'use strict';
  var IMG = 'assets/images/shop/';
  var V = '?v=20261128c';   // change this when a photo is replaced, so browsers load the new one
  // WARD's Shop control keeps its own copy of this list (BUILTIN in pq-assistant/pqassist/shop.py) and writes
  // shop-stock.js / shop-listings.js from it. Add, remove or rename a product here and change his list the same way,
  // or Shop control and this page stop agreeing (owner, 2026-12-21). Don't edit those two files by hand.
  var P = [
    { id: 'a1', anchor: 'bundle', cat: 'Drones', name: 'Antigravity A1', sub: '8K 360 drone, Essential Bundle', price: 1450, was: 1650, cond: 'New', tag: 'Holiday deal',
      img: IMG + 'a1-hero.jpg', gallery: ['a1-hero.jpg', 'a1-trio.jpg', 'a1-bundle.jpg', 'a1-grip.jpg', 'a1-goggles.jpg', 'a1-flying.jpg'],
      fits: [], blurb: 'Fly with goggles and a point-to-fly grip. Everything you need is in the box.',
      stats: [['8K', '360° video'], ['<249 g', 'No FAA registration for fun'], ['24 min', 'Per battery, 2 included'], ['10 km', 'Video link']],
      box: [['drone', 'A1 drone'], ['goggles', 'Vision goggles'], ['grip', 'Motion grip'], ['battery', '2 batteries'], ['hub', 'Charging hub'], ['props', 'Spare props'],
            ['case', 'Drone case'], ['bag', 'Sling bag'], ['pad', 'Landing pad'], ['vbatt', 'Goggle battery'], ['lens', 'Lens kit'], ['sd', '256 GB card']],
      opts: [['a1', 'Essential Bundle', 1450]],
      notes: ['Free returns if we ship it to you'] },
    { id: 'mini3-used', anchor: 'item-mini3-used', cat: 'Drones', name: 'DJI Mini 3', sub: 'Drone only, with props and gimbal cover', price: null, cond: 'Used',
      img: 'assets/images/shop/new/mini3-drone.jpg', fits: ['Mini 3'], blurb: 'Used DJI Mini 3, drone only. Tested and unbound from its old DJI account, ready to link to yours. Comes with propellers and the gimbal cover.',
      stats: [['4K HDR', 'Video'], ['38 min', 'Per battery'], ['<249 g', 'Folds small'], ['10 km', 'Video link']],
      feats: [['Holds steady', 'Let go of the sticks and it hovers in place.'], ['Vertical video', 'The camera turns upright for Reels and TikTok.'],
              ['One-tap shots', 'QuickShots fly the camera moves for you.'], ['Easy to carry', 'Folds up to fit in a small bag.']],
      need: 'A Mini 3 battery, a USB-C wall charger, and a DJI RC-N1 or DJI RC controller.', pair: ['batt', 'rc-n'],
      opts: [['mini3-used', 'Mini 3, drone only (used)', null]] },
    { id: 'mini4pro', anchor: 'item-mini4pro', cat: 'Drones', name: 'DJI Mini 4 Pro', sub: 'Drone body only', price: null, cond: 'New', tag: 'New · Sealed',
      img: 'assets/images/shop/new/mini4pro-flying.jpg', fits: ['Mini 4 Pro'], blurb: "The small drone that shoots like a big one. 4K HDR video, sensors on every side, and light enough that you don't have to register it for fun flying. This is the body only: no battery, charger or controller.",
      stats: [['4K 60', 'HDR video'], ['34 min', 'Max flight time'], ['<249 g', 'No FAA registration for fun'], ['20 km', 'Video link']],
      feats: [['Senses every side', 'Spots obstacles in all directions and can steer around them.'], ['Follows you', 'ActiveTrack keeps you in the frame while you move.'],
              ['Vertical video', 'The camera turns upright for Reels and TikTok.'], ['48MP photos', 'Sharp enough to crop in and still print.']],
      need: 'A Mini 4 Pro battery, a USB-C wall charger, and a DJI RC 2, RC-N2 or RC-N3 controller.', pair: ['batt', 'rc2'],
      opts: [['mini4pro', 'Mini 4 Pro, drone body only', null]] },
    { id: 'mini3', anchor: 'item-mini3', cat: 'Drones', name: 'DJI Mini 3', sub: 'Drone body only', price: null, cond: 'New', tag: 'New · Sealed', ship: true,
      img: 'assets/images/shop/new/mini3-drone.jpg',
      fits: ['Mini 3'], blurb: 'A great first drone. Light, folds small and shoots sharp 4K video. Brand new and sealed. This is the body only: no battery, charger or controller.',
      stats: [['4K HDR', 'Video'], ['38 min', 'Per battery'], ['<249 g', 'Folds small'], ['10 km', 'Video link']],
      feats: [['Holds steady', 'Let go of the sticks and it hovers in place.'], ['Vertical video', 'The camera turns upright for Reels and TikTok.'],
              ['One-tap shots', 'QuickShots fly the camera moves for you.'], ['Easy to carry', 'Folds up to fit in a small bag.']],
      need: 'A Mini 3 battery, a USB-C wall charger, and a DJI RC-N1 or DJI RC controller.', pair: ['batt', 'rc-n'],
      opts: [['mini3', 'Mini 3, drone body only', null]] },
    { id: 'neo', anchor: 'item-neo', cat: 'Drones', name: 'DJI Neo', sub: 'Fly More Combo, with RC-N3 and 3 batteries', price: null, cond: 'New', tag: 'New · Sealed', ship: true,
      img: 'assets/images/shop/new/neo.jpg', gallery: ['new/neo.jpg', 'new/neo-combo.jpg', 'new/neo-box.jpg'],
      fits: ['Neo'], blurb: "DJI's smallest drone, and the easiest one to start with. It takes off from your hand, follows you and lands back in your palm. Brand new and sealed, with the controller and three batteries.",
      stats: [['135 g', 'Smallest DJI drone'], ['4K', 'Video'], ['3', 'Batteries'], ['Palm', 'Takeoff and landing']],
      feats: [['Fly it three ways', 'With the controller, from your phone, or with nothing in your hands.'], ['Follows you', 'Pick a person and it keeps them in the frame.'],
              ['Covered propellers', 'Guards all the way around make it safer near people.'], ['Fits in your hand', 'Lighter than most phones.']],
      need: 'Your phone and a USB-C wall charger. The controller and batteries are in the box.',
      opts: [['neo', 'Neo Fly More Combo', null]] },
    // On its way (owner, 2026-12-30: "add in a coming soon: Mavic 4 Pro ... just the body"). next: true = while it's out it
    // shows in full colour (wide: true = two columns) and can be asked for early, instead of the grey sold-out look
    { id: 'mavic4pro', anchor: 'item-mavic4pro', cat: 'Drones', name: 'DJI Mavic 4 Pro', sub: 'Drone body only, 64GB', price: 2699, cond: 'New', ship: true, next: true, wide: true,
      lead: "DJI's flagship and the powerhouse of the lineup. Three cameras, 6K video and up to 51 minutes in the air.",
      img: 'assets/images/shop/new/mavic4pro-flying.jpg', gallery: ['new/mavic4pro-flying.jpg', 'new/mavic4pro-top.jpg', 'new/mavic4pro-folded.jpg', 'new/mavic4pro-under.jpg'],
      fits: ['Mavic 4 Pro'], blurb: "DJI's flagship, and the powerhouse of the whole lineup. Three cameras take you from wide to far, led by a 100MP Hasselblad, on a gimbal that turns a full 360°. This is the body only: no battery, charger or controller.",
      stats: [['100MP', 'Hasselblad camera'], ['6K 60', 'HDR video'], ['51 min', 'Max flight time'], ['30 km', 'Video link']],
      // laid out like the big drone shops: short intro, quick numbers, a few bold features, what you need to fly it (owner, 2026-12-30)
      feats: [['Three cameras', 'Wide, 70 mm and 168 mm. Get close without flying close.'], ['360° gimbal', 'The camera rolls all the way around for tilted, vertical and spinning shots.'],
              ['Sees in low light', 'Senses obstacles on every side, even when it gets dark.'], ['64GB built in', 'Start shooting without a memory card.']],
      need: 'A Mavic 4 Pro battery and charger, and a DJI RC 2 or RC Pro 2 controller.', pair: ['rc2'],
      opts: [['mavic4pro', 'Mavic 4 Pro 64GB, drone body only', 2699]],
      notes: ['Over 250 g, so register it with the FAA before you fly'] },
    // Used Mini 5 Pros the shop repairs to sell (owner, 2026-12-31: "unsealed used like new ... being repaired for sell"): Coming soon until counted in
    { id: 'mini5pro-used', anchor: 'item-mini5pro-used', cat: 'Drones', name: 'DJI Mini 5 Pro', sub: 'Drone body only, repaired by us', price: 749, cond: 'Like new', ship: true, next: true,
      lead: 'A big 1-inch camera in a palm-size drone.',
      img: IMG + 'used/mini5pro-front.jpg', gallery: ['used/mini5pro-front.jpg', 'used/mini5pro-back.jpg', 'used/mini5pro-folded.jpg', 'used/mini5pro-under.jpg'],
      fits: ['Mini 5 Pro'], blurb: "DJI's top small drone, with a big 1-inch camera that keeps its detail after dark. Used but like new: repaired and tested in our own shop. This is the body only: no battery, charger or controller.",
      stats: [['50MP', '1-inch camera'], ['4K 60', 'HDR video'], ['36 min', 'Max flight time'], ['20 km', 'Video link']],
      feats: [['Shoots after dark', 'The bigger sensor takes in more light than the Mini 4 Pro.'], ['Sees obstacles at night', 'Front LiDAR and sensors on every side help it steer clear in low light.'],
              ['Camera rolls 225°', 'Vertical video and tilted shots without cropping.'], ['42GB built in', 'Start shooting without a memory card.']],
      need: 'A Mini 5 Pro battery, a USB-C wall charger, and a DJI RC 2 or RC-N3 controller.', pair: ['rc2'],
      opts: [['mini5pro-used', 'Mini 5 Pro, drone body only (used, like new)', 749]],
      notes: ["About 249.9 g with the standard battery. At 250 g or more, it has to be registered with the FAA", "These are DJI's photos. Ask us for pictures of the exact drone"] },
    { id: 'rc2', anchor: 'item-rc2', cat: 'Controllers', name: 'DJI RC 2 Controller', price: 399, cond: 'Used', img: IMG + 'used/rc2.jpg',
      fits: ['Mini 4 Pro', 'Mini 5 Pro', 'Air 3', 'Air 3S', 'Neo', 'Mavic 4 Pro'], blurb: 'Built-in screen. No phone needed.', opts: [['rc2', 'RC 2', 399]] },
    { id: 'rc-n', anchor: 'item-rc-n', cat: 'Controllers', name: 'DJI RC-N1 Controller', price: 150, cond: 'New', tag: 'New · Sealed', img: IMG + 'used/rc-n.jpg',
      gallery: ['used/rc-n.jpg', 'new/rcn1-cable-micro-usb.jpg', 'new/rcn1-cable-usb-c.jpg'],
      fits: ['Mini 3', 'Mini 3 Pro'], blurb: 'Brand new and sealed. Uses your phone as the screen. Comes with USB-C and Android (Micro-USB) phone cables.',
      opts: [['rc-n1', 'RC-N1', 150]] },
    // RC-N2 / RC-N3: hidden for now (PQ_STOCK "hide"); WARD can put them back when restocked
    { id: 'rc-n23', anchor: 'item-rc-n23', cat: 'Controllers', name: 'DJI RC-N Controller', price: 145, cond: 'Used', img: IMG + 'used/rc-n.jpg',
      fits: ['Mini 4 Pro', 'Mini 5 Pro'], blurb: 'Uses your phone as the screen. Pick the one for your drone.',
      opts: [['rc-n2', 'RC-N2 · Mini 4 Pro', 145], ['rc-n3', 'RC-N3 · Mini 4 Pro, Mini 5 Pro', 145]] },
    { id: 'm4arms', anchor: 'item-mini4pro-arms', cat: 'Arms', name: 'DJI Mini 4 Pro Arms', price: 59, cond: 'Used', img: IMG + 'used/mini4pro-arms.jpg',
      fits: ['Mini 4 Pro'], blurb: 'Motor included. Priced per arm.',
      opts: [['mini4pro-arm-front-left', 'Front left', 59], ['mini4pro-arm-front-right', 'Front right', 59], ['mini4pro-arm-rear-left', 'Rear left', 59], ['mini4pro-arm-rear-right', 'Rear right', 59]] },
    { id: 'm5arms', anchor: 'item-mini5pro-arms', cat: 'Arms', name: 'DJI Mini 5 Pro Arms', price: 95, from: true, cond: 'Used', img: IMG + 'used/mini5pro-arms.jpg',
      fits: ['Mini 5 Pro'], blurb: 'Motor included. Priced per arm.',
      opts: [['mini5pro-arm-front-left', 'Front left', 110], ['mini5pro-arm-front-right', 'Front right', 110], ['mini5pro-arm-rear-left', 'Rear left', 95], ['mini5pro-arm-rear-right', 'Rear right', 95]] },
    { id: 'm3arms', anchor: 'item-mini3-arms', cat: 'Arms', name: 'DJI Mini 3 Pro Arms', price: 49, from: true, cond: 'Used', img: IMG + 'used/mini3-arms.jpg',
      fits: ['Mini 3 Pro'], blurb: 'Motor included. Mini 3 Pro only, not the plain Mini 3.',
      opts: [['mini3pro-arm-front-left', 'Front left', 69], ['mini3pro-arm-front-right', 'Front right', 69], ['mini3pro-arm-rear-left', 'Rear left', 49], ['mini3pro-arm-rear-right', 'Rear right', 49]] },
    { id: 'batt', anchor: 'item-mini4pro-batteries', cat: 'Power & cases', name: 'DJI Mini 4 Pro / Mini 3 Batteries & Hub', short: 'batteries', of: ['mini4pro-battery', 'battery-plus'], price: 119, from: true, cond: 'Used', img: IMG + 'used/mini4pro-batteries.jpg',
      gallery: ['used/mini4pro-batteries.jpg', 'new/battery-plus.jpg'],
      fits: ['Mini 3', 'Mini 3 Pro', 'Mini 4 Pro'],
      blurb: 'The standard Mini 4 Pro battery (BWX140, 2590 mAh) keeps a Mini 4 Pro under 249 g and also fits the Mini 3 Pro. The Plus (BWX162, 3850 mAh) flies longer and fits the Mini 3, Mini 3 Pro and Mini 4 Pro, but puts the drone over 249 g. The two-way hub charges three batteries one after another and comes with its cable (not for the Mini 5 Pro, which uses its own hub).',
      opts: [['mini4pro-battery', 'Standard battery (Mini 4 Pro, Mini 3 Pro)', 119], ['battery-plus', 'Plus battery, 3850 mAh (Mini 3, 3 Pro, 4 Pro)', 100], ['charging-hub', 'Charging hub + cable', 60], ['mini4pro-batteries', '3 standard batteries + hub', 299]] },
    { id: 'case', anchor: 'item-mini4pro-case', cat: 'Power & cases', name: 'DJI Mini 4 Pro Hard Case', price: 100, cond: 'Used', img: IMG + 'used/mini4pro-case.jpg',
      fits: ['Mini 4 Pro'], blurb: 'HPRC 2300. Holds the drone, controller, batteries and hub.', opts: [['mini4pro-case', 'HPRC 2300', 100]] },
    { id: 'neo-case', anchor: 'item-neo-case', cat: 'Power & cases', name: 'DJI Neo Carrying Case', price: null, cond: 'New', ship: true, img: IMG + 'new/neo-case-1.jpg', gallery: ['new/neo-case-1.jpg', 'new/neo-case-2.jpg', 'new/neo-case-3.jpg', 'new/neo-case-4.jpg'],
      fits: ['Neo'], blurb: 'STARTRC case. Holds the Neo, the RC-N3 or RC-N2 controller, batteries and the charging hub. Not for the Neo 2.',
      opts: [['neo-case', 'STARTRC case', null]] },
    { id: 'springs', anchor: 'item-axis-springs', cat: 'Small parts', name: 'Arm Axis Springs', price: 20, from: true, cond: 'Used', img: IMG + 'used/axis-springs.jpg',
      fits: ['Mini 3', 'Mini 3 Pro', 'Mini 4 Pro'], blurb: 'Front arm hinge shaft and spring.',
      opts: [['axis-springs', '1 axis', 20], ['axis-springs-kit', 'Kit: 2 axes + tools', 39]] },
    { id: 'dampers', anchor: 'item-gimbal-dampers', cat: 'Small parts', name: 'Gimbal Dampers', price: 15, cond: 'New', img: IMG + 'used/gimbal-dampers.jpg',
      fits: ['Mini 3', 'Mini 3 Pro', 'Mini 4 Pro'], blurb: 'The rubber mounts that keep the camera steady. Left and right pair.',
      opts: [['gimbal-dampers', 'Pair', 15]] },
    // Gimbal covers and side caps (2026-12-21): were WARD listings with several choices; now built in, so WARD's
    // Shop control can count, price and push each choice like the other parts
    { id: 'gimbal-covers', anchor: 'item-mini-4-pro-gimbal-protector', cat: 'Small parts', name: 'Gimbal Covers', price: 20, from: true, cond: 'Used',
      img: IMG + 'ward/gimbal-cover-mini4pro.jpg',
      gallery: ['ward/gimbal-cover-mini4pro.jpg', 'ward/gimbal-cover-mini5pro.jpg', 'ward/gimbal-cover-mini3.jpg', 'ward/mini-3-pro-gimbal-cover-white-1.jpg', 'ward/gimbal-cover-mini2.jpg'],
      fits: ['Mini 2', 'Mini 3', 'Mini 3 Pro', 'Mini 4 Pro', 'Mini 5 Pro'],
      blurb: 'Snap-on cover that holds the gimbal still and protects the camera while the drone is packed away. Pick your drone. Take it off before flying.',
      opts: [['mini-4-pro-gimbal-protector', 'Mini 4 Pro (clear)', 29], ['mini-5-pro-gimbal-protector', 'Mini 5 Pro (clear)', 30], ['mini-3-gimbal-protector', 'Mini 3 (clear)', 20],
             ['mini-3-pro-gimbal-cover-white', 'Mini 3 Pro (white)', 29], ['mini-2-gimbal-protector', 'Mini 2 (clear)', 20]] },
    { id: 'side-caps', anchor: 'item-gimbal-side-caps', cat: 'Small parts', name: 'Gimbal Side Caps', price: 13, from: true, cond: 'Used',
      img: IMG + 'ward/gimbal-side-caps-1.jpg', fits: ['Mini 3', 'Mini 3 Pro', 'Mini 4 Pro'],
      blurb: 'Replacement side cap for the gimbal. Pick your drone and the side (left or right).',
      opts: [['gimbal-side-cap-mini3-l', 'Mini 3 · Left', 13], ['gimbal-side-cap-mini3-r', 'Mini 3 · Right', 13], ['gimbal-side-cap-mini3pro-l', 'Mini 3 Pro · Left', 13],
             ['gimbal-side-cap-mini3pro-r', 'Mini 3 Pro · Right', 13], ['gimbal-side-cap-mini4pro-l', 'Mini 4 Pro · Left', 18], ['gimbal-side-cap-mini4pro-r', 'Mini 4 Pro · Right', 18]] },
    { id: 'props', anchor: 'item-propellers', cat: 'Small parts', name: 'Propeller Pairs', price: 11, cond: 'Used', img: IMG + 'new/props.jpg',
      fits: ['Mini 3', 'Mini 3 Pro', 'Mini 4 Pro'], blurb: 'One pair is one CW and one CCW propeller. Pick your drone.',
      opts: [['prop-pair-mini3', 'Mini 3', 11], ['prop-pair-mini3pro', 'Mini 3 Pro', 12], ['prop-pair-mini4pro', 'Mini 4 Pro', 12]] },
    { id: 'inspire2-drop', anchor: 'item-inspire2-drop-kit', cat: 'Other', name: 'DJI Inspire 2 Drop Kit', price: 60, cond: 'Used', img: IMG + 'new/inspire2-drop-kit.jpg',
      fits: ['Inspire 2'], blurb: 'Drop kit for the DJI Inspire 2. Complete and tested.',
      opts: [['inspire2-drop-kit', 'Drop kit', 60]] }
  ];
  // WARD, the shop assistant (2026-12-04): items he listed from bulk orders (shop-listings.js) and which items are sold
  // out (shop-stock.js). He writes both files when the owner tells him about a sale or an order. The page never says
  // how many are left (owner: "do not show last one").
  var STOCK = window.PQ_STOCK || {}, PRICES = window.PQ_PRICES || {}, EDITS = window.PQ_EDITS || {};
  // Whole dollars everywhere, no cents (owner, 2026-12-30): a price typed as 84.99 shows and adds up as $85
  Object.keys(PRICES).forEach(function (k) { if (PRICES[k] != null) PRICES[k] = Math.round(Number(PRICES[k])); });
  // Prices changed through WARD, and items he removed ("hide") from the shop: options go, a product with none left goes
  P = P.filter(function (p) {
    var ed = EDITS[p.id];   // a new name or main photo set on WARD's control center
    if (ed && ed.name) p.name = ed.name;
    if (ed && /^(New|Like new|Used)$/.test(ed.cond || '') && ed.cond !== p.cond) { p.cond = ed.cond; delete p.tag; }   // condition switch on the control center
    if (ed && typeof ed.blurb === 'string') p.blurb = ed.blurb;
    if (ed && Array.isArray(ed.fits)) p.fits = ed.fits.filter(function (f) { return typeof f === 'string'; });
    if (ed && ed.img && /^assets\/images\/shop\/ward\/[a-z0-9-]+\.jpg$/.test(ed.img)) {
      p.img = ed.img;
      if (p.gallery) p.gallery = [ed.img.replace('assets/images/shop/', '')].concat(p.gallery.slice(1));
    }
    p.opts = p.opts.filter(function (o) { return STOCK[o[0]] !== 'hide'; }).map(function (o) {
      return PRICES[o[0]] != null ? [o[0], o[1], Number(PRICES[o[0]])] : o;
    });
    if (!p.opts.length) return false;
    var priced = p.opts.map(function (o) { return o[2]; }).filter(function (n) { return n != null; });   // null = price not set yet
    var low = priced.length ? Math.min.apply(null, priced) : null;
    p.price = low;
    if (priced.some(function (n) { return n !== low; })) p.from = true;   // options at different prices: "From $…"
    if (p.was && (p.price == null || p.was <= p.price)) delete p.was;
    return true;
  });
  (window.PQ_LISTINGS || []).forEach(function (x) {
    if (x && x.id && x.name && x.img && x.opts && x.opts.length && !P.some(function (p) { return p.id === x.id; })) {
      if (x.opts[0][2] == null) return;   // WARD keeps a new listing off the page until it has a price
      x.fits = x.fits || [];
      x.opts.forEach(function (o) { if (o[2] != null) o[2] = Math.round(Number(o[2])); });
      var xp = x.opts.map(function (o) { return o[2]; }).filter(function (n) { return n != null; });   // several choices at different prices: "From $…"
      x.price = Math.min.apply(null, xp); if (xp.some(function (n) { return n !== x.price; })) x.from = true;
      P.push(x);
    }
  });
  // In stock unless WARD's stock file says "out". (ship: true only changes the wording to "on its way" while it's out.)
  var optState = function (sku) { return STOCK[sku] === 'out' ? 'out' : 'in'; };
  var state = function (p) {   // out = every option sold out (Coming soon)
    return p.opts.every(function (o) { return optState(o[0]) === 'out'; }) ? 'out' : 'in';
  };
  var firstOpen = function (p) {
    for (var i = 0; i < p.opts.length; i++) if (optState(p.opts[i][0]) !== 'out') return i;
    return 0;
  };
  var coming = function (p) { return !!p.next && state(p) === 'out'; };   // on its way: can be asked for early
  var rank = function (p) { return coming(p) ? 1 : state(p) === 'out' ? 2 : 0; };
  var soonLast = function (a, b) { return rank(a) - rank(b); };  // in stock, then on its way, then sold out
  var BY = {}; P.forEach(function (p) { BY[p.id] = p; });
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var priceLabel = function (p) { return p.price == null ? 'Price coming soon' : (p.from ? 'From ' : '') + money(p.price); };
  var priceOf = function (n) { return n == null ? 'Price coming soon' : money(n); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var root = document.documentElement;
  var mode = root.getAttribute('data-detail') || 'modal';
  var grid = document.getElementById('grid');
  if (!grid) return;
  var grouped = grid.hasAttribute('data-grouped');

  function card(p) {
    var st = state(p), nx = coming(p);
    return '<button type="button" class="card' + (p.price != null && p.price <= 39 && st !== 'out' ? ' small-gift' : '') + (nx ? ' next' + (p.wide ? ' wide' : '') : st === 'out' ? ' soon' : '') + '"' + (p.anchor ? ' id="' + p.anchor + '"' : '') + ' data-id="' + p.id + '" data-fits="' + esc(p.fits.join('|')) + '" aria-haspopup="dialog">' +
      '<span class="card-ph"><img src="' + p.img + V + '" alt="" loading="lazy"></span>' +
      '<span class="card-tx">' + (st === 'out' ? '<span class="card-tag soon">Coming soon</span>'
        : '<span class="card-tag' + (p.cond === 'New' ? ' new' : '') + '">' + (p.tag || p.cond) + '</span>') +
      '<span class="card-name">' + esc(p.name) + '</span>' +
      (p.sub && p.cat === 'Drones' && p.id !== 'a1' ? '<span class="card-sub">' + esc(p.sub) + '</span>' : '') +
      (nx && p.lead ? '<span class="card-lead">' + esc(p.lead) + '</span>' : '') +
      '<span class="card-price">' + priceLabel(p) + (p.was ? ' <s>' + money(p.was) + '</s>' : '') + '</span></span>' +
      '<span class="card-more" aria-hidden="true">Details <i>&rsaquo;</i></span></button>';
  }

  // Render the cards (flat or grouped by category)
  var CAT_ORDER = ['Drones', 'Controllers', 'Power & cases', 'Arms', 'Small parts'];
  var CAT_NAME = { 'Power & cases': 'Batteries & cases' };
  var catName = function (c) { return CAT_NAME[c] || c; };
  var inShop = P.filter(function (p) { return !(grouped && document.getElementById('bundle') && p.id === 'a1'); });
  var cats = CAT_ORDER.slice(); inShop.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
  cats = cats.filter(function (c) { return inShop.some(function (p) { return p.cat === c; }); });
  var HELP = '<div class="shop-help"><div><b>Not sure which part you need?</b><span>Text us a photo of the break. We\'ll tell you what fits and what it costs to fix.</span></div>' +
    '<a class="btn" href="sms:+14044089063">Text a photo to (404) 408-9063</a></div>';
  if (grouped) {
    grid.innerHTML = cats.map(function (c) {
      return '<section class="aisle" data-cat="' + esc(c) + '"' + (c === 'Drones' ? ' id="drones"' : '') + '><h2 class="aisle-t">' + esc(catName(c)) + '</h2><div class="cards">' +
        inShop.filter(function (p) { return p.cat === c; }).sort(soonLast).map(card).join('') + '</div></section>' + (c === 'Arms' ? HELP : '');
    }).join('') + (cats.indexOf('Arms') < 0 ? HELP : '') + '<p class="shop-none" hidden>Nothing here yet for that pick. Call <a href="tel:+14044089063">(404) 408-9063</a> and we\'ll check the back.</p>';
  } else {
    var dgrid = document.getElementById('drone-grid');
    var isDrone = function (p) { return p.cat === 'Drones'; };
    if (dgrid) dgrid.innerHTML = P.filter(function (p) { return isDrone(p) && p.id !== 'a1'; }).sort(soonLast).map(card).join('');
    // Keep each kind together (controllers, arms, power & cases, small parts), Coming soon last within its kind
    var order = []; P.forEach(function (p) { if (order.indexOf(p.cat) < 0) order.push(p.cat); });
    grid.innerHTML = P.filter(function (p) {
      if (dgrid && isDrone(p)) return false;
      return !grid.hasAttribute('data-skip-a1') || p.id !== 'a1';
    }).sort(function (a, b) { return order.indexOf(a.cat) - order.indexOf(b.cat) || soonLast(a, b); }).map(card).join('');
  }

  // Detail content
  function detail(p) {
    var gal = p.gallery ? '<div class="d-thumbs">' + p.gallery.map(function (g, i) {
      return '<button type="button" class="d-th' + (i ? '' : ' on') + '" data-src="' + IMG + g + V + '"><img src="' + IMG + g + V + '" alt=""></button>';
    }).join('') + '</div>' : '';
    var st = state(p), nx = coming(p), pick0 = firstOpen(p);
    var opts = p.opts.length > 1 ? '<div class="d-lbl">Choose</div><div class="d-opts">' + p.opts.map(function (o, i) {
      var os = optState(o[0]);
      return '<button type="button" class="d-opt' + (i === pick0 && os !== 'out' ? ' on' : '') + (os === 'out' ? ' soon' : '') + '" data-v="' + o[0] + '" data-p="' + o[2] + '"' + (os === 'out' ? ' disabled' : '') + '>' + esc(o[1]) +
        (p.from ? ' <b>' + priceOf(o[2]) + '</b>' : '') + (os === 'out' ? '<small>Coming soon</small>' : '') + '</button>';
    }).join('') + '</div>' : '';
    var fits = p.fits.length && !p.need ? '<div class="d-lbl">Fits</div><div class="d-fits">' + p.fits.map(function (f) { return '<span>' + esc(f) + '</span>'; }).join('') + '</div>' : '';
    var stats = p.stats ? '<div class="d-stats">' + p.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' : '';
    var box = p.box ? '<div class="d-lbl">In the box</div><div class="d-box">' + p.box.map(function (b) {
      return '<figure><img src="' + IMG + 'box/' + b[0] + '.jpg' + V + '" alt="" loading="lazy"><figcaption>' + b[1] + '</figcaption></figure>';
    }).join('') + '</div>' : '';
    var inbox = p.inbox ? '<div class="d-lbl">In the box</div><ul class="d-inbox">' + p.inbox.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '';
    var mates = (p.pair || []).map(function (id) { return BY[id]; }).filter(function (m) { return m && state(m) !== 'out' && m.price != null; });   // things of ours that go with it
    var more = p.feats || p.need ? '<div class="d-more">' +
      (p.feats ? '<div class="d-lbl">Why it stands out</div><div class="d-feats">' + p.feats.map(function (f) { return '<div><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></div>'; }).join('') + '</div>' : '') +
      (p.need ? '<div class="d-lbl">What you need to fly it</div><p class="d-need">' + esc(p.need) +
        mates.map(function (m) {
          var ps = m.opts.filter(function (o) { return (!m.of || m.of.indexOf(o[0]) >= 0) && optState(o[0]) !== 'out' && o[2] != null; }).map(function (o) { return o[2]; });   // batteries: the battery prices, not the hub's
          if (!ps.length) return '';
          var low = Math.min.apply(null, ps);
          return ' <button type="button" class="d-mate" data-open="' + m.id + '">We have ' + esc(m.short || 'the ' + m.name.replace(/ Controller$/, '')) + ', ' + (ps.some(function (n) { return n !== low; }) ? 'from ' : '') + money(low) + ' &rsaquo;</button>';
        }).join('') + '</p>' : '') + '</div>' : '';
    var notes = p.notes ? '<ul class="d-notes">' + p.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '';
    return '<div class="d-wrap" data-id="' + p.id + '">' +
      '<button type="button" class="d-x" aria-label="Close">&times;</button>' +
      '<div class="d-media"><div class="d-big"><img src="' + p.img + V + '" alt="' + esc(p.name) + '"></div>' + gal + '</div>' +
      '<div class="d-info"><span class="card-tag' + (nx ? ' next' : st === 'out' ? ' soon' : p.cond === 'New' ? ' new' : '') + '">' + p.cond + ' · ' + (st === 'out' ? 'Coming soon' : 'In stock') + '</span>' +
      '<h3 class="d-name">' + esc(p.name) + '</h3>' + (p.sub ? '<p class="d-sub">' + esc(p.sub) + '</p>' : '') +
      '<div class="d-price"><b>' + priceOf(p.opts[pick0][2]) + '</b>' + (p.was ? ' <s>' + money(p.was) + '</s> <em>Save ' + money(p.was - p.price) + '</em>' : '') + '</div>' +
      '<p class="d-blurb">' + esc(p.blurb) + '</p>' + stats + inbox + opts + fits +
      (nx ? '<button type="button" class="btn d-go">Save me one</button>' +
        '<p class="d-fine">Nothing to pay now. We\'ll tell you first when it\'s ready.</p>'
        : st === 'out' ? '<button type="button" class="btn d-go" disabled>Coming soon</button>' +
        (p.ship ? '<p class="d-fine">On its way to the shop. Call <a href="tel:+14044089063">(404) 408-9063</a> and we\'ll tell you when it lands.</p>'
          : '<p class="d-fine">Sold out for now. Call <a href="tel:+14044089063">(404) 408-9063</a> and we\'ll tell you when it\'s back.</p>')
        : '<button type="button" class="btn d-go">Reserve it</button>' +
        '<p class="d-fine">Nothing to pay now. Pick up at the shop.</p>') + notes + '</div>' + more + box + '</div>';
  }

  // Containers per mode
  var host, scrim, openCard = null;
  if (mode === 'inline') {
    host = document.createElement('div'); host.className = 'inline-detail';
  } else {
    scrim = document.createElement('div'); scrim.className = 'scrim';
    host = document.createElement('div'); host.className = mode === 'drawer' ? 'drawer' : 'modal';
    host.setAttribute('role', 'dialog'); host.setAttribute('aria-modal', 'true');
    document.body.appendChild(scrim); document.body.appendChild(host);
    scrim.addEventListener('click', close);
  }

  function rowEnd(btn) {
    var cards = Array.prototype.slice.call(btn.parentNode.querySelectorAll('.card')).filter(function (c) { return c.offsetParent; });
    var top = btn.offsetTop, last = btn;
    cards.forEach(function (c) { if (Math.abs(c.offsetTop - top) < 4) last = c; });
    return last;
  }

  function open(id, btn) {
    var p = BY[id]; if (!p) return;
    if (mode === 'inline' && openCard === btn) { close(); return; }
    host.innerHTML = detail(p);
    wire(p);
    if (mode === 'inline') {
      if (openCard) openCard.classList.remove('open');
      var end = rowEnd(btn);
      end.parentNode.insertBefore(host, end.nextSibling);
      host.classList.remove('show'); void host.offsetWidth; host.classList.add('show');
      btn.classList.add('open'); openCard = btn;
      var y = btn.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      openCard = btn;
      host.classList.add('show'); scrim.classList.add('show');
      document.body.classList.add('lock');
      host.scrollTop = 0;
      var x = host.querySelector('.d-x'); if (x) x.focus({ preventScroll: true });
    }
  }
  function close() {
    if (mode === 'inline') {
      if (host.parentNode) host.parentNode.removeChild(host);
      if (openCard) openCard.classList.remove('open');
    } else {
      host.classList.remove('show'); scrim.classList.remove('show');
      document.body.classList.remove('lock');
      if (openCard) openCard.focus({ preventScroll: true });
    }
    openCard = null;
  }

  function wire(p) {
    var chosen = p.opts[firstOpen(p)][0];
    host.querySelector('.d-x').addEventListener('click', close);
    Array.prototype.forEach.call(host.querySelectorAll('.d-opt'), function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        host.querySelectorAll('.d-opt').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on'); chosen = b.getAttribute('data-v');
        var dp = b.getAttribute('data-p'); host.querySelector('.d-price b').textContent = dp && dp !== 'null' ? money(+dp) : 'Price coming soon';
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('.d-th'), function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.d-th').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on'); host.querySelector('.d-big img').src = b.getAttribute('data-src');
      });
    });
    host.querySelector('.d-go').addEventListener('click', function () {
      if (this.disabled) return;
      fillForm(chosen); close();
      var f = document.getElementById('order'); if (f) f.scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.addEventListener('click', function (e) {
    var c = e.target.closest('.card, [data-open]');
    if (!c) return;
    open(c.getAttribute('data-id') || c.getAttribute('data-open'), c.classList.contains('card') ? c : document.querySelector('.card[data-id="' + c.getAttribute('data-open') + '"]') || c);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openCard) close();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute && e.target.hasAttribute('data-open')) { e.preventDefault(); e.target.click(); }
  });

  // Shop organizer (sidebar): category + drone model + in stock now, with counts that follow the other picks
  var fCat = document.getElementById('f-cat'), fModel = document.getElementById('f-model'), fIn = document.getElementById('f-instock');
  if (fCat && fModel && grouped) {
    var MODEL_ORDER = ['Mini 2', 'Mini 3', 'Mini 3 Pro', 'Mini 4 Pro', 'Mini 5 Pro', 'Neo', 'Air 2S', 'Air 3', 'Air 3S', 'Mavic 3', 'Mavic 4 Pro', 'Inspire 2'];
    var modelOf = function (f) { return /^Mavic 3/.test(f) ? 'Mavic 3' : f; };   // Mavic 3 Classic / Cine / Pro list under Mavic 3
    var models = [];
    inShop.forEach(function (p) { p.fits.forEach(function (f) { var m = modelOf(f); if (models.indexOf(m) < 0) models.push(m); }); });
    models.sort(function (a, b) {
      var ia = MODEL_ORDER.indexOf(a), ib = MODEL_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    var pick = { cat: 'all', model: 'all' };
    var fitsModel = function (p, m) { return m === 'all' || p.fits.some(function (f) { return modelOf(f) === m; }); };
    var okStock = function (p) { return !fIn || !fIn.checked || state(p) !== 'out'; };
    var shows = function (p, cat, model) { return (cat === 'all' || p.cat === cat) && fitsModel(p, model) && okStock(p); };
    var count = function (cat, model) { return inShop.filter(function (p) { return shows(p, cat, model); }).length; };
    var btn = function (v, label) { return '<button type="button" data-v="' + esc(v) + '">' + esc(label) + ' <i></i></button>'; };
    fCat.innerHTML = btn('all', 'Everything') + cats.map(function (c) { return btn(c, catName(c)); }).join('');
    fModel.innerHTML = btn('all', 'All models') + models.map(function (m) { return btn(m, m); }).join('');
    var apply = function (scroll) {
      [[fCat, 'cat'], [fModel, 'model']].forEach(function (g) {
        g[0].querySelectorAll('button').forEach(function (b) {
          var v = b.getAttribute('data-v'), n = g[1] === 'cat' ? count(v, pick.model) : count(pick.cat, v);
          b.classList.toggle('on', v === pick[g[1]]); b.setAttribute('aria-pressed', v === pick[g[1]]);
          b.querySelector('i').textContent = n; b.disabled = !n && v !== pick[g[1]];
        });
      });
      if (mode === 'inline' && openCard) close();
      var shown = 0;
      grid.querySelectorAll('.card').forEach(function (c) {
        var p = BY[c.getAttribute('data-id')], on = !!p && shows(p, pick.cat, pick.model);
        c.hidden = !on; if (on) shown++;
      });
      grid.querySelectorAll('.aisle').forEach(function (a) { a.hidden = !a.querySelector('.card:not([hidden])'); });
      grid.classList.toggle('flat', pick.model !== 'all' && pick.cat === 'all');   // one drone picked: its drone and parts in one grid
      grid.querySelector('.shop-none').hidden = shown > 0;
      grid.querySelector('.shop-help').hidden = pick.cat === 'Drones';
      var nEl = document.getElementById('shop-n');
      if (nEl) nEl.textContent = shown + (shown === 1 ? ' item' : ' items') +
        (pick.model !== 'all' ? ' for the ' + pick.model : '') + (pick.cat !== 'all' ? ' in ' + catName(pick.cat) : '');
      if (scroll) {
        var top = document.getElementById('shop').getBoundingClientRect().top;
        if (top < 0 || top > innerHeight * 0.6) window.scrollTo({ top: scrollY + top - 80, behavior: 'smooth' });
      }
    };
    [[fCat, 'cat'], [fModel, 'model']].forEach(function (g) {
      g[0].addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b.disabled) return;
        var v = b.getAttribute('data-v');
        pick[g[1]] = pick[g[1]] === v ? 'all' : v;   // clicking the one already picked unpicks it
        apply(true);
      });
    });
    if (fIn) fIn.addEventListener('change', function () { apply(false); });
    apply(false);
  }

  // Shop-by-drone chips
  Array.prototype.forEach.call(document.querySelectorAll('.chips button'), function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      document.querySelectorAll('.chips button').forEach(function (o) { o.classList.toggle('on', o === b); });
      if (mode === 'inline' && openCard) close();
      document.querySelectorAll('#grid .card').forEach(function (c) {
        var fits = c.getAttribute('data-fits').split('|');
        c.hidden = !(f === 'all' || fits.indexOf(f) >= 0 || (f === 'A1' && c.getAttribute('data-id') === 'a1'));
      });
      document.querySelectorAll('.aisle').forEach(function (a) { a.hidden = !a.querySelector('.card:not([hidden])'); });
    });
  });

  // Links like #item-rc2 (Google Shopping) open that product's details
  function fromHash() {
    var h = decodeURIComponent(location.hash.slice(1)); if (!h) return;
    var hit = null; P.forEach(function (p) { if (p.anchor === h) hit = p; });
    if (!hit) return;
    var el = document.getElementById(h);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' });
    setTimeout(function () { open(hit.id, document.querySelector('.card[data-id="' + hit.id + '"]') || el); }, 250);
  }
  window.addEventListener('hashchange', fromHash);
  if (document.readyState === 'complete') fromHash(); else window.addEventListener('load', fromHash);

  // Order form
  var sel = document.getElementById('f-item'), qty = document.getElementById('f-qty'), tot = document.getElementById('f-total'), hid = document.getElementById('f-total-hidden');
  function total() {
    if (!sel || !tot) return;
    var o = sel.options[sel.selectedIndex], pr = +(o && o.getAttribute('data-price')) || 0, n = +(qty && qty.value) || 1;
    tot.textContent = pr ? money(pr * n) : 'We quote it';
    var fee = document.getElementById('f-fee'), byCard = !!document.querySelector('#shop-form input[name=payment][value^=Credit]:checked');
    if (fee) fee.hidden = !byCard;
    if (hid) hid.value = tot.textContent + (byCard ? ' plus 3% card fee' : '');
  }
  // (was called pick, like the sidebar's own `pick`, which silently replaced it: every Reserve button did nothing. 2026-12-30)
  function fillForm(v) { if (sel) { sel.value = v; total(); sel.closest('form').classList.add('picked'); } }
  if (sel) {
    // WARD's listings join the dropdown; sold-out items can't be picked
    // Any product option not already in the dropdown (WARD's listings, new items) joins a group named for its kind
    var groups = {}, other = sel.querySelector('option[value="other"]');
    P.forEach(function (p) {
      p.opts.forEach(function (o) {
        if (sel.querySelector('option[value="' + o[0] + '"]')) return;
        var home = { 'Controllers': 'Controllers (used)', 'Power & cases': 'Batteries and cases (used)', 'Small parts': 'Small parts (used)' }[p.cat];
        var g = groups[p.cat] || (home && sel.querySelector('optgroup[label="' + home + '"]'));
        if (!g) { g = document.createElement('optgroup'); g.label = p.cat; sel.insertBefore(g, other && other.parentNode === sel ? other : null); }
        groups[p.cat] = g;
        var op = document.createElement('option'); op.value = o[0]; op.setAttribute('data-price', o[2] == null ? '' : o[2]);
        op.textContent = (o[1] && o[1] !== p.name ? p.name + ', ' + o[1] : p.name) + ' · ' + (o[2] == null ? 'price coming soon' : money(o[2]));
        g.appendChild(op);
      });
    });
    Array.prototype.slice.call(sel.options).forEach(function (op) {
      var s = STOCK[op.value] === 'hide' ? 'hide' : optState(op.value);
      if (s === 'hide') { op.remove(); return; }
      if (PRICES[op.value] != null) {
        op.setAttribute('data-price', PRICES[op.value]);
        var np = money(Number(PRICES[op.value]));
        op.textContent = op.textContent.replace(/(\$[\d,]+(\.\d\d)?|price coming soon)\s*$/, function () { return np; });
      }
      if (s === 'out') {   // sold out can't be picked; one on its way can (we tell them when it's ready)
        op.disabled = !P.some(function (p) { return coming(p) && p.opts.some(function (o) { return o[0] === op.value; }); });
        op.textContent += ' · Coming soon';
      }
    });
    Array.prototype.slice.call(sel.querySelectorAll('optgroup')).forEach(function (g) { if (!g.children.length) g.remove(); });
    if (sel.options[sel.selectedIndex] && sel.options[sel.selectedIndex].disabled) {
      var free = Array.prototype.filter.call(sel.options, function (op) { return !op.disabled; })[0];   // not `open`: that's the function that opens a product
      if (free) sel.value = free.value;
    }
    sel.addEventListener('change', total); if (qty) qty.addEventListener('change', total);
    document.querySelectorAll('#shop-form input[name=payment]').forEach(function (b) { b.addEventListener('change', total); }); total();
  }

  // The A1 banner at the top is written in the page, so it follows the stock here
  var feat = document.getElementById('bundle');
  if (feat && !BY.a1 && STOCK.a1 === 'hide') feat.hidden = true;  // WARD removed the A1 from the shop
  if (feat && BY.a1) {
    var a1 = state(BY.a1), tag = feat.querySelector('.card-tag');
    if (a1 === 'out') { feat.classList.add('soon'); if (tag) tag.textContent = 'Coming soon'; }
    var fp = feat.querySelector('.fp');
    if (fp && PRICES.a1 != null && fp.firstChild) {
      var was = fp.querySelector('s');
      fp.firstChild.textContent = money(Number(PRICES.a1)) + ' ';
      if (was && Number(was.textContent.replace(/[^\d.]/g, '')) <= Number(PRICES.a1)) was.remove();
    }
  }

  var form = document.getElementById('shop-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var st = form.querySelector('.form-status'), b = form.querySelector('button[type=submit]');
    b.disabled = true; st.textContent = 'Sending...';
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (j) { st.textContent = j.success ? 'Got it. We will text or email you shortly.' : 'That did not go through. Call (404) 408-9063.'; if (j.success) form.reset(); total(); })
      .catch(function () { st.textContent = 'That did not go through. Call (404) 408-9063.'; })
      .then(function () { b.disabled = false; });
  });
})();
