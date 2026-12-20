//import { level_ } from "./level_.js";
const mcanvas = document.getElementById("maps");
const mctx = mcanvas.getContext("2d");
const scanvas = document.getElementById("set");
const sctx = scanvas.getContext("2d");
const sets = document.getElementById("sets");
const input = document.getElementById("file-upload");
const pre = document.getElementById("fileContent");
const ce = document.getElementById("ce"); //button create entity
const addE = document.getElementById("addE"); //button add
const addI = document.getElementById("addI"); //button add
const clearE = document.getElementById("clearE"); //button clear
const clearI = document.getElementById("clearI"); //button clear
const el = document.getElementById("el"); //equip list
const il = document.getElementById("il"); //inv list
const equipment = document.getElementById("equips"); //equip droplist
const inventory = document.getElementById("inventory"); //inv droplist
const genMap = document.getElementById("gen"); //gen blank filled map
const spawnSet = document.getElementById('spawnSet'); //set spawn button
const spawnPos = document.getElementById("spawnpos"); //spawn position label
const playerPos = document.getElementById("playerpos"); //player position label
const equipBuff = new Set();
const invBuff = new Set();
const svn = new Array();
const sv = new Array();
var setSelect = new Set();
var charSelect = new String();
var sx = 160
var sy = 100

// World size and rooms
var textFromFile = new String();
const TILE_W = 11;
const TILE_H = 11;
const WORLD_W = 320;
const WORLD_H = 200;
const LEVEL_S = 256; //level size
const LEVEL_A = 100; //level amount
// Viewport (camera) in world-space tiles
const map = Array.from({ length: WORLD_H }, () =>
  Array.from({ length: WORLD_W }, () => " ")
);

const viewport = {
  x: 0,
  y: 0,
  w: Math.floor(mcanvas.width / TILE_W),
  h: Math.floor(mcanvas.height / TILE_H)
};
//////////////////Font configuration////////
const fontM = "18px Monospace";
mctx.textBaseline = "middle";
mctx.textAlign = "center";

//////////////////Materials////////////////
const termi = "#00cc00";
const statsi = "#cccccc";
const invi = "#bbbbbb";
const carbon = "#0f0f0f";
const stone = "#2f333f";
const floor = "#1f222f";
const fog = "#bbbbff";
const wood_dark = "#332211";
const wood_light = "#dd6f1f";
const flesh = "#ff8899";
const blood = "#cc2211";
const steel = "#5f535f";
const iron = "#3f235f";
const bronze = "#998844";
const brass = "#aa9955";
const silver = "#aaaaaa";
const water = "#6699ff";

const Structural = {
  chest: "☎",
  coffin: "⚰",
  door: "▮",
  doorway: "▯",
  fountain: "⛲︎",
  space: " ",
  stairs: "↯",
  vault: "۩",
  wall: "▦"
};
const Tool = {
  alembic: "⚗",
  bellows: "ܔ",
  candle: "🕯︎",
  compass: "⦡",
  crucible: "🝦",
  guitar: "𓄤",
  harp: "𓏢",
  lyre: "𔖉",
  pen: "✒",
  pickaxe: "⛏",
  pick: "𐕠",
  retort: "🝭",
  scale: "⚖",
  still: "🝠",
  tong: "𔗃"
};
const Weapon = {
  spear: "𓄢",
  dart: "𐃇",
  dirk: "⸸",
  dagger: "🗡",
  hammer: "𐀣",
  mace: "ᛳ",
  sicle: "𐠡",
  staff: "𓊑",
  axe: "𓌏",
  scimitar: "𓌜",
  falcheon: "𓌪"
};
const Resource = {
  alicorn: "▻",
  horn: "𐦜",
  alkhehest: "☧",
  seed: "𐠅",
  brick: "🝙",
  corpse: "⛬",
  skull: "ௐ",
  tongue: "𖬼",
  nose: "𐕕",
  teeth: "𓂎",
  ear: "𓄔",
  web: "🕸",
  eye: "👁"
};
const Effect = {
  fog: "☁",
  mist: "⛆",
  blast: "⋇"
};
const Book = {
  1: "🕮",
  2: "𐂨",
  3: "📚︎"
};
const Lock = {
  1: "⚿",
  2: "ꉩ",
  3: "🔒︎",
  4: "🔓︎"
};
const Key = {
  1: "⚷",
  2: "𔓈",
  3: "🗝"
};
const Vessel = {
  vase: "⚱",
  cup: "𒿍",
  basket: "𐚱"
};
const Coin = {
  1: "⍟",
  2: "𝋠",
  3: "𞅏",
  4: "ꂮ"
};
const Ring = {
  1: "𓋪",
  2: "Ⰻ",
  3: "𑗏",
  4: "𛱜"
};
const Food = {
  meal: "♨",
  roll: "𔓒",
  biscuit: "𔓐",
  parsnip: "𓇜",
  carrot: "𓇟"
};
const Clothing = {
  bra: "𔘐",
  bracelet: "ඏ",
  dress: "𔘯",
  glasses: "ᰄ",
  headband: "𐱇",
  necklace: "౪",
  prayer: "📿︎",
  tunic: "𔘑"
};
const Bug = {
  1: "𐀔",
  2: "𐁉",
  3: "𐁙",
  4: "ބ",
  5: "ୡ",
  6: "ଫ",
  7: "ൠ",
  8: "𐲡",
  9: "🕷",
  10: "𓆣",
  11: "𓆤",
  12: "𓆦",
  13: "𓆧",
  14: "𓆨"
};
const Station = {
  table: "𔕊",
  crafting: "𔕋",
  khemic: "𔕍",
  magic: "𔕌",
  mech: "𔕎",
  cauldron: "𐚫",
  octogram: "۞"
};
const Seat = {
  sofa: "𔕓",
  chair: "𔕏",
  seat: "𖭾"
};
const Mech = {
  armature: "ͳ",
  axle: "𔔚",
  balance: "𔕳",
  battery: "𐜵",
  bladder: "ჹ",
  coil: "𔕧",
  control: "𔒳",
  core: "𔐊",
  element: "⅏",
  engine: "𔖁",
  fence: "ỻ",
  frame: "𔔥",
  funnel: "𔕕",
  grate: "𔗠",
  logic: "𔔭",
  plug: "𐪑",
  pump: "𓏈",
  rail: "Ħ",
  rivet: "𐘺",
  screw: "𔘥",
  sensor: "ꌋ",
  spring: "Ҩ",
  timer: "🝮",
  trigger: "𔐚",
  valve: "𔐼",
  wheel: "𔕈"
};
const Lever = {
  1: "ᓀ",
  2: "ᓂ"
};
const Shield = {
  1: "⛨",
  2: "⛊",
  3: "◍",
  4: "𐂡"
};
const Gem = {
  1: "⊛",
  2: "◈",
  3: "⛋",
  4: "❂",
  5: "𔓕",
  6: "𔑘",
  7: "۝"
};
const Fruit = {
  1: "∂",
  2: "𔓑",
  3: "Ⰿ",
  4: "Ⰳ",
  5: "𐂴",
  6: "𞋇",
  7: "ꂔ",
  8: "Ѽ",
  9: "Ѿ",
  10: "ద",
  11: "ర",
  12: "ඊ",
  13: "ᰓ",
  14: "ბ",
  15: "𐪔",
  16: "🌶",
  17: "𓇛"
};
const Herb = {
  1: "☘",
  2: "☙",
  3: "⚘",
  4: "✾",
  5: "✿",
  6: "❀",
  7: "❁",
  8: "❦",
  9: "❧",
  10: "𔓘",
  11: "𔒷",
  12: "𔒵",
  13: "𔒴",
  14: "𔒲",
  15: "𔒱",
  16: "𔒰",
  17: "𔒮",
  18: "𔐿",
  19: "𔑀",
  20: "𐀶",
  21: "ৡ",
  22: "ଞ",
  23: "෴",
  24: "𖩧",
  25: "𐡷",
  26: "𐡸",
  27: "𐌒",
  28: "𐫱",
  29: "𑁍",
  30: "𓆸",
  31: "𓆹",
  32: "𓇅",
  33: "𓇋",
  34: "𓇓",
  35: "𓇕",
  36: "𓇗",
  37: "𓇣"
};
const Mineral = {
  cinnabar: "🜓",
  salt: "🜔",
  nitre: "🜕",
  vitriol: "🜖",
  halite: "🜘",
  cuprite: "🜣",
  nantokite: "🜢",
  marcasite: "🜸",
  realgar: "🜻",
  orpiment: "🜽",
  bismite: "🜾",
  amber: "🝏",
  lodestone: "🝓"
};
const Elements = {
  air: "🜁",
  fire: "🜂",
  water: "🜄",
  earth: "🜃",
  carbon: "🜏",
  sulphur: "🜍",
  mercury: "☿",
  lead: "♄",
  bismuth: "♆",
  tin: "♃",
  cobalt: "🜶",
  iron: "♂",
  gold: "🜚",
  silver: "🜛",
  copper: "♀",
  antimony: "♁",
  arsenic: "🜺",
  zinc: "🝍"
};
const Compound = {
  acid: "🜊",
  alkali: "🜷",
  salmiac: "🜹",
  aguafortis: "🜅",
  aguaregia: "🜆",
  aguavitae: "🜉",
  vinegar: "🜋",
  tartar: "🝀",
  lime: "🝁",
  borax: "🝃",
  oxide: "🜨",
  alum: "🝅",
  oil: "🝆",
  gum: "🝉",
  wax: "🝊",
  ashes: "🝗",
  potash: "🝘",
  sublimedcopper: "🜢",
  benzene: "⏣",
  aurochloric: "🜇"
};
const Potion = {
  1: "𐜧",
  2: "𐜨",
  3: "𐜩",
  4: "𐜪",
  5: "𐜫",
  6: "𐜬",
  7: "𐜭",
  8: "𐜮",
  9: "𐜯",
  10: "𐜰",
  11: "𐜱",
  12: "𐜲",
  13: "𐜳",
  14: "𐜴",
  15: "𓇝"
};
const Dice = {
  1: "⚀",
  2: "⚁",
  3: "⚂",
  4: "⚃",
  5: "⚄",
  6: "⚅"
};
const Chess = {
  board: "▩",
  king_black: "♔",
  queen_black: "♕",
  rook_black: "♖",
  bishop_black: "♗",
  knight_black: "♘",
  pawn_black: "♙",
  king_white: "♚",
  queen_white: "♛",
  rook_white: "♜",
  bishop_white: "♝",
  knight_white: "♞",
  pawn_white: "♟"
};
const Tarot = {
  card_back: "🂠",
  ace_blade: "🂡",
  two_blade: "🂢",
  three_blade: "🂣",
  four_blade: "🂤",
  five_blade: "🂥",
  six_blade: "🂦",
  seven_blade: "🂧",
  eight_blade: "🂨",
  nine_blade: "🂩",
  ten_blade: "🂪",
  jack_blade: "🂫",
  knight_blade: "🂬",
  queen_blade: "🂭",
  king_blade: "🂮",
  ace_vessel: "🂱",
  two_vessel: "🂲",
  three_vessel: "🂳",
  four_vessel: "🂴",
  five_vessel: "🂵",
  six_vessel: "🂶",
  seven_vessel: "🂷",
  eight_vessel: "🂸",
  nine_vessel: "🂹",
  ten_vessel: "🂺",
  jack_vessel: "🂻",
  knight_vessel: "🂼",
  queen_vessel: "🂽",
  king_vessel: "🂾",
  joker_red: "🂿",
  ace_coin: "🃁",
  two_coin: "🃂",
  three_coin: "🃃",
  four_coin: "🃄",
  five_coin: "🃅",
  six_coin: "🃆",
  seven_coin: "🃇",
  eight_coin: "🃈",
  nine_coin: "🃉",
  ten_coin: "🃊",
  jack_coin: "🃋",
  knight_coin: "🃌",
  queen_coin: "🃍",
  king_coin: "🃎",
  ace_wand: "🃑",
  two_wand: "🃒",
  three_wand: "🃓",
  four_wand: "🃔",
  five_wand: "🃕",
  six_wand: "🃖",
  seven_wand: "🃗",
  eight_wand: "🃘",
  nine_wand: "🃙",
  ten_wand: "🃚",
  jack_wand: "🃛",
  knight_wand: "🃜",
  queen_wand: "🃝",
  king_wand: "🃞",
  joker_white: "🃟",
  fool: "🃠",
  magician: "🃡",
  highpriestess: "🃢",
  empress: "🃣",
  emperor: "🃤",
  heirophant: "🃥",
  lovers: "🃦",
  chariot: "🃧",
  strength: "🃨",
  hermit: "🃩",
  fortunewheel: "🃪",
  justice: "🃫",
  hangedman: "🃬",
  death: "🃭",
  temperance: "🃮",
  devil: "🃯",
  tower: "🃰",
  star: "🃱",
  moon: "🃲",
  sun: "🃳",
  judgement: "🃴",
  world: "🃵"
};
const Skin = {human: "☺",ogre:"☹",skeleton:"☠",ooze:"𓃇",jelly:"ଳ",ghost:"𔓎",sprite:"𔓗",watcher:"ꇪ",crawler:"⍾",mungus:"ꇺ",grue:"𑐃",wug:"ถ",imp:"ቾ",spood:"𐪎"}
class Item {
  constructor(char, x, y, mat, hp, slot, prop) {
    this.char = char;
    this.slot = slot; //where it equips to
    this.x = x;
    this.y = y;
    this.mat = mat; //material
    this.hp = hp; //hit points
    this.prop = prop; //extra properties
  }
  destroy() {
    if (this.hp <= 0) {
    }
  }
}

const Body = {
  head: "head",
  neck: "neck",
  chest: "chest",
  torso: "torso",
  arms: "arms",
  legs: "legs",
  feet: "feet",
  hand_left: "hand_left",
  hand_right: "hand_right",
  finger_ring: "finger_ring",
  finger_power: "finger_power"
};
const Human = [
  "☺",
  Body["head"],
  Body["neck"],
  Body["chest"],
  Body["torso"],
  Body["arms"],
  Body["legs"],
  Body["feet"],
  Body["hand_left"],
  Body["hand_right"],
  Body["finger_ring"],
  Body["finger_power"]
];
console.log(Human[0])
const Ogre = [
  "☹",
  Body["head"],
  Body["neck"],
  Body["chest"],
  Body["torso"],
  Body["arms"],
  Body["legs"],
  Body["feet"],
  Body["hand_left"],
  Body["hand_right"]
];
const Skeleton = [
  "☠",
  Body["head"],
  Body["neck"],
  Body["chest"],
  Body["torso"],
  Body["arms"],
  Body["legs"],
  Body["feet"],
  Body["hand_left"],
  Body["hand_right"]
];
const Ooze = ["𓃇", Body["torso"], Body["feet"]];
const Jelly = ["ଳ", Body["head"], Body["feet"]];
const Ghost = ["𔓎", Body["finger_power"]];
const Sprite = ["𔓗", Body["head"]];
const Watcher = ["ꇪ", Body["head"]];
const Crawler = ["⍾", Body["head"], Body["feet"]];
const Mungus = ["ꇺ", Body["head"], Body["torso"], Body["feet"]];
const Grue = [
  "𑐃",
  Body["head"],
  Body["chest"],
  Body["torso"],
  Body["arms"],
  Body["legs"],
  Body["feet"]
];
const Wug = [
  "ถ",
  Body["head"],
  Body["torso"],
  Body["feet"]
];
const Imp = [
  "ቾ",
  Body["head"],
  Body["neck"],
  Body["chest"],
  Body["torso"],
  Body["arms"],
  Body["legs"],
  Body["feet"],
  Body["hand_left"],
  Body["hand_right"]
];
const Spood = [
  "𐪎",
  Body["head"],
  Body["torso"],
  Body["legs"],
  Body["legs"],
  Body["legs"],
  Body["legs"],
  Body["finger_power"],
  Body["finger_power"]
];
const Animal = {
  beast: "𓃩",
  ox: "𓃒",
  cow: "𓃔",
  horse: "𓃗",
  ass: "𓃘",
  doe: "𓃙",
  oryx: "𓃞",
  pig: "𓃟",
  cat: "𓃠",
  dog: "𓃡",
  fox: "𓃥",
  lion: "𓃬",
  cougar: "𓃮",
  elephant: "𓃰",
  giraffe: "𓃱",
  antelope: "𓃲",
  unicorn: "𓃴",
  ibex: "𓃵",
  goat: "𓃶",
  baboon: "𓃷",
  monkey: "𓃸",
  hare: "𓃹",
  eagle: "𓄿",
  falcoln: "𓅃",
  vulture: "𓅐",
  kite: "𓅘",
  owl: "𓅓",
  hoopoe: "𓅙",
  lapwing: "𓅚",
  chipmunk: "🐿",
  canary: "🐦︎",
  fish: "🐟︎",
  dove: "🕊",
  lizard: "𓆈",
  turtle: "𓆉",
  croc: "𓆌",
  frog: "𓆏",
  snek: "𓆙",
  cobra: "𓆚",
  fish1: "𓆛",
  fish2: "𓆜",
  fish3: "𓆝",
  fish4: "𓆞",
  fish5: "𓆟",
  fish6: "𓆡"
};
const Vehicle = {
  truck: "⛟",
  boat: "⛴",
  sailboat: "⛵︎",
  utility: "🛱",
  bike: "🚲︎",
  probe: "🛰",
  bus: "🚍︎",
  motorbike: "🏍",
  auto: "🚘︎",
  cart: "𓌝"
};
class Equip {
  constructor(char, race, mat, hp, prop) {
    this.char = char;
    this.race = race;
    this.mat = mat;
    this.hp = hp;
    this.prop = prop;
  }
}
class Entity {
  constructor(race, char, x, y, mat, hp, name, equip, inv) {
    this.race = race;
    this.char = char;
    this.name = name;
    this.x = x;
    this.y = y;
    this.mat = mat; //material
    this.hp = hp; //hit points
    this.equip = equip; //equipment
    this.inv = inv; //inventory
  }
}
const entities = new Set();
function getRace(r) {
  let race;
  for (let v of r) {
    if (v.value !== document.getElementById("races").value) continue;
    /*switch (v) {
      case "Human":
        race = Human;
        break;
      case "Ogre":
        race = Ogre;
        break;
      case "Skeleton":
        race = Skeleton;
        break;
      case "Ooze":
        race = Ooze;
        break;
      case "Ghost":
        race = Ghost;
        break;
      case "Sprite":
        race = Sprite;
        break;
      case "Mungus":
        race = Mungus;
        break;
      case "Grue":
        race = Grue;
        break;
      case "Wug":
        race = Wug;
        break;
      case "Imp":
        race = Imp;
        break;
      case "Spood":
        race = Spood;
        break
      case "Animal":
        race = "Animal";
        break;
      case "Vehicle":
        race = "Vehicle";
        break;
      case "Item":
        race = "Item";
        break;
    }*/
    race = v.value;
  }
  //console.log(race);
  return race;
}
function getItem() {
  let iName = new String();
  for (let i of Object.entries(setSelect)) {
    if (i[1] !== charSelect[0]) continue;
    iName = i[0];
  }
  return iName;
}
const player = new Entity(
  "Human",
  Human[0],
  sx,
  sy,
  flesh,
  100,
  "Pointer",
  equipBuff,
  invBuff
);
entities.add(player);
function newId(sel){
  const n = new String(sel.childElementCount+1)
  //console.log(n)
  return n
}
function addItem() {
  let xNew = player.x;
  let yNew = player.y;
  const name = document.getElementById("name").value;
  const charNew = charSelect[0];
  const matNew = document.getElementById("mat").value;
  const hpNew = document.getElementById("hp").value;
  const slotNew = document.getElementById("slots").value;
  const propNew = document.getElementById("prop").value;
  const item = new Item(charNew, xNew, yNew, matNew, hpNew, slotNew, propNew);
  const itemId = new String(newId(inventory)+charNew+propNew)
  inventory.add(new Option(
    itemId
  ));
  //inventory.innerHTML = item.char+item.name
  player.inv.add([itemId,item]);
  //console.log(name,item)
}
function clearEquip() {
  let j = equipment.childElementCount;
  while (j >= 0) {
    equipment.remove(Math.floor(j));
    j--;
  }
  player.equip.clear();
}
function clearInv() {
  let j = inventory.childElementCount;
  while (j >= 0) {
    inventory.remove(Math.floor(j));
    j--;
  }
  player.inv.clear();
}
function clearItem(i) {
  const colI = inventory.children;
  for (let c of colI) {
    if (c.value !== i) continue;
    if (c.value === i) {
      inventory.remove(c);
    }
  }
}
function addEquip() {
  const item = inventory.value;
  console.log(item)
  const itemEq = new Set();
  for (let i of player.inv) {
    console.log("item "+item,"i "+i[0])
    if (item !== i[0])continue;
    itemEq.add(i)
    
    console.log("i "+itemEq.entries)
  }
  equipment.add(new Option(
    itemEq));
  player.equip.add(itemEq);
  clearItem(item);
  //console.log(player.equip, player.inv);
}
function addEntity() {
  let xNew = player.x;
  let yNew = player.y;
  var raceNew = new String(getRace(document.getElementById("races").options));
  console.log(raceNew)
  var charNew = new String(charSelect[0]);
  console.log(charNew)
  raceNew = getItem();
  const matNew = document.getElementById("mat").value;
  const hpNew = document.getElementById("hp").value;
  const nameNew = document.getElementById("name").value;
  const equipNew = new Set();
  const invNew = new Set();
  for (let e of player.equip) {
    equipNew.add(equipNew.size + 1, e);
  }
  for (let i of invBuff) {
    invNew.add(invNew.size + 1, i);
  }
  const ent = new Entity(
    raceNew,
    charNew,
    xNew,
    yNew,
    matNew,
    hpNew,
    nameNew,
    equipNew,
    invNew
  );
  entities.add(ent);
  render();
}
function addToList(i,l){
  
}
function removeFromList(i,l){
  
}
function clearList(){
    let i = il.childElementCount;
  while (i >= 0) {
    il.remove(Math.floor(i));
    i--;
  }
    let j = el.childElementCount;
  while (j >= 0) {
    el.remove(Math.floor(j));
    j--;
  }
}
function viewList(e){
  clearList()
}
function setView() {
  let sl = 0;
  sv.length = 0;
  sctx.fillStyle = "#000";
  switch (sets.value) {
    case "structural":
      sl = Object.values(Structural).length;
      sv.splice(0, 0, ...Object.values(Structural));
      setSelect = Structural;
      break;
    case "tool":
      sl = Object.values(Tool).length;
      sv.splice(0, 0, ...Object.values(Tool));
      setSelect = Tool;
      break;
    case "weapon":
      sl = Object.values(Weapon).length;
      sv.splice(0, 0, ...Object.values(Weapon));
      setSelect = Weapon;
      break;
    case "resource":
      sl = Object.values(Resource).length;
      sv.splice(0, 0, ...Object.values(Resource));
      setSelect = Resource;
      break;
    case "effect":
      sl = Object.values(Effect).length;
      sv.splice(0, 0, ...Object.values(Effect));
      setSelect = Effect;
      break;
    case "book":
      sl = Object.values(Book).length;
      sv.splice(0, 0, ...Object.values(Book));
      setSelect = Book;
      break;
    case "lock":
      sl = Object.values(Lock).length;
      sv.splice(0, 0, ...Object.values(Lock));
      setSelect = Lock;
      break;
    case "key":
      sl = Object.values(Key).length;
      sv.splice(0, 0, ...Object.values(Key));
      setSelect = Key;
      break;
    case "vessel":
      sl = Object.values(Vessel).length;
      sv.splice(0, 0, ...Object.values(Vessel));
      setSelect = Vessel;
      break;
    case "coin":
      sl = Object.values(Coin).length;
      sv.splice(0, 0, ...Object.values(Coin));
      setSelect = Coin;
      break;
    case "ring":
      sl = Object.values(Ring).length;
      sv.splice(0, 0, ...Object.values(Ring));
      setSelect = Ring;
      break;
    case "food":
      sl = Object.values(Food).length;
      sv.splice(0, 0, ...Object.values(Food));
      setSelect = Food;
      break;
    case "clothing":
      sl = Object.values(Clothing).length;
      sv.splice(0, 0, ...Object.values(Clothing));
      setSelect = Clothing;
      break;
    case "seat":
      sl = Object.values(Seat).length;
      sv.splice(0, 0, ...Object.values(Seat));
      setSelect = Seat;
      break;
    case "bug":
      sl = Object.values(Bug).length;
      sv.splice(0, 0, ...Object.values(Bug));
      setSelect = Bug;
      break;
    case "station":
      sl = Object.values(Station).length;
      sv.splice(0, 0, ...Object.values(Station));
      setSelect = Station;
      break;
    case "lever":
      sl = Object.values(Lever).length;
      sv.splice(0, 0, ...Object.values(Lever));
      setSelect = Lever;
      break;
    case "mech":
      sl = Object.values(Mech).length;
      sv.splice(0, 0, ...Object.values(Mech));
      setSelect = Mech;
      break;
    case "shield":
      sl = Object.values(Shield).length;
      sv.splice(0, 0, ...Object.values(Shield));
      setSelect = Shield;
      break;
    case "gem":
      sl = Object.values(Gem).length;
      sv.splice(0, 0, ...Object.values(Gem));
      setSelect = Gem;
      break;
    case "fruit":
      sl = Object.values(Fruit).length;
      sv.splice(0, 0, ...Object.values(Fruit));
      setSelect = Fruit;
      break;
    case "herb":
      sl = Object.values(Herb).length;
      sv.splice(0, 0, ...Object.values(Herb));
      setSelect = Herb;
      break;
    case "mineral":
      sl = Object.values(Mineral).length;
      sv.splice(0, 0, ...Object.values(Mineral));
      setSelect = Mineral;
      break;
    case "element":
      sl = Object.values(Elements).length;
      sv.splice(0, 0, ...Object.values(Elements));
      setSelect = Element;
      break;
    case "compound":
      sl = Object.values(Compound).length;
      sv.splice(0, 0, ...Object.values(Compound));
      setSelect = Compound;
      break;
    case "potion":
      sl = Object.values(Potion).length;
      sv.splice(0, 0, ...Object.values(Potion));
      setSelect = Potion;
      break;
    case "dice":
      sl = Object.values(Dice).length;
      sv.splice(0, 0, ...Object.values(Dice));
      setSelect = Dice;
      break;
    case "chess":
      sl = Object.values(Chess).length;
      sv.splice(0, 0, ...Object.values(Chess));
      setSelect = Chess;
      break;
    case "tarot":
      sl = Object.values(Tarot).length;
      sv.splice(0, 0, ...Object.values(Tarot));
      setSelect = Tarot;
      break;
    case "skin":
      sl = Object.values(Skin).length;
      sv.splice(0,0, ...Object.values(Skin));
      setSelect = Skin;
      break;
    case "animal":
      sl = Object.values(Animal).length;
      sv.splice(0, 0, ...Object.values(Animal));
      setSelect = Animal;
      break;
    case "vehicle":
      sl = Object.values(Vehicle).length;
      sv.splice(0, 0, ...Object.values(Vehicle));
      setSelect = Vehicle;
      break;
  }
  sctx.fillRect(0, 0, 320, 582);
  sctx.font = "40px serif";
  sctx.fillStyle = "#00cc00";
  let y = 40;
  let x = 10;
  //console.log(sl)
  for (let i = 0; i < sl; i++) {
    sctx.fillText(sv.at(i), x, y);
    if (x <= scanvas.width) {
      x += 50;
    }
    if (x >= scanvas.width - 55) {
      y += 40;
      x = 10;
    }
  }
}
function overwriteMap(dst, src) {
  if (!Array.isArray(src)) {
    throw new Error("Loaded level.map is not an array");
  }
  if (src.length === 0 || !Array.isArray(src[0])) {
    throw new Error("Loaded level.map is empty or not 2D");
  }

  dst.length = src.length;

  for (let y = 0; y < src.length; y++) {
    const srcRow = src[y];
    if (!Array.isArray(srcRow)) {
      throw new Error(`Loaded level.map row ${y} is not an array`);
    }

    if (!Array.isArray(dst[y])) dst[y] = [];
    dst[y].length = srcRow.length;

    for (let x = 0; x < srcRow.length; x++) {
      dst[y][x] = srcRow[x];
    }
  }
}
function init_map() {
  for (let x = 0; x < WORLD_W; x++) {
    for (let y = 0; y < WORLD_H; y++) {
      map[y][x] = Effect["fog"];
    }
  }

  for (let x = 0; x < WORLD_W; x++) {
    map[0][x] = Structural["wall"];
    map[WORLD_H - 1][x] = Structural["wall"];
  }
  for (let y = 0; y < WORLD_H; y++) {
    map[y][0] = Structural["wall"];
    map[y][WORLD_W - 1] = Structural["wall"];
  }
}
function render() {
  mctx.clearRect(0, 0, mcanvas.width, mcanvas.height);
  mctx.font = fontM;
  for (let vy = 0; vy <= viewport.h; vy++) {
    for (let vx = 0; vx <= viewport.w; vx++) {
      const wx = viewport.x + vx;
      const wy = viewport.y + vy;
      if (wx < 0 || wy < 0 || wx >= WORLD_W || wy >= WORLD_H) continue;
      const ch = map[wy][wx];
      switch (ch) {
        case Structural["space"]:
          mctx.fillStyle = floor;
          break;
        case Structural["wall"]:
          mctx.fillStyle = stone;
          break;
        case Structural["door"]:
          mctx.fillStyle = wood_dark;
          break;
        case Structural["doorway"]:
          mctx.fillStyle = wood_dark;
          break;
        case Structural["stairs"]:
          mctx.fillStyle = wood_light;
          break;
        case Effect["fog"]:
          mctx.fillStyle = fog;
          break;
        case Effect["mist"]:
          mctx.fillStyle = water;
          break;
        default:
          mctx.fillStyle = termi;
          break;
      }
      mctx.fillText(ch, vx * TILE_W, vy * TILE_H);
    }
  }
  for (const e of entities) {
    mctx.fillStyle = e.mat;

    if (
      e.x >= viewport.x &&
      e.y >= viewport.y &&
      e.x < viewport.x + viewport.w &&
      e.y < viewport.y + viewport.h
    ) {
      mctx.fillText(
        e.char,
        (e.x - viewport.x) * TILE_W,
        (e.y - viewport.y) * TILE_H
      );
    }
  }
}
// Camera control
function clampCamera() {
  viewport.x = Math.max(-1, Math.min(WORLD_W - viewport.w, viewport.x));
  viewport.y = Math.max(-1, Math.min(WORLD_H - viewport.h, viewport.y));
}
// Camera focus
function centerOn(entity) {
  viewport.x = entity.x - Math.floor(viewport.w / 2);
  viewport.y = entity.y - Math.floor(viewport.h / 2);
  clampCamera();
}
function tryMove(entity, dx, dy) {
  const nx = entity.x + dx;
  const ny = entity.y + dy;
  switch (map[ny][nx]) {
    case Structural["wall"]:
      //return;
      break;
  }
  entity.x = nx;
  entity.y = ny;
  centerOn(player);
  render();
}
/* clicky */
function getMXY(x,y){
  const xd = Math.floor(((480-x+.5)/11))
  const yd = Math.floor(((300-y+.5)/11))
  //console.log(xd,yd)
  const np = [player.x - xd, player.y - yd]
  //console.log(np)
  return np
}
const ctn = Array.from({ length: 14 }, () => Array.from({ length: 6 }));
let n = 0;
for (let y = 0; y < 14; y++) {
  for (let x = 0; x < 6; x++) {
    ctn[y][x] = n;
    n++;
  }
}
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      tryMove(player, 0, -1);
      break;
    case "ArrowDown":
      tryMove(player, 0, 1);
      break;
    case "ArrowLeft":
      tryMove(player, -1, 0);
      break;
    case "ArrowRight":
      tryMove(player, 1, 0);
      break;
    case " ":
      map[player.y][player.x] = charSelect[0];
      render();
      break;
    default:
      console.log(e.key);
      break;
  }
    playerPos.innerHTML = "X: " + player.x + ", Y: " + player.y
});
genMap.addEventListener("click", () => {
  init_map();
  render();
});
const levelName = document.getElementById("fname");
const data = {
  version: 1,
  width: 320,
  height: 200,
  entities: entities,
  spawn: { x: sx, y: sy },
  map: map
};
const submitter = document.getElementById("submit");
submitter.onclick = () => {
  render();
  console.log("done");
};
const db = document.getElementById("db");
sets.onchange = () => {
  setView();
};
db.onclick = () => {
  const name = "level_" + levelName.value;

  // data already contains { version, width, height, spawn, map }
  const json = JSON.stringify(data, null, 2);

  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.json`;
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
addE.onclick = () => {
  addEquip();
};
addI.onclick = () => {
  addItem();
};
clearE.onclick = () => {
  clearEquip();
};
clearI.onclick = () => {
  clearInv();
};
spawnSet.onclick = () => {
  sx = player.x
  sy = player.y
  spawnPos.innerHTML = "X: " + sx + ", Y: " + sy
};
ce.addEventListener("click", () => {
  addEntity();
  console.log(entities);
});
scanvas.addEventListener("click", (e) => {
  //charSelect.slice(0)
  sctx.clearRect(0, 0, scanvas.width, scanvas.height);
  const rect = scanvas.getBoundingClientRect();
  const x = e.clientX - rect.left - 10;
  const y = e.clientY - rect.top - 10;
  //console.log(x, y);
  let sc = 0;
  for (let sy = 0; sy < rect.height - 40; sy += 40) {
    for (let sx = 0; sx < rect.width - 50; sx += 50) {
      if (x > sx && x < sx + 50 && y > sy && y < sy + 40) {
        sc = ctn[Math.floor(y / 40)][Math.floor(x / 50)];
        charSelect[0] = sv[sc];
        sctx.strokeStyle = "#cc0000";
        sctx.strokeRect(sx + 5, sy + 6, 50, 40);
        console.log(Object.keys(setSelect)[sc]);
      }
    }
  }
  setView();
  console.log(charSelect[0]);
});
mcanvas.addEventListener("click", (e) => {
  const rect = mcanvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  console.log(x, y);
  const mp = getMXY(x,y) //map pos = get map x y (cursor x,cursor y)
  for(let e of entities){
    if(e === player)continue
    if(e.x === mp[0] && e.y === mp[1]){
      //console.log('yep')
      viewList(e)
    }
  }
});
input.addEventListener("change", async () => {
  const file = input.files[0];
  if (!file) return;

  const text = await file.text();
  const level = JSON.parse(text);

  overwriteMap(map, level.map);
});
inventory.addEventListener("change", () => {
  const i = inventory.value;
  switch (i) {
    case "clear":
      clearInv();
      break;
    default:
  }
});
setView();
centerOn(player);
render();
