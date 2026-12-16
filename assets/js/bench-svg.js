/* Front view of the bench as SVG: night look or blueprint look, built up in 4 stages */
window.benchSVG = function (o) {
  o = Object.assign({ stage: 4, glow: true, plan: false, crop: false, hl: false, trim: false, uid: 'b' }, o);
  const plan = o.plan, glow = o.glow && !plan && o.stage >= 4;
  const c = plan
    ? { wall: '#174A85', wallLine: '#2A5E99', floor: '#174A85', stroke: '#EAF2FF', plinth: '#174A85', box: '#1D5596', inside: '#174A85', door: '#1D5596', handle: '#EAF2FF', cushion: '#4F6F97', table: '#3F6C9C' }
    : { wall: '#1A1F24', wallLine: '#262D34', floor: '#2A2520', stroke: '#0A0C0E', plinth: '#3A3F45', box: '#2B3035', inside: '#3A3127', door: '#33383E', handle: '#0A0A0A', cushion: '#6B7079', table: '#C8955A' };
  const st = (n) => (o.hl && o.stage === n ? 'stroke="#FFB45C" stroke-width="4"' : `stroke="${c.stroke}" stroke-width="1.5"`);
  const vb = o.crop ? '40 180 1120 215' : o.trim ? '0 30 1200 390' : '0 0 1200 420';
  const show = (n) => (o.stage >= n ? '' : ' style="display:none"');
  let wl = ''; for (let y = 56; y < 380; y += 26) wl += `M0 ${y}H1200`;
  return `<svg viewBox="${vb}" role="img" aria-label="Front view of the bench${plan ? ', as a drawing' : ''}" style="width:100%;height:auto;display:block">
<defs><radialGradient id="g${o.uid}" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#FFB45C" stop-opacity=".85"/><stop offset=".45" stop-color="#FF9A3C" stop-opacity=".28"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="1200" height="420" fill="${plan ? '#174A85' : '#0E1114'}"/>
<rect x="0" y="30" width="1200" height="350" fill="${c.wall}"/><path d="${wl}" stroke="${c.wallLine}" stroke-width="1.5" fill="none"/>
<rect x="0" y="380" width="1200" height="40" fill="${c.floor}"/><line x1="0" y1="380" x2="1200" y2="380" stroke="${c.stroke}" stroke-width="1.5"/>
${glow ? `<rect x="0" y="380" width="1200" height="40" fill="url(#g${o.uid})"/>` : ''}
<g fill="${c.plinth}" ${st(1)}><rect x="78" y="364" width="504" height="16"/><rect x="618" y="364" width="504" height="16"/></g>
${glow ? '<line x1="80" y1="365" x2="1120" y2="365" stroke="#FFC77A" stroke-width="3"/>' : ''}
<g${show(2)} ${st(2)}><rect x="60" y="229" width="540" height="135" fill="${c.box}"/><rect x="600" y="229" width="540" height="135" fill="${c.box}"/>
<rect x="66" y="235" width="528" height="122" fill="${c.inside}"/><rect x="606" y="235" width="528" height="122" fill="${c.inside}"/>
<path d="M330 235V357M870 235V357M66 293H594M60 235H1140" fill="none"/></g>
<g${show(3)} ${st(3)}><rect x="61" y="236" width="268" height="127" fill="${c.door}"/><rect x="331" y="236" width="268" height="127" fill="${c.door}"/><rect x="601" y="236" width="268" height="127" fill="${c.door}"/><rect x="871" y="236" width="268" height="127" fill="${c.door}"/>
<path d="M318 272V330M342 272V330M858 272V330M882 272V330" stroke="${c.handle}" stroke-width="4" stroke-linecap="round"/></g>
<g${show(4)} ${st(4)}><rect x="61" y="200" width="230" height="29" rx="11" fill="${c.cushion}"/><rect x="344" y="200" width="230" height="29" rx="11" fill="${c.cushion}"/><rect x="626" y="200" width="230" height="29" rx="11" fill="${c.cushion}"/><rect x="909" y="200" width="230" height="29" rx="11" fill="${c.cushion}"/>
<rect x="292" y="200" width="51" height="29" fill="${c.table}"/><rect x="575" y="200" width="50" height="29" fill="${c.table}"/><rect x="857" y="200" width="51" height="29" fill="${c.table}"/></g>
</svg>`;
};
