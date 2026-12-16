/* Deck storage bench: every number the pages share */
window.BENCH = {
  id: 'bench',
  title: 'Deck storage bench',
  planningDone: 2, // design agreed, car-cut plans drawn

  shop: [
    { id: 'ply', shop: 'Bunnings', name: '18 mm H3.2 non-structural plywood, 2400 × 1200', note: 'Cut to the plans', qty: '3 × $104.00', price: 312.00, url: 'https://www.bunnings.co.nz/2400-x-1200-x-18mm-h3-2-non-structural-plywood_p0170558' },
    { id: 'pine', shop: 'Bunnings', name: '140×19 H3.2 merch pine', note: 'Side tables, cut into 3 to fit the car', qty: '5 m × $4.06', price: 20.30, url: 'https://www.bunnings.co.nz/140-x-19mm-radiata-merch-pine-h3-2_p0276480' },
    { id: 'glue', shop: 'Bunnings', name: 'Selleys Aquadhere Exterior PVA, 250 ml', note: '', qty: '1', price: 17.00, url: 'https://www.bunnings.co.nz/_p0277319' },
    { id: 'brads', shop: 'Bunnings', name: 'Building King 16g × 45 mm galvanised straight brads, 2000', note: 'For the Ryobi 16ga', qty: '1', price: 27.85, url: 'https://www.bunnings.co.nz/building-king-16g-x-45mm-galvanised-straight-brad-nail-2000-pack_p0379653' },
    { id: 'hinge', shop: 'Trade Depot', name: 'Fixworx concealed hinge, 110° full overlay, 2-pack', note: '', qty: '4 × $4.00', price: 16.00, url: 'https://tradedepot.co.nz/fixworx-cabinet-hinge-concealed-s-s-np-110-full-overlay-pack-of-2/' },
    { id: 'handle', shop: 'Trade Depot', name: 'Fixworx cabinet handle, 160 mm, black', note: '', qty: '4 × $5.99', price: 23.96, url: 'https://tradedepot.co.nz/kitchen-cabinet-handle-160mm-black/' },
    { id: 'screw', shop: 'Trade Depot', name: 'TDX stainless wood screw, 50 mm, 10-pack', note: 'Gauge not listed, so pilot every hole', qty: '9 × $1.97', price: 17.73, url: 'https://tradedepot.co.nz/tdx-stainless-steel-wood-screw-50mm/' },
    { id: 'catch', shop: 'Trade Depot', name: 'Fixworx magnetic catch with strike, 40 mm, 2-pack', note: '', qty: '2 × $2.00', price: 4.00, url: 'https://tradedepot.co.nz/fixworx-magnetic-latch-catch-with-strike-white-40mm-pack-of-2/' }
  ],

  // stage: which part of the drawing to highlight (1 plinth, 2 boxes, 3 doors, 4 top)
  steps: [
    { t: 'Get the plywood cut', time: 'About 1 hour', stage: 1, tools: ['Cut plans', 'Marker', 'Tape measure'],
      d: 'Take the three marked sheets to Bunnings for the car cuts. Cut the 45 mm plinth strips and cleats at home if they won\u2019t. Label every piece in pencil.' },
    { t: 'Seal before you assemble', time: 'Half a day, plus drying', stage: 1, tools: ['Paint', 'Brush', 'Masking tape'],
      d: 'Give every piece a first coat of paint thinned about 10%, but keep about 20 mm bare along each glue line, because glue doesn\u2019t hold on paint. Give cut edges a second coat now.' },
    { t: 'Build the two plinths', time: 'About 1 hour', stage: 1, tools: ['16ga nailer', 'PVA', 'Square'],
      d: 'Glue and 16ga-nail the cross pieces between the front and back strips, with the front strip set back 50 mm. Check each plinth is square: both diagonals should measure the same.' },
    { t: 'Build each box', time: 'About 2 hours', stage: 2, tools: ['16ga nailer', 'PVA', 'Clamps'],
      d: 'Glue and nail the ends to the edges of the bottom, then the back between the ends behind the bottom. Nail about 15 mm in from the face so the nails stay inside the board.' },
    { t: 'Fit the divider', time: 'About 30 min', stage: 2, tools: ['16ga nailer', 'PVA', 'Square'],
      d: 'Glue it in the middle, then nail up through the bottom and in through the back. Check the box is square before the glue sets.' },
    { t: 'Fit the shoe shelf', time: 'About 45 min', stage: 2, tools: ['18ga nailer', 'PVA', 'Spirit level'],
      d: 'Module A only: glue and 18ga-nail the cleats to both ends and both sides of the divider, tops 160 mm above the bottom. Drill a few 20 mm air holes in each shelf, then drop the shelves in.' },
    { t: 'Drill drainage holes', time: '15 min', stage: 2, tools: ['Drill', '20 mm spade bit'],
      d: 'Five or six holes at 20 mm in each bay of both bottoms.' },
    { t: 'Fix the top', time: 'About 45 min', stage: 2, tools: ['Drill', 'Stainless screws', 'PVA'],
      d: 'Glue and screw it down into the ends, back and divider, about 150 mm apart. Drill a pilot hole for every screw so the plywood edges don\u2019t split.' },
    { t: 'Fix each box to its plinth', time: '30 min', stage: 2, tools: ['Drill', 'Stainless screws', 'PVA'],
      d: 'Glue, then screw down through the bottom into the plinth strips.' },
    { t: 'Paint', time: '1 to 2 days', stage: 2, tools: ['Paint', 'Roller', 'Brush'],
      d: 'Two coats on the outside faces and one inside.' },
    { t: 'Hang the doors', time: 'About 2 hours', stage: 3, tools: ['35 mm bit', 'Hinges', 'Handles', 'Catches'],
      d: 'Drill the 35 mm hinge cups in each door, mount the hinge plates inside the ends, then adjust for a 3 mm gap. Fit the handles near the middle and the catches on each side of the divider.' },
    { t: 'Set the modules in place', time: '30 min', stage: 3, tools: ['Drill', 'Packers'],
      d: 'Stand them 20 mm off the wall and screw them together through the two ends that meet in the middle. Pack any low spots with composite packers.' },
    { t: 'Side tables and cushions', time: 'Half a day', stage: 4, tools: ['18ga nailer', 'Pine', 'PVA'],
      d: 'Build and finish the three pine side tables, set them between the cushions, and you\u2019re done.' }
  ],

  // Car-cut sheet layouts, in mm from the top-left corner
  sheets: [
    { t: 'Sheet 1', X: 1640, Xz: [1605, 1675], Y: 600, Yz: [505, 695],
      pieces: '1640 × 600 (top), 1640 × 600 (top), 760 × 1200 (4 ends)',
      p: [['Top', 0, 0, 1500, 500], ['Top', 0, 700, 1500, 500], ['End', 1683, 0, 357, 482], ['End', 2043, 0, 357, 482], ['End', 1683, 485, 357, 482], ['End', 2043, 485, 357, 482]], l: [] },
    { t: 'Sheet 2', X: 1625, Xz: [1605, 1645], Y: 696, Yz: [660, 730],
      pieces: '1625 × 696 (bottom and plinth strips), 1625 × 504 (bottom), 772 × 1200 (2 doors, cleats and cross pieces)',
      p: [['Bottom', 0, 0, 1464, 464], ['', 0, 467, 1500, 45], ['', 0, 515, 1500, 45], ['', 0, 563, 1500, 45], ['', 0, 611, 1500, 45], ['Bottom', 0, 736, 1464, 464], ['Door', 1654, 0, 746, 354], ['Door', 1654, 357, 746, 354]]
        .concat([0, 1, 2, 3].map((i) => ['', 1654 + i * 48, 714, 45, 440]), [4, 5, 6, 7, 8, 9].map((i) => ['', 1654 + i * 48, 714, 45, 396])),
      ly: 820, l: [['4 plinth strips 1500 × 45', 750, 556, 44], ['4 cleats', 1750, 1190, 40], ['6 cross pieces', 2030, 1190, 40]] },
    { t: 'Sheet 3', X: 1625, Xz: [1605, 1645], Y: 738, Yz: [720, 755],
      pieces: '1625 × 738 (2 backs), 1625 × 462 (2 shelves), 772 × 1200 (2 doors and 2 dividers)',
      p: [['Back', 0, 0, 1464, 357], ['Back', 0, 360, 1464, 357], ['Shelf', 0, 760, 721, 440], ['Shelf', 724, 760, 721, 440], ['Door', 1654, 0, 746, 354], ['Door', 1654, 357, 746, 354], ['Divider', 1654, 714, 339, 464], ['Divider', 1996, 714, 339, 464]], l: [] }
  ]
};

BENCH.total = BENCH.shop.reduce((s, i) => s + i.price, 0);

// Progress, saved in this browser: steps done and items bought
BENCH.progress = function () {
  const done = Reno.store.get('bench:steps', []);
  const got = Reno.store.get('bench:shop', []);
  const n = BENCH.steps.filter((s, i) => done[i]).length;
  const spent = BENCH.shop.reduce((s, it) => s + (got.includes(it.id) ? it.price : 0), 0);
  const all = BENCH.steps.length + BENCH.planningDone;
  const next = BENCH.steps.find((s, i) => !done[i]);
  return {
    stepsDone: n, steps: BENCH.steps.length,
    frac: (n + BENCH.planningDone) / all, doneOfAll: n + BENCH.planningDone, all,
    spent, left: BENCH.total - spent,
    next: got.length < BENCH.shop.length && n === 0 ? 'Buy the materials' : next ? next.t : 'Finished',
    status: n === BENCH.steps.length ? 'Done' : n > 0 ? 'Building' : got.length ? 'Buying' : 'Planning done'
  };
};
