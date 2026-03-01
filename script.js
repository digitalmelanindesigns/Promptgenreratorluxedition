const $ = (sel) => document.querySelector(sel);

const CUSTOM_LABEL = "Custom (type your own below)";
const state = {};       // id -> string OR Set
const customState = {}; // id -> custom string per section

function single(id, label, options, meta = {}) { return { id, label, type: "single", options, ...meta }; }
function multi(id, label, options, meta = {}) { return { id, label, type: "multi", options, ...meta }; }

const SECTIONS = [
  single("skinTone","Skin Tone",[
    "Deep Ebony (rich deep tone)","Cocoa Satin (deep warm brown)","Mocha Rich (deep mocha)",
    "Caramel Bronze (golden caramel)","Honey Bronze (warm honey)","Chestnut Glow (reddish brown)",
    "Espresso Noir (very deep)","Warm Beige (light warm)","Ivory (light neutral)","Golden Tan (sun-kissed)"
  ],{default:"Caramel Bronze (golden caramel)"}),

  single("renderStyle","Render Style",[
    "Ultra polished 3D CGI doll render","Hyper-real glossy editorial doll render","Bratz-inspired 4K semi-real glam render",
    "Candy-coated plastiglaze render (super reflective)","High-fashion campaign lighting render (billboard polish)",
    "Luxury product-shot render (studio tabletop)","Toy box depth render (dimensional)","Sticker pack clean cutout look (glossy)",
    "Soft glam illustration (high polish)","Kawaii-chibi couture render (gloss + couture fabric detail)"
  ],{default:"Ultra polished 3D CGI doll render"}),

  single("proportions","Body & Proportions",[
    "Oversized 2.5:1 head ratio, tiny waist, thick thighs (signature chibi glam)",
    "Ultra-chibi exaggeration (bigger head, smaller torso, cute hands)",
    "Oversized head ratio, curvy silhouette, soft toy proportions",
    "Slightly taller doll proportions, still chibi glam",
    "Runway doll proportions (longer legs, still glam face)"
  ],{default:"Oversized 2.5:1 head ratio, tiny waist, thick thighs (signature chibi glam)"}),

  single("skinFinish","Skin Finish",[
    "Hyper smooth candy gloss skin, high shine mapping",
    "Glass-skin glow with glossy highlights",
    "Butter-smooth airbrushed skin with wet highlight points",
    "Vinyl toy sheen (plastic luxe glow)",
    "Soft glow with controlled gloss (still shiny)"
  ],{default:"Hyper smooth candy gloss skin, high shine mapping"}),

  single("eyes","Eyes",[
    "Oversized almond sparkle eyes","Big round doll eyes with star highlights","Bambi eyes (big + watery highlights)",
    "Fox-eye glam (lifted outer corner)","Cat-eye gaze (sharp liner look)","Half-lidded glam stare",
    "Side-eye baddie eyes","Wide-eyed surprised look","Glitter iris twinkle (extra sparkle)","Heart highlight pupils (cute viral)"
  ],{default:"Oversized almond sparkle eyes"}),

  multi("lashes","Lashes",[
    "Mega volume lashes","Wispy doll lashes","Bottom lash detail","Fluffy mink lashes","Dramatic outer flare",
    "Extra-long top lashes (photo-ready)","Doll cluster lashes (stacked)","Spiky anime lashes (glam version)","Lower lash emphasis (flutter bottom)"
  ],{default:["Mega volume lashes","Bottom lash detail"]}),

  single("brows","Brows",[
    "Snatched arched brows","Sharp precision brows","Feathered glam brows","Raised brow attitude",
    "Soft straight brows","Ultra-snatched razor brows","Angled boss brows (power look)"
  ],{default:"Snatched arched brows"}),

  single("makeup","Makeup",[
    "Full glam beat, shimmer lids, heavy highlight","Glitter cut-crease + glossy cheeks","Bronzed glam + gold shimmer",
    "Soft pink glam + blush pop","Icy highlight + nude glam","Smoky eye + glossy lip combo",
    "Neon liner accent + clean glam","Chrome shimmer lids (metallic pop)","Peachy soft-glow glam (viral)"
  ],{default:"Full glam beat, shimmer lids, heavy highlight"}),

  single("lips","Lips",[
    "Gloss bomb pout lips","Candy pink gloss lips","Hot pink jelly gloss","Brown liner + caramel gloss",
    "Overlined nude gloss lips","Glass clear gloss lips (wet look)","Cherry red glossy lips","Mocha gloss lips","Soft matte nude + gloss topper"
  ],{default:"Gloss bomb pout lips"}),

  multi("extrasFace","Face Extras",[
    "Freckles","Beauty mark","Glitter tear duct highlight","Tiny rhinestone face gems","Under-eye shimmer",
    "Nose tip highlight sparkle","Glossy cheek highlight stamp","Soft blush nose (cute)","Highlighter stripe on nose bridge","Lip gloss shine streak (extra)"
  ]),

  single("hairStyle","Hair Style",[
    "High snatch ponytail (sleek)","Waist-length bone straight silk press","Platinum blonde long waves under a cap",
    "Messy glam bun with face-framing pieces","Side part body waves (luxury)","Big curly volume hair",
    "Long knotless braids (waist length)","Blunt bob (sleek)","Half up half down (sleek + volume)",
    "Space buns + long pieces","Curly pony puff (defined curls)","90s flip ends (cute throwback)"
  ],{default:"High snatch ponytail (sleek)"}),

  single("hairColor","Hair Color",[
    "Jet black","Chocolate brown","Platinum blonde","Honey blonde","Burgundy wine","Rose pink","Neon pink",
    "Lime green tips","Pink + black split dye","Lime + black split dye"
  ],{default:"Jet black"}),

  single("cap","Hat / Cap",[
    "No hat","Baseball cap (street luxe)","Designer cap (statement)","Trucker hat (baddie)","Bucket hat (fashion)",
    "Beanie (cute street)","Headband (cute glam)","Oversized hoodie up (acts like hat)"
  ],{default:"No hat"}),

  single("edges","Edges / Baby Hairs",[
    "Dramatic swirl edges","Laid sleek edges","Extra swoop edges (double swirl)","Micro baby hairs (fine + neat)",
    "Gelled edges (super glossy)","Soft baby hairs","Sharp razor edges","No edges (clean hairline)"
  ],{default:"Dramatic swirl edges"}),

  single("expression","Expression",[
    "Soft smile","Playful wink","Girl bye side-eye","Eyeroll (viral attitude)","Are you kidding me face",
    "Serious model face","Smirk (confident)","Kissy face","Shocked glam gasp (mouth open)","Laughing smile (joyful)",
    "Pouty lips (baddie)","Duck face (selfie)","Smize (eyes talking)","Sassy raised brow + smirk",
    "Tongue pop (playful)","Unbothered stare (stone face)","Crying-laughing face (viral)","Jaw-drop shocked (extra)"
  ],{default:"Soft smile"}),

  single("pose","Pose",[
    "Hand on hip attitude pose","Selfie pose holding phone","Mirror selfie pose (phone up)","Peace sign pose",
    "Over-the-shoulder glance","Walking with attitude","Hair flip pose","Hands on cheeks shock pose (viral)",
    "Pointing at camera (callout)","Arms crossed (boss energy)","Blowing kiss","Leaning forward (close-up energy)",
    "Sitting on stool (editorial)","One leg popped (street stance)","Holding bag up (show it off)",
    "Hands framing face (cute)","Two-hand hoodie pull (street)","Hand on sunglasses (adjusting)","Phone + purse combo pose"
  ],{default:"Hand on hip attitude pose"}),

  single("outerwear","Outerwear",[
    "None","Faux fur coat (full plush)","Cropped puffer jacket","Glossy jacket (patent shine)","Varsity jacket",
    "Denim jacket (cropped)","Leather moto jacket","Trench coat (luxury)","Cropped blazer (snatched)","Longline blazer (boss)",
    "Bomber jacket (cute)","Oversized cardigan (soft luxe)","Fur-trim hoodie jacket"
  ],{default:"None"}),

  single("top","Top",[
    "Fitted baby tee","Graphic glam tee","Cropped tank top","Tube top (glam)","Halter top (night out)",
    "Bustier top (sparkle)","Corset top (fashion)","Bodysuit (snatched)","Mesh long-sleeve top (layer)",
    "Ribbed knit top (tight)","Turtleneck crop (baddie)","Cropped button-up (preppy)","Sweater crop (soft)",
    "Zip-up cropped jacket (top)","Puffer vest (street)","Off-shoulder top (soft glam)",
    "One-shoulder top (night out)","Hoodie (cropped)","Full hoodie (oversized)","Sports bra top (athleisure)"
  ],{default:"Fitted baby tee"}),

  single("bottom","Bottom",[
    "Ripped jeans","Cargo pants","Leather pants","Wide-leg denim","Straight-leg jeans (clean)","Baggy street jeans (oversized)",
    "Leggings (glossy athleisure)","Biker shorts","High-waist shorts (snatched)","Mini skirt","Pleated mini skirt (preppy)",
    "Tennis skirt (cute)","Skort (sporty)","Micro mini skirt (night out)","Sparkle pants (party)","Flare pants (cute)",
    "Joggers (stacked)","Velour joggers (luxe lounge)","Denim shorts (cutoff)","Leather mini skirt","Cargo mini skirt"
  ],{default:"Ripped jeans"}),

  single("styleVibe","Style Vibe",[
    "Hot pink + lime pop (neon)","Street luxe","Soft bougie lounge","Black + neon baddie","Luxury neutral","Pink sparkle glam","Neon pop street glam"
  ],{default:"Hot pink + lime pop (neon)"}),

  single("shoes","Shoes",[
    "Nike Air Max 90","Nike Air Max 95","Nike Air Max 97","Nike Air Force 1","Nike Dunk Low",
    "Jordan 1 High","Jordan 1 Low","Jordan 4","Jordan 11",
    "Platform slide sandals (puffy)","Platform thong sandals (cute)","Platform strappy sandals (night out)",
    "Platform block-heel sandals","Platform mule heels (glam)","Chunky platform sandals (fashion)",
    "Clear platform heels (viral)","Clear strap heels (cute)","Chunky heel sandals (street glam)",
    "Kitten heel sandals (soft glam)","Pointed toe pumps (boss)","Wedge sandals (summer glam)",
    "Platform sneakers (extra height)","Platform combat boots (edgy)"
  ],{default:"Clear platform heels (viral)"}),

  single("shoeColorway","Shoe Colorway",[
    "Hot Pink/Lime","White/Hot Pink","White/Lime","Black/Lime","Black/Hot Pink","Neon pop (bright accents)","All white (clean)","All black (stealth)"
  ],{default:"Hot Pink/Lime"}),

  single("bag","Pocketbook / Bag",[
    "None",
    "Louis Vuitton Neverfull","Louis Vuitton Speedy","Louis Vuitton Pochette","Louis Vuitton Alma","Louis Vuitton OnTheGo",
    "Chanel Classic Flap","Chanel Boy Bag","Chanel 22",
    "Gucci Marmont","Gucci Dionysus","Gucci Jackie 1961",
    "Dior Saddle Bag","Dior Book Tote","Dior Lady Dior",
    "Prada Nylon Bag","Prada Galleria","Prada Cleo",
    "Fendi Baguette","Fendi Peekaboo",
    "Balenciaga City Bag","Balenciaga Hourglass",
    "Saint Laurent Lou Camera Bag","Saint Laurent Kate Chain Bag","Saint Laurent Le 5 a 7",
    "Hermes Birkin","Hermes Kelly",
    "Loewe Puzzle Bag","Bottega Veneta Jodie","Celine Triomphe","Givenchy Antigona",
    "Miu Miu Arcadie","Jacquemus Le Chiquito","Coach Tabby","Telfar Shopping Bag"
  ],{default:"Chanel Classic Flap"}),

  single("bagCarry","Bag Carry Style",[
    "Handheld","On shoulder","Crossbody","Arm crook carry","Hanging off wrist","Two-hand clutch hold",
    "Bag on forearm + phone in other hand","Underarm tuck (cool girl)","Handle grab (editorial)"
  ],{default:"On shoulder"}),

  multi("jewelry","Jewelry Stack",[
    "Oversized gold hoops","Diamond studs","Stacked rings","Bangle stack","Layered chains","Watch","Ear cuffs","Anklet chain","Charm bracelet",
    "Big statement pendant","Pearl + gold mix (luxury)","Diamond tennis necklace","Diamond tennis bracelet","Iced Cuban link chain",
    "Iced choker","Nameplate necklace (use Nameplate input)","Body chain (bling)","Waist chain","Multiple ear piercings stack",
    "Diamond grillz (subtle sparkle)","Nose stud","Nose ring","Statement cocktail ring","Butterfly charm chain","Heart pendant chain"
  ],{default:["Oversized gold hoops","Stacked rings","Layered chains"]}),

  single("prop","Prop",[
    "None","Phone in hand","Glitter phone case","Sunglasses","Coffee cup","Car keys (luxury key fob)","Shopping bags (designer haul)",
    "Lip gloss in hand","Mirror compact","Mini perfume bottle","Makeup bag (designer pouch)","Passport + boarding pass (travel baddie)",
    "Carry-on suitcase","Selfie mirror (full mirror pose)","Cash stack (money vibe)","Pink drink cup","Mini camera (vlog vibe)"
  ],{default:"Phone in hand"}),

  single("textSticker","Text Sticker Template",[
    "None (no sticker text)","Bubble sticker letters with white cutline","Puffy vinyl letters with shadow depth",
    "Glitter outline text sticker (sparkle edge)","Chrome text sticker (mirror shine)","Neon glow text sticker (pink/lime)","Bold meme caption sticker (viral block text)"
  ],{default:"None (no sticker text)"}),

  single("textPlacement","Text Placement",[
    "No text placement","Top-left corner","Top-right corner","Bottom-left corner","Bottom-right corner","Centered above head","Across the bottom banner","Floating beside character"
  ],{default:"No text placement"}),

  single("background","Background",[
    "Pink + lime duotone gradient","Hot pink gradient background","Lime gradient background",
    "Neon glow background (pink/lime)","Black glossy studio background (luxury)","Clean studio gradient backdrop","Glitter sparkle background (pink)"
  ],{default:"Pink + lime duotone gradient"}),

  single("lighting","Lighting",[
    "Neon rim light + glossy highlights (pink/lime)","Studio glam lighting with sparkle bokeh","Soft beauty ringlight glow",
    "High-contrast fashion lighting","Product-shot lighting (high specular)"
  ],{default:"Neon rim light + glossy highlights (pink/lime)"}),
];

// Add Custom option to EVERY section
for (const s of SECTIONS) {
  if (!s.options.includes(CUSTOM_LABEL)) s.options.push(CUSTOM_LABEL);
}

const PRESETS = {
  A: { badge:"Soft Bougie", picks:{ styleVibe:"Soft bougie lounge", background:"Clean studio gradient backdrop", lighting:"Soft beauty ringlight glow" } },
  B: { badge:"Pink + Lime Viral", picks:{ styleVibe:"Hot pink + lime pop (neon)", background:"Neon glow background (pink/lime)", lighting:"Neon rim light + glossy highlights (pink/lime)", textSticker:"Bubble sticker letters with white cutline", textPlacement:"Bottom-right corner" } },
  C: { badge:"Street Platforms", picks:{ styleVibe:"Neon pop street glam", shoes:"Platform slide sandals (puffy)", shoeColorway:"Black/Lime", prop:"Shopping bags (designer haul)", bag:"Louis Vuitton Neverfull" } }
};

function toast(msg){
  const t=$("#toast");
  if(!t) return;
  t.textContent=msg;
  t.classList.add("show");
  clearTimeout(window.__tt);
  window.__tt=setTimeout(()=>t.classList.remove("show"),1200);
}

function initDefaults(){
  for(const s of SECTIONS){
    if(s.type==="single") state[s.id]=s.default ?? "";
    else state[s.id]=new Set(s.default ?? []);
    customState[s.id] = "";
  }
}

function isCustomSelected(section, srcState = state){
  const v = srcState[section.id];
  if(section.type==="single") return v === CUSTOM_LABEL;
  return (v instanceof Set) ? v.has(CUSTOM_LABEL) : false;
}

function getValueForPrompt(section, srcState = state, srcCustom = customState){
  const v = srcState[section.id];

  if(section.type==="single"){
    if(v === CUSTOM_LABEL){
      const c = (srcCustom[section.id]||"").trim();
      return c ? `Custom: ${c}` : "Custom: (not filled)";
    }
    return v || "";
  }

  const set = v instanceof Set ? v : new Set();
  const arr = [...set].filter(x => x !== CUSTOM_LABEL);
  if(set.has(CUSTOM_LABEL)){
    const c = (srcCustom[section.id]||"").trim();
    arr.push(c ? `Custom: ${c}` : "Custom: (not filled)");
  }
  return arr.length ? arr.join(", ") : "";
}

function render(){
  const host=$("#sections");
  host.innerHTML="";

  const q = ($("#search").value||"").trim().toLowerCase();
  const filtered = !q ? SECTIONS : SECTIONS.filter(s=>{
    const hay=(s.label+" "+s.id+" "+s.options.join(" ")).toLowerCase();
    return hay.includes(q);
  });

  $("#sectionCount").textContent = `${filtered.length} sections`;

  for(const s of filtered){
    const wrap=document.createElement("div");
    wrap.className="section";

    const hd=document.createElement("div");
    hd.className="hd";

    const left=document.createElement("div");
    left.className="left";

    const lbl=document.createElement("div");
    lbl.className="lbl";
    lbl.textContent=s.label;

    const sub=document.createElement("div");
    sub.className="sub";
    sub.textContent = (s.type==="single" ? "Single select" : "Multi select");

    left.appendChild(lbl);
    left.appendChild(sub);

    const badge=document.createElement("div");
    badge.className="pill";
    badge.textContent = (s.type==="single")
      ? (state[s.id] ? "1 selected" : "0 selected")
      : `${state[s.id]?.size||0} selected`;

    hd.appendChild(left);
    hd.appendChild(badge);

    const bd=document.createElement("div");
    bd.className="bd";

    const chips=document.createElement("div");
    chips.className="chips";

    for(const opt of s.options){
      const chip=document.createElement("div");
      chip.className="chip";
      chip.textContent=opt;

      const on = (s.type==="single")
        ? state[s.id]===opt
        : state[s.id]?.has(opt);

      if(on) chip.classList.add("on");

      chip.addEventListener("click",()=>{
        if(s.type==="single"){
          state[s.id] = (state[s.id]===opt) ? "" : opt;
        }else{
          if(!state[s.id]) state[s.id]=new Set();
          if(state[s.id].has(opt)) state[s.id].delete(opt);
          else state[s.id].add(opt);
        }
        render();
        buildCurrent();
      });

      chips.appendChild(chip);
    }

    bd.appendChild(chips);

    // ✅ ALWAYS show custom box (disabled unless Custom selected)
    const active = isCustomSelected(s, state);

    const box=document.createElement("div");
    box.className = "customBox" + (active ? "" : " disabled");

    const lab=document.createElement("label");
    lab.textContent = active
      ? `Custom ${s.label} (USED in prompt)`
      : `Custom ${s.label} (only used if you select Custom)`;

    const inp=document.createElement("input");
    inp.type="text";
    inp.value = customState[s.id] || "";
    inp.placeholder = `Type a custom ${s.label} here...`;
    inp.disabled = !active;

    inp.addEventListener("input", ()=>{
      customState[s.id] = inp.value;
      buildCurrent();
    });

    box.appendChild(lab);
    box.appendChild(inp);
    bd.appendChild(box);

    wrap.appendChild(hd);
    wrap.appendChild(bd);
    host.appendChild(wrap);
  }
}

function setPreset(key){
  const p=PRESETS[key];
  if(!p) return;

  for(const s of SECTIONS){
    const v=p.picks[s.id];
    if(v===undefined) continue;

    if(s.type==="single") state[s.id]=v;
    else state[s.id]=new Set(Array.isArray(v)?v:[v]);
  }
  render();
  buildCurrent();
  toast(`Loaded ${p.badge}`);
}

function copyFrom(id){
  const el = $("#"+id);
  const txt = el ? el.value : "";
  navigator.clipboard.writeText(txt).then(()=>toast(`Copied ${id.replace("output","")} ✅`)).catch(()=>{
    if(el) el.select();
    document.execCommand("copy");
    toast(`Copied ${id.replace("output","")} ✅`);
  });
}

function buildPromptFrom(srcState, srcCustom){
  const charName=$("#charName").value.trim();
  const nameplate=$("#nameplate").value.trim();
  const quoteText=$("#quoteText").value.trim();
  const quoteStyle=$("#quoteStyle").value.trim();
  const customColors=$("#customColors").value.trim();
  const extraNotes=$("#extraNotes").value.trim();

  const lines=[];
  if(charName) lines.push(`Character name: ${charName}.`);

  const skinTone = getValueForPrompt(SECTIONS.find(s=>s.id==="skinTone"), srcState, srcCustom);
  const proportions = getValueForPrompt(SECTIONS.find(s=>s.id==="proportions"), srcState, srcCustom);
  const skinFinish = getValueForPrompt(SECTIONS.find(s=>s.id==="skinFinish"), srcState, srcCustom);

  lines.push(
    `Ultra glossy glam doll character with ${skinTone || "a rich skin tone"}, `+
    `${proportions || "oversized chibi glam proportions"}, `+
    `${skinFinish || "hyper smooth glossy skin"}, dimensional depth, candy gloss finish.`
  );

  const renderStyle = getValueForPrompt(SECTIONS.find(s=>s.id==="renderStyle"), srcState, srcCustom);
  if(renderStyle) lines.push(`Render style: ${renderStyle}.`);

  const hairBits = ["hairStyle","hairColor","cap","edges"].map(id=>{
    return getValueForPrompt(SECTIONS.find(s=>s.id===id), srcState, srcCustom);
  }).filter(Boolean);
  if(hairBits.length) lines.push(`Hair: ${hairBits.join(" | ")}.`);

  const faceBits = ["eyes","lashes","brows","makeup","lips","extrasFace"].map(id=>{
    return getValueForPrompt(SECTIONS.find(s=>s.id===id), srcState, srcCustom);
  }).filter(Boolean);
  if(faceBits.length) lines.push(`Face glam: ${faceBits.join(" | ")}.`);

  const expression = getValueForPrompt(SECTIONS.find(s=>s.id==="expression"), srcState, srcCustom);
  const pose = getValueForPrompt(SECTIONS.find(s=>s.id==="pose"), srcState, srcCustom);
  if(expression) lines.push(`Expression: ${expression}.`);
  if(pose) lines.push(`Pose/action: ${pose}.`);

  const outfitBits = [];
  const vibe = getValueForPrompt(SECTIONS.find(s=>s.id==="styleVibe"), srcState, srcCustom);
  const top = getValueForPrompt(SECTIONS.find(s=>s.id==="top"), srcState, srcCustom);
  const bottom = getValueForPrompt(SECTIONS.find(s=>s.id==="bottom"), srcState, srcCustom);
  const outer = getValueForPrompt(SECTIONS.find(s=>s.id==="outerwear"), srcState, srcCustom);

  if(vibe) outfitBits.push(`Vibe: ${vibe}`);
  if(top) outfitBits.push(`Top: ${top}`);
  if(bottom) outfitBits.push(`Bottom: ${bottom}`);
  if(outer && !String(outer).startsWith("None")) outfitBits.push(`Outerwear: ${outer}`);
  if(outfitBits.length) lines.push(`Outfit: ${outfitBits.join(" | ")}.`);

  const shoes = getValueForPrompt(SECTIONS.find(s=>s.id==="shoes"), srcState, srcCustom);
  const shoeColorway = getValueForPrompt(SECTIONS.find(s=>s.id==="shoeColorway"), srcState, srcCustom);
  if(shoes) lines.push(`Shoes: ${shoes}${shoeColorway ? ` | colorway: ${shoeColorway}` : ""}.`);

  const acc = [];
  const jew = getValueForPrompt(SECTIONS.find(s=>s.id==="jewelry"), srcState, srcCustom);
  if(jew) acc.push(`Jewelry: ${jew}`);
  if(nameplate) acc.push(`Nameplate necklace text: "${nameplate}"`);

  const bag = getValueForPrompt(SECTIONS.find(s=>s.id==="bag"), srcState, srcCustom);
  const carry = getValueForPrompt(SECTIONS.find(s=>s.id==="bagCarry"), srcState, srcCustom);
  if(bag && !String(bag).startsWith("None")) acc.push(`Pocketbook: ${bag}${carry ? ` | carry: ${carry}` : ""}`);

  const prop = getValueForPrompt(SECTIONS.find(s=>s.id==="prop"), srcState, srcCustom);
  if(prop && !String(prop).startsWith("None")) acc.push(`Prop: ${prop}`);

  const textSticker = getValueForPrompt(SECTIONS.find(s=>s.id==="textSticker"), srcState, srcCustom);
  const textPlacement = getValueForPrompt(SECTIONS.find(s=>s.id==="textPlacement"), srcState, srcCustom);
  if(textSticker && !String(textSticker).startsWith("None")){
    const txt = quoteText ? `"${quoteText}"` : "(use quote text input)";
    const sty = quoteStyle ? quoteStyle : "sticker typography";
    acc.push(`Text sticker: ${textSticker} | placement: ${textPlacement} | text: ${txt} | style: ${sty}`);
  }

  if(acc.length) lines.push(`Accessories: ${acc.join(" | ")}.`);

  const bg = getValueForPrompt(SECTIONS.find(s=>s.id==="background"), srcState, srcCustom);
  const lighting = getValueForPrompt(SECTIONS.find(s=>s.id==="lighting"), srcState, srcCustom);
  if(bg) lines.push(`Background: ${bg}.`);
  if(lighting) lines.push(`Lighting: ${lighting}, sparkle bokeh accents, high resolution 4K.`);

  if(customColors) lines.push(`Color notes: ${customColors}.`);
  if(extraNotes) lines.push(`Extra notes: ${extraNotes}.`);

  lines.push("Clean subject edges, crisp details, premium polish.");
  return lines.join("\n\n");
}

function buildCurrent(){
  $("#outputA").value = buildPromptFrom(state, customState);
}

function pickRandom(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

function randomizeOne(){
  const sState = {};
  const sCustom = {};
  for(const sec of SECTIONS){
    sCustom[sec.id] = "";
    if(sec.type==="single"){
      const pool = sec.options.filter(o => o !== CUSTOM_LABEL);
      sState[sec.id] = pickRandom(pool);
    }else{
      const pool = sec.options.filter(o => o !== CUSTOM_LABEL);
      const set = new Set();
      const n = Math.min(2, pool.length);
      while(set.size<n) set.add(pickRandom(pool));
      sState[sec.id] = set;
    }
  }
  return { sState, sCustom };
}

function randomizeThree(){
  const a = randomizeOne();
  const b = randomizeOne();
  const c = randomizeOne();

  $("#outputA").value = buildPromptFrom(a.sState, a.sCustom);
  $("#outputB").value = buildPromptFrom(b.sState, b.sCustom);
  $("#outputC").value = buildPromptFrom(c.sState, c.sCustom);

  // match UI to A so you can tweak after
  for(const sec of SECTIONS){
    state[sec.id] = a.sState[sec.id] instanceof Set ? new Set([...a.sState[sec.id]]) : a.sState[sec.id];
    customState[sec.id] = a.sCustom[sec.id] || "";
  }

  render();
  toast("Randomized 3 prompts ✅");
}

function clearAll(){
  for(const sec of SECTIONS){
    if(sec.type==="single") state[sec.id] = "";
    else state[sec.id] = new Set();
    customState[sec.id] = "";
  }

  ["charName","nameplate","quoteText","quoteStyle","customColors","extraNotes"].forEach(id=>{
    const el = $("#"+id);
    if(el) el.value = "";
  });

  $("#outputA").value = "";
  $("#outputB").value = "";
  $("#outputC").value = "";

  render();
  toast("Cleared all");
}

function resetDefaults(){
  initDefaults();
  ["charName","nameplate","quoteText","quoteStyle","customColors","extraNotes"].forEach(id=>{
    const el = $("#"+id);
    if(el) el.value = "";
  });

  $("#outputB").value = "";
  $("#outputC").value = "";

  render();
  buildCurrent();
  toast("Defaults restored");
}

function setupSearch(){
  $("#search").addEventListener("input", ()=>render());
}

function wire(){
  $("#btnBuild").addEventListener("click", buildCurrent);
  $("#btnRandom3").addEventListener("click", randomizeThree);

  $("#btnCopyA").addEventListener("click", ()=>copyFrom("outputA"));
  $("#btnCopyB").addEventListener("click", ()=>copyFrom("outputB"));
  $("#btnCopyC").addEventListener("click", ()=>copyFrom("outputC"));

  $("#btnClear").addEventListener("click", clearAll);
  $("#btnReset").addEventListener("click", resetDefaults);

  $("#presetA").addEventListener("click", ()=>setPreset("A"));
  $("#presetB").addEventListener("click", ()=>setPreset("B"));
  $("#presetC").addEventListener("click", ()=>setPreset("C"));

  ["charName","nameplate","quoteText","quoteStyle","customColors","extraNotes"].forEach(id=>{
    $("#"+id).addEventListener("input", buildCurrent);
  });
}

initDefaults();
setupSearch();
wire();
render();
buildCurrent();