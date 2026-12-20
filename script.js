////////////////       //unicodes: Anatolian_Hieroglyphs,alchemical,geometric,Linear A 
// Rogue-like //       //Khemist v3 03/26/2026
////////////////       // 

////////////////MATHS/////////////////
let TICK;
let TURN_TICKS = 0;
let FID=null; 

function rndDoor(n){
  return Math.ceil((Math.random()*n))
}
function rndStairs(n){
  return Math.floor((Math.random()*n))
}
function rndRooms(n){
  return Math.floor((Math.random()*n))
}
function rndRoomToOdd(n){
  let nn = Number(n)
  if(nn < 3){return 1;}
  if(nn < 12 && ((nn % 2) !== 0)){return nn}
  if(nn < 12 && ((nn % 2) === 0) && nn > 3){return nn - 1}
  if(nn === 25){return 25}
  if(nn > 12){return 11}
  if((nn % 2) !== 0){return n;}
  nn--
  return nn
}
function frq(a,b){
  let c = 0
  for(let i = 0;i<a;i++){
    c += rndDoor(b);
  }
  let d = Math.ceil(c / b)
  return d
}
function concatNum(a,b){
  let na = a.toString()
  let nb = b.toString()
  let c = na + nb
  return Number(c)
}

///////////////Local Storage/////////////////////////////////////////
const directory = window.localStorage;                             //Handle for the local window storage
let saves = 'save1';                                               //
const save = directory;                                            //
const load = directory.getItem(saves);                             //
const fileInput = document.getElementById('file-upload');          //
const fileContentElement = document.getElementById('fileContent'); //
let textFromFile = new String();                                   //
const parsed = new Array();                                        //


///////////////Canvas setup//////////////////////////////////////////
const view = document.getElementById("view");                      //Viewport canvas handle
const ctx = view.getContext("2d");                                 //Viewport context handle
const stats = document.getElementById("stats");                    //Status bar canvas handle
const ctxs = stats.getContext("2d");                               //Status bar context handle
const status = document.getElementById("status");                  //Terminal canvas handle
const ctxc = status.getContext("2d");                              //Terminal contect handle
const inventory = document.getElementById("inventory");            //Inventory bar canvas handle
const ctxi = inventory.getContext("2d");                           //Inventory bar context handle
const gamepad = document.getElementById("gamepad");                //Gamepad canvas handle
const ctxg = gamepad.getContext("2d");                             //Gamepad context handle
const pausemenu = document.getElementById('pscreen');              //Pause menu canvas handle
const ctxp = pausemenu.getContext("2d");                           //Pause menu context handle
const cmbt = document.getElementById("combat");                    //Combat canvas handle
const cmbtctx = cmbt.getContext("2d");                             //Combat context handle

///////////////Global Params/////////////////////////////////////////\\
let gpmp = 1;                                                      //leave 0, game paused material property, debug
let gmpd = 0;                                                      //game pad is visible
let graphs = 0;                                                    //0 for ascii, 1 for rectangle graphics
let paused = 0;                                                    //0 starts paused, 1 starts playing
let RESOLUTION = 1;                                                // pixel per square
let PIXEL = [1, 1];                                                // pixel shape
let FPS = .3;                                                      //\\Frames per second

//////////////////Font configuration/////////////////////////////////\\
const termBuff /*                                                  \\//This is the terminal buffer with the first five lines for testing*/
  = new Array(["test_0",'#00cc00'],["test_1",'#00cc00'],["test_2",'#00cc00'],["test_3",'#00cc00'],["test_4",'#00cc00'])
const fontMono = '14px Monospace';                                 //font mono 14 handle
ctx.font = fontMono;                                               //set context to font mono
ctx.textBaseline = 'top';                                          //set context to top baseline
const fontSerif = '12px Serif';                                    //font serif 12 handle, for status-bar
ctxc.font = fontSerif;                                             //set context status-bar to serif
ctxc.textBaseline = 'top';                                         //set context status-bar to top baseline
const fontInv = '22px Monospace';                                  //font mono 22 handle, for inventory-bar
ctxi.textBaseline = 'middle';                                      //set context inventory-bar to middle baseline
ctxi.textAlign = 'center';                                         //set context inventory-bar slots to centered alignment

let rndrooms = 1;                                                  //0 for structured, 1 for random
let active_slot = 1;                                               //doesnt matter which one really
let chest_open = true;                                             // should be false by default but true if testing
let turn_c = 0;                                                    // which entities turn is it
const TURN_HIST = new Map();                                       //who did what when
TURN_HIST.set(  0,'Underfined' );                                  //in the beginning ... nothing happened
const COMBAT = new Map();                                          //\\keeps track of what is happening in 'combat'

//////////////////Materials////////////////////////////////////////\\//
/*                //UI//                                           //*/
const termi = '#00cc00';                                           // Terminal base color, computer green
const statsi = '#cccccc';                                          // Status base color, comment grey
const invi = '#bbbbbb';                                            // inventory base color, light grey

/*                //Physical//                                     //*/
const carbon = '#0f0f0f';                                          // charcoal grey
const sulphur = '#aaff00';                                         // green-yellow
const stone = '#2f333f';                                           // dark blue-grey
const floor = '#1f222f';                                           // ink black
const fog = '#bbbbff';                                             // light grey-blue
const wood_dark = '#332211';                                       // dark brown
const wood_light = '#dd6f1f';                                      // light brown
const flesh = '#ff8899';                                           // soft pink
const blood ='#cc2211';                                            // bright red
const steel = '#5f535f';                                           // rich purple-grey
const mercury = '#777799';                                         // blue-grey
const iron = '#3f235f';                                            // magnetite black
const bronze = '#998844';                                          // bronze
const brass = '#aa9955';                                           // dull yellow-brown
const silver = '#aaaaaa';                                          // bright grey
const lead = '#555599';                                            // dull cold grey
const bismuth = '#5959aa';                                         // gunmetal
const tin = '#778866';                                             // dull brown-grey
const cobalt = '#7777aa';                                          // dull mauve
const copper = '#776600';                                          // rich bright brown
const antimony = '#bb9999';                                        // soft dull pink
const arsnic = '#99bb99';                                          // soft dull green
const zinc = '#aaaacc';                                            // soft dull blue-pink
const cinnabar = '#cc4411';                                        // rich red-orange
const salt = '#ffeeee';                                            // almost white
const nitre = '#ddffdd';                                           // eggshell
const vitriol = '#669977';                                         // bright rich green
const halite = '#ffaacc';                                          // bright light pink
const cuprite = '#99ffaa';                                         // bright light green
const nantokite = '#aa7777';                                       // bright light red
const marcasite = '#449955';                                       // rich green
const realgar = '#cc5500';                                         // rich orange
const orpiment = '#aaaa00';                                        // rich yellow
const bismite = '#676788';                                         // rich gunmetal
const amber = '#ffcc00';                                           // bright rich yellow
const lodestone = '#444455';                                       // dark magnetite black
const bone = '#ffffcc';                                            // rich eggshell
const spirit = '#002299';                                          // black-blue
const gold = '#ffdd00';                                            // bright yellow

///////////////////Structures an Items///////////////////////////////\\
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
};                                           // special instructions tiles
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
  eye: "👁",
  scale: "𓆠",
  egg: "𓆇",
  excrement: "𓄽",
  rib: "𓄭",
  tusk: "𓄑"
};
const Effect = {
  fog: "☁",
  mist: "⛆",
  blast: "⋇"
};
const Book = {
  tome: "🕮",
  pamphlet: "𐂨",
  collection: "📚︎"
};
const Lock = {
  hidden: "⚿",
  puzzle: "ꉩ",
  keyed: "🔒︎",
  broken: "🔓︎"
};
const Key = {
  large: "⚷",
  medium: "𔓈",
  small: "🗝"
};
const Vessel = {
  vase: "⚱",
  cup: "𒿍",
  basket: "𐚱"
};
const Coin = {
  small: "⍟",
  medium: "𝋠",
  ornate: "𞅏",
  large: "ꂮ"
};
const Ring = {
  simple: "𓋪",
  jeweled: "Ⰻ",
  intricate: "𑗏",
  small: "𛱜"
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
  moth: "𐀔",
  mysterious: "𐁉",
  aquatic: "𐁙",
  delicate: "ބ",
  worm: "ୡ",
  butterfly: "ଫ",
  beetle: "ൠ",
  simple: "𐲡",
  spider: "🕷",
  scarab: "𓆣",
  bee: "𓆤",
  fly: "𓆦",
  hopper: "𓆧",
  centipede: "𓆨"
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
  left_hand: "ᓀ",
  right_hand: "ᓂ",
  floor: "𓐟",
  mounted: "𓐠"
};
const Shield = {
  crossed: "⛨",
  plain: "⛊",
  round: "◍",
  ornate: "𐂡",
  tower: "𓌲"
};
const Gem = {
  small: "⊛",
  diamond: "◈",
  facetted: "⛋",
  chatoyant: "❂",
  star: "𔓕",
  tabular: "𔑘",
  botryoidal: "۝"
};
const Fruit = {
  tiny: "∂",
  sliced: "𔓑",
  ornate: "Ⰿ",
  accessory: "Ⰳ",
  citrus: "𐂴",
  berry: "𞋇",
  aggregate: "ꂔ",
  papaya: "Ѽ",
  ripe: "Ѿ",
  large: "ద",
  medium: "ర",
  melon: "ඊ",
  small: "ᰓ",
  cherry: "ბ",
  bean: "𐪔",
  pepper: "🌶",
  carob: "𓇛"
};
const Herb = {
  oxalis: "☘",
  stalk: "𓇕",
  purslane: "☙",
  zedoary: "⚘",
  lilly: "✾",
  jasmine: "✿",
  borage: "❀",
  boldo: "❁",
  neem: "❦",
  mint: "❧",
  moss: "𔓘",
  wormwood: "𔒷",
  yarrow: "𔒵",
  mallow: "𔒴",
  hops: "𔒲",
  spikenard: "𔒱",
  pangi: "𔒰",
  mold: "𔒮",
  lavender: "𔐿",
  silphium: "𔑀",
  annatto: "𐀶",
  galium: "ৡ",
  calamite: "ଞ",
  lichen: "෴",
  saffron: "𖩧",
  perilla: "𐡷",
  sage: "𐡸",
  fungus: "𐌒",
  mustard: "𐫱",
  dryas: "𑁍",
  lotus: "𓆸",
  bud: "𓆹",
  papyrus: "𓇅",
  reed: "𓇋",
  rush: "𓇑",
  sedge: "𓇓",
  orris: "𓇕",
  dragon: "𓇗",
  hyssop: "𓇣",
  cane: "𓆰"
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

/*                 //Specials//                */
const Potion = {
  wisdom: "𐜧",
  courage: "𐜨",
  strength: "𐜩",
  endurance: "𐜪",
  discretion: "𐜫",
  confusion: "𐜬",
  fear: "𐜭",
  weakness: "𐜮",
  exhaustion: "𐜯",
  blabber: "𐜰",
  float: "𐜱",
  polymorph: "𐜲",
  sickness: "𐜳",
  sleep: "𐜴",
  wake: "𓇝"
};
const Dice = {
  ace: "⚀",
  deuce: "⚁",
  trey: "⚂",
  cater: "⚃",
  cinque: "⚄",
  sice: "⚅"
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
  ace_blades: "🂡",
  two_blades: "🂢",
  three_blades: "🂣",
  four_blades: "🂤",
  five_blades: "🂥",
  six_blades: "🂦",
  seven_blades: "🂧",
  eight_blades: "🂨",
  nine_blades: "🂩",
  ten_blades: "🂪",
  jack_blades: "🂫",
  knight_blades: "🂬",
  queen_blades: "🂭",
  king_blades: "🂮",
  ace_vessels: "🂱",
  two_vessels: "🂲",
  three_vessels: "🂳",
  four_vessels: "🂴",
  five_vessels: "🂵",
  six_vessels: "🂶",
  seven_vessels: "🂷",
  eight_vessels: "🂸",
  nine_vessels: "🂹",
  ten_vessels: "🂺",
  jack_vessels: "🂻",
  knight_vessels: "🂼",
  queen_vessels: "🂽",
  king_vessels: "🂾",
  joker_reds: "🂿",
  ace_coins: "🃁",
  two_coins: "🃂",
  three_coins: "🃃",
  four_coins: "🃄",
  five_coins: "🃅",
  six_coins: "🃆",
  seven_coins: "🃇",
  eight_coins: "🃈",
  nine_coins: "🃉",
  ten_coins: "🃊",
  jack_coins: "🃋",
  knight_coins: "🃌",
  queen_coins: "🃍",
  king_coins: "🃎",
  ace_wands: "🃑",
  two_wands: "🃒",
  three_wands: "🃓",
  four_wands: "🃔",
  five_wands: "🃕",
  six_wands: "🃖",
  seven_wands: "🃗",
  eight_wands: "🃘",
  nine_wands: "🃙",
  ten_wands: "🃚",
  jack_wands: "🃛",
  knight_wands: "🃜",
  queen_wands: "🃝",
  king_wands: "🃞",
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
const Skin = {
  human: "☺",
  ogre:"☹",
  skeleton:"☠",
  ooze:"𓃇",
  jelly:"ଳ",
  ghost:"𔓎",
  sprite:"𔓗",
  watcher:"ꇪ",
  crawler:"⍾",
  mungus:"ꇺ",
  grue:"𑐃",
  wug:"ถ",
  imp:"ቾ",
  spood:"𐪎"
}

/*               //Entity-like//              */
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
const Room = {
  11:[1,1],
  13:[1,1],
  15:[1,1],
  17:[1,1],
  19:[1,1],
  31:[1,1],
  33:[3,3],
  35:[3,5],
  37:[3,7],
  39:[3,9],
  51:[1,1],
  53:[5,3],
  55:[5,5],
  57:[5,7],
  59:[5,9],
  71:[1,1],
  73:[7,3],
  75:[7,5],
  77:[7,7],
  79:[7,9],
  91:[1,1],
  93:[9,3],
  95:[9,5],
  97:[9,7],
  99:[9,9],
  111:[1,1],
  113:[11,3],
  115:[11,5],
  117:[11,7],
  119:[11,9],
  125:[1,1],
  251:[1,1],
  253:[25,3],
  255:[25,5],
  257:[25,7],
  259:[25,9],
  311:[3,11],
  325:[3,25],
  511:[5,11],
  525:[5,25],
  711:[7,11],
  725:[7,25],
  911:[9,11],
  925:[9,21],
  1111:[11,11],
  1125:[11,25],
  2511:[25,11],
  2525:[25,25]
}
const rs = {//room size
  up: 0,
  down: 0,
  left: 0,
  right: 0
  };
const tryPts = {// points being tried
  nw:0,
  n: 0,
  ne:0,
  e: 0,
  se:0,
  s: 0,
  sw:0,
  w: 0
};

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////Item Systems//////////////////////////////////////////////////////////////
////////////////////////////////////////////////items set; material group; item types; fun get item character; class Item;
////////////////////////////////////////////////fun create item(from random), fun populate room with items
function matStrToLit(s)/*                       MaterialsString to Literal material*/{
  let sn
  switch(s[0]){
    case 'a':
      if(s[1] === 'm'){sn = amber;}
      if(s[1] === 'n'){sn = antimony;}
      if(s[1] === 'r'){sn = arsnic;}
      break;
    case 'b':
      if(s[3] === 'e'){sn = bone;}
      if(s[4] === 'i'){sn = bismite;}
      if(s[4] === 'd'){sn = blood;}
      if(s[4] === 's'){sn = brass;}
      if(s[4] === 'u'){sn = bismuth;}
      if(s[4] === 'z'){sn = bronze;}
      break;
    case 'c':
      if(s[3] === 'a'){sn = cobalt;}
      if(s[3] === 'b'){sn = carbon;}
      if(s[3] === 'n'){sn = cinnabar;}
      if(s[3] === 'p'){sn = copper;}
      if(s[3] === 'r'){sn = cuprite}
      break;
    case 'f': sn = flesh;
      break;
    case 'h': sn = halite;
      break;
    case 'i': sn = iron;
      break;
    case 'l':
      if(s[2] === 'a'){sn = lead;}
      if(s[2] === 'd'){sn = lodestone;}
      break;
    case 'm':
      if(s[1] === 'a'){sn = marcasite;}
      if(s[1] === 'e'){sn = mercury;}
      break;
    case 'n':
      if(s[2] === 'n'){sn = nantokite;}
      if(s[2] === 't'){sn = nitre;}
      break;
    case 'o': sn = orpiment;
      break;
    case 'r': sn = realgar;
      break;
    case 's':
      if(s[3] === 'e'){sn = steel;}
      if(s[3] === 'r'){sn = spirit;}
      if(s[3] === 'n'){sn = stone;}
      if(s[3] === 'p'){sn = sulphur;}
      if(s[3] === 't'){sn = salt;}
      if(s[3] === 'v'){sn = silver;}
      break;
    case 't': sn = tin;
      break;
    case 'v': sn = vitriol;
      break;
    case 'w':
      if(s[5] === 'd'){sn = wood_dark;}
      if(s[5] === 'l'){sn = wood_light;}
      break;
    case 'z': sn = zinc;
      break;
  }
  return sn
};
const matGroup =/*                              Materials grouped but functional type*/{
  metal:['steel','iron','bronze','brass','silver','lead','bismuth','tin','cobalt','copper','antimony','arsnic','zinc'],
  elemental:['carbon','sulphur','mercury','spirit'],
  mineral:['stone','cinnibar','salt','nitre','vitriol','halite','cuprite','nantokite','marcasite','realgar','orpiment','bismite','lodestone'],
  vital:['wood_dark','wood_light','flesh','blood','amber','bone']
};
function itemStrToLit(s)/*                      ItemsString to Literal object*/{
  let sn
  switch(s[0]){
    case 'B':
      if(s[2] === 'g'){sn = Bug;}
      if(s[2] === 'o'){sn = Book;}
      break;
    case 'C':
      if(s[2] === 'e'){sn = Chess;}
      if(s[2] === 'i'){sn = Coin;}
      if(s[2] === 'm'){sn = Compound;}
      if(s[2] === 'o'){sn = Clothing;}
      break;
    case 'D': sn = Dice;
      break;
    case 'E': sn = Elements;
      break;
    case 'F':
      if(s[2] === 'o'){sn = Food;}
      if(s[2] === 'u'){sn = Fruit;}
      break;
    case 'G': sn = Gem;
      break;
    case 'H': sn = Herb;
      break;
    case 'K': sn = Key;
      break;
    case 'L':
      if(s[2] === 'c'){sn = Lock;}
      if(s[2] === 'v'){sn = Lever;}
      break;
    case 'M':
      if(s[2] === 'c'){sn = Mech;}
      if(s[2] === 'n'){sn = Mineral;}
      break;
    case 'P': sn = Potion;
      break;
    case 'R':
      if(s[2] === 'n'){sn = Ring;}
      if(s[2] === 's'){sn = Resource;}
      break;
    case 'S':
      if(s[1] === 'e'){sn = Seat;}
      if(s[1] === 'h'){sn = Shield;}
      if(s[1] === 't'){sn = Station;}
      break;
    case 'T':
      if(s[2] === 'o'){sn = Tool;}
      if(s[2] === 'r'){sn = Tarot;}
      break;
    case 'V': sn = Vessel;
      break;
    case 'W': sn = Weapon;
      break;
  }
  //console.log(s,sn)
  return sn
};
const items = new Set()/*                       Set of all active Items*/;
const itemType =/*                              Items with associated material types groups*/{
  Tool:["metal","mineral","vital"],
  Weapon:["metal","mineral","vital"],
  Resource:["vital","mineral","elemental"],
  Book:["vital","metal","mineral"],
  Lock:["metal","mineral"],
  Key:["metal","mineral"],
  Vessel:["mineral","vital","metal"],
  Coin:["metal","mineral","vital"],
  Ring:["metal","mineral","vital"],
  Food:["vital","elemental","mineral"],
  Clothing:["vital","metal","mineral"],
  Bug:["vital","elemental","mineral"],
  Station:["mineral","vital","metal","elemental"],
  Seat:["vital","metal","mineral"],
  Mech:["metal","mineral","vital"],
  Lever:["metal","mineral","vital","elemental"],
  Shield:["vital","metal","mineral"],
  Gem:["mineral","metal"],
  Fruit:["vital"],
  Herb:["vital"],
  Mineral:["mineral","elemental"],
  Elements:["elemental","metal"],
  Compound:["elemental","mineral","vital"],
  Potion:["vital","mineral","elemental"],
  Dice:["vital","mineral","metal"],
  Chess:["vital","mineral","metal"],
  Tarot:["vital"]
};
const matIt = Object.entries(matGroup)/*        Iterable of Materials groups*/;
const itIt = Object.entries(itemType)/*         Iterable of Items material type list*/;
function getItemChar(t)/*                       Grabs Items literal object and returns its character string*/{
  //console.log(Object.entries(t).length,t)
  const cn = rndStairs(Object.values(t).length)
  const c = new Array()
  c[0] = Object.values(t)[cn]
  c[1] = Object.keys(t)[cn]
  return c
};
class Item/*                                    Item class definition*/{
  constructor(char,x,y,mat,hp,slot,prop){
    this.char=char;
    this.slot=slot;//where it equips to
    this.x=x;
    this.y=y;
    this.mat=mat;//material
    this.hp=hp;//hit points
    this.prop=prop;//extra properties    
  }
  destroy(){
    if(this.hp <= 0){}
  }
};
function createItem(r,s,x,y,mat,hp,slot,prop)/* Handles Item creation, random or direct*/{/*random,character,x,y,material,hp,slot,properties*/
  if(r === 0){
    if(s === undefined || x === undefined || y === undefined || mat === undefined || hp === undefined || slot === undefined || prop === undefined){r = 1} else {items.add(new Item(s,x,y,mat,hp,slot,prop))}
  }
  if(r === 1){
    const rl = Object.keys(itemType).length  //how long the type keys list is
    const rn = rndStairs(rl)                 //random number in keys list
    const nt = Object.keys(itemType)         //itterable keys list
    const ntm = Object.values(itemType)      //itterable values list of types
    const nmg = ntm[rn]                      //list of materials in the random material type at random key
    const nmn = rndStairs(nmg.length)        //new random material of material type number
    const nm = nmg[nmn]                      //material at random material type
    let nmm                                  //hook for new material management
    if(mat === undefined){
    for(let mt of matIt){
      if(mt[0] !== nm)continue;
      if(mt[0] === nm){nmm = mt[1][rndStairs(mt[1].length)]}
    } mat = matStrToLit(nmm)}
    //console.log(nt[rn],mm)
    const tn = itemStrToLit(nt[rn])
    const char = getItemChar(tn)
    console.log(mat,nt[rn],char)
    const itNum = items.size + 1
    if(hp !== undefined){}else{hp = rndStairs(2*MULT)+1}
    if(slot !== undefined){}else{slot = ""}
    if(prop !== null){prop =(nmm + '-' + char[1] + '-' + nt[rn])} else {prop = (nmm + '-' + char[1] + '-'  + nt[rn] +',')+prop}
    items.add(new Item(char[0],x,y,mat,hp,slot,prop))
    terminal(char[0] +' '+prop+' '+mat,mat)
  }
  
};
function popItems(n,d)/*                        Generates random Items(used in room creation)*/{
  let x
  let y
  let x1 = rs.left + rs.right
  let y1 = rs.up + rs.down
  let midY = Math.ceil(y1/2)
  let midX = Math.ceil(x1/2)
  if(x1>3 && y1 > 3){
    for(let i = 0;i < n;i++){
      let x2 = rndStairs(((rs.left + rs.right)-1))+1
      let y2 = rndStairs(((rs.up + rs.down)-1))+1
      switch(d){
        case Up:x = player.x - rs.left + x2; y = player.y - y2
          break;
        case Down:x = player.x - rs.left + x2; y = player.y + y2
          break;
        case Left:x = player.x - x2; y = player.y - rs.up + y2
          break;
        case Right:x = player.x + x2; y = player.y - rs.up + y2
          break;
      }    
      createItem(1,'',x,y)
    }
  }
  
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////Furniture System/////////////////////////////////////////////////////////
////////////////////////////////////////////////room type = possible furniture in rooms, fun room string to literal,/////
const roomType =/*                              Room types with funiture list*/{
  laboratory:[[11,9],[9,11],[9,7],[7,9]],
  storage:[[3,3],[5,3],[3,5]],
  hall:[[25,3],[3,25],[11,3],[3,11],[9,3],[3,9],[7,3],[3,7]],
  arboretum:[[7,7],[9,9],[11,11]],
  atrium:[[5,5],[7,7],[9,9]],
  library:[[9,25],[25,9],[11,7],[7,11]],
  study:[[9,5],[5,9],[7,5],[5,7]],
  office:[[5,5],[5,7],[7,5]],
  garage:[[25,5],[5,25],[11,5],[5,11],[9,5],[5,9],[7,5],[5,7],[5,5]],
  larder:[[9,5],[5,9],[7,5],[5,7]],
  kitchen:[[7,7],[7,5],[5,7]],
  armory:[[25,7],[7,25],[11,7],[7,11],[9,7],[7,9],[7,7]],
  laundry:[[7,7],[7,5],[5,7]],
  greathall:[[25,25],[25,11],[11,25]],
  ballroom:[[25,25]],
  parlour:[[7,9],[9,7],[11,9],[9,11]],
  cabinet:[[3,3]],
  bedroom:[[7,7],[7,5],[5,7],[7,9],[9,7]],
  bathroom:[[5,5],[5,7],[7,5]],
  dungeon:[[7,7],[7,9],[9,7],[11,7],[7,11]],
  aerary:[[7,7],[5,5]],
  vault:[[25,25],[11,11]],
  conservatory:[[11,11],[11,9],[9,11],[9,9]],
  control:[[9,9],[7,7]],
  crypt:[[11,5],[5,11],[25,5],[5,25]],
  medical:[[11,5],[5,11]]
};
function roomStrToLit(s)/*                      Rooms strings to literal object*/{
  let sn
  switch(s[0]){
    case 'a':
      if(s[2] === 'b'){sn = arboretum;}
      if(s[2] === 'm'){sn = armory;}
      if(s[2] === 'r'){sn = aerary;}
      if(s[2] === 't'){sn = atrium;}
      break;
    case 'b':
      if(s[2] === 'd'){sn = bedroom;}
      if(s[2] === 'l'){sn = ballroom;}
      if(s[2] === 't'){sn = bathroom;}
      break;
    case 'c':
      if(s[3] === 'i'){sn = cabinet;}
      if(s[3] === 'p'){sn = crypt;}
      if(s[3] === 's'){sn = conservatory;}
      if(s[3] === 't'){sn = control;}
      break;
    case 'd': sn = dungeon;
      break;
    case 'g':
      if(s[2] === 'r'){sn = garage;}
      if(s[2] === 'e'){sn = greathall}
      break;
    case 'h': sn = hall;
      break;
    case 'k': sn = kitchen;
      break;
    case 'l':
      if(s[3] === 'd'){sn = larder;}
      if(s[3] === 'n'){sn = laundry;}
      if(s[3] === 'o'){sn = laboratory;}
      if(s[3] === 'r'){sn = library;}
      break;
    case 'm': sn = medical;
      break;
    case 'o': sn = office;
    case 'p': sn = parlour;
      break;
    case 's':
      if(s[2] === 'o'){sn = storage;}
      if(s[2] === 'u'){sn = study;}
      break;
    case 'v': sn = vault;
      break;
  }
  //console.log(s,sn)
  return roomType[sn]
};
class Struct/*                                  Structure/furniture class definition*/{
  constructor(char,x,y,mat,hp,inv){
    this.char=char;
    this.x=x;
    this.y=y;
    this.mat=mat;//material
    this.hp=hp;//hit points
    this.inv=inv;//inventory    
  }
  destroy(){
    if(this.hp <= 0){map[this.y][this.x] = Structural.space;}
  }
};
const structs = new Set()/*                     Set of all placed furniture by room*/;
function popStruct(sx,sy,n){/*size x,y; number of structs*/
  const sr = [rs.left+rs.right+1,rs.up+rs.down+1]
  const rt = new Set()
  let rnl = new String
  let k = 0
  for(let r of Object.values(roomType)){
    k+=1
    for(let xy of Object.values(r)){
    //terminal(sr+','+xy[0]+','+xy[1]+': is not '+Object.keys(roomType).at(k),termi)
      if((xy[0] !== sr[0] || xy[1] !== sr[1])||(xy[0] !== sr[0] && xy[1] !== sr[1]))continue;
      if((xy[0] === sr[0]) && (xy[1] === sr[1])){
        rt.add(Object.entries(roomType).at(k));
        rnl += (Object.keys(roomType).at(k-1) + " "+xy[0]+','+xy[1])
      }
    }
    terminal('rooms found: '+rnl,termi)    
  }
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////Entities////////////////////////////////////////////////////////////////
////////////////////////////////////////////////parts and species///////////////////////////////////////////////////////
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
  "☺","Human",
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
const Ogre = [
  "☹","Ogre",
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
  "☠","Bones",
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
const Ooze = ["𓃇","Ooze", Body["torso"], Body["feet"]];
const Jelly = ["ଳ","Jelly", Body["head"], Body["feet"]];
const Ghost = ["𔓎","Ghost", Body["finger_power"]];
const Sprite = ["𔓗","Sprite", Body["head"]];
const Watcher = ["ꇪ","Fallen", Body["head"]];
const Crawler = ["⍾","Crawler", Body["head"], Body["feet"]];
const Mungus = ["ꇺ","Creeper", Body["head"], Body["torso"], Body["feet"]];
const Grue = [
  "𑐃","Grue",
  Body["head"],
  Body["chest"],
  Body["torso"],
  Body["arms"],
  Body["legs"],
  Body["feet"]
];
const Wug = [
  "ถ","Wug",
  Body["head"],
  Body["torso"],
  Body["feet"]
];
const Imp = [
  "ቾ","Imp",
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
  "𐪎","Spooder",
  Body["head"],
  Body["torso"],
  Body["legs"],
  Body["legs"],
  Body["legs"],
  Body["legs"],
  Body["finger_power"],
  Body["finger_power"]
];

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////language///////////////////////////////////////////////////////////////
const anglish = new Map([
  [1,['t','s','c','m','f','p','th','he','re','ti','se','co','de','to','ra','sa','ro','d','n','r','l','w']],
  [2,['a','i','o','e','u']],
  [3,['s','d','t','n','y','r','l','f','k','m','p','w','ng']]
])
const orcish = new Map([
  [1,['gr','kr','g','m','j','r','v','b','n','g','p','l']],
  [2,['u','o','w','a','e','i','y']],
  [3,['ng','k','t','d','b','f','r','l','ch']]
])
const elvish = new Map([
  [1,['d','n','rh','g','l','s','f','m','b','t','c','h','th','ll','ch','p','ff','ng','yn','ar','wyd','wyn']],
  [2,['a','y','e','i','o','w','u','â','ô']],
  [3,['n','r','d','g','l','s','f','m','b','t','h','th','p','ng','k','wyn']]
])
const glub = new Map([
  [1,['g','bl','gl','b','ng','pl']],
  [2,['o','u','w','a','e','i']],
  [3,['p','g','b','ng','lb','lp','lg','nk']]
])
function name(race){
  let hs = 3;
  let os = 2;
  let ss = 4;
  let word = '';
  switch(race){
    case Ooze:
      switch(frq(os,os)){
        case 1:
          word += glub.get(1).at(frq(rndDoor(glub.get(1).length)-1,glub.get(1).length)) + glub.get(2).at(frq(rndDoor(glub.get(2).length)-1,glub.get(2).length)) + glub.get(3).at(frq(rndDoor(glub.get(3).length)-1,glub.get(3).length));
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 2:
          word += glub.get(1).at(frq(rndDoor(glub.get(1).length)-1,glub.get(1).length)) + glub.get(2).at(frq(rndDoor(glub.get(2).length)-1,glub.get(2).length)) + glub.get(1).at(frq(rndDoor(glub.get(1).length)-1,glub.get(1).length)) + glub.get(2).at(frq(rndDoor(glub.get(2).length)-1,glub.get(2).length)) + glub.get(3).at(frq(rndDoor(glub.get(3).length)-1,glub.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
      }
      break;
    case Ogre:
      switch(frq(os,os)){
        case 1:
          word += orcish.get(1).at(frq(rndDoor(orcish.get(1).length)-1,orcish.get(1).length)) + orcish.get(2).at(frq(rndDoor(orcish.get(2).length)-1,orcish.get(2).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 2:
          word += orcish.get(1).at(frq(rndDoor(orcish.get(1).length)-1,orcish.get(1).length)) + orcish.get(2).at(frq(rndDoor(orcish.get(2).length)-1,orcish.get(2).length)) + orcish.get(3).at(frq(rndDoor(orcish.get(3).length)-1,orcish.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
      }
      break;
    case Human:
      switch(frq(hs,hs)){
        case 1:
          word += anglish.get(1).at(frq(rndDoor(anglish.get(1).length)-1,anglish.get(1).length)) + anglish.get(2).at(frq(rndDoor(anglish.get(2).length)-1,anglish.get(2).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 2:
          word += anglish.get(1).at(frq(rndDoor(anglish.get(1).length)-1,anglish.get(1).length)) + anglish.get(2).at(frq(rndDoor(anglish.get(2).length)-1,anglish.get(2).length)) + anglish.get(3).at(frq(rndDoor(anglish.get(3).length)-1,anglish.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 3:
          word += anglish.get(1).at(frq(rndDoor(anglish.get(1).length)-1,anglish.get(1).length)) + anglish.get(2).at(frq(rndDoor(anglish.get(2).length)-1,anglish.get(2).length)) + anglish.get(1).at(frq(rndDoor(anglish.get(1).length)-1,anglish.get(1).length)) + anglish.get(2).at(frq(rndDoor(anglish.get(2).length)-1,anglish.get(2).length)) + anglish.get(3).at(frq(rndDoor(anglish.get(3).length)-1,anglish.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
      }
      break;
          case Skeleton:
      switch(frq(ss,ss)){
        case 1:
          word += elvish.get(1).at(frq(rndDoor(elvish.get(1).length)-1,elvish.get(1).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 2:
          word += elvish.get(1).at(frq(rndDoor(elvish.get(1).length)-1,elvish.get(1).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length)) + elvish.get(3).at(frq(rndDoor(elvish.get(3).length)-1,elvish.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 3:
          word += elvish.get(1).at(frq(rndDoor(elvish.get(1).length)-1,elvish.get(1).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length)) + elvish.get(1).at(frq(rndDoor(elvish.get(1).length)-1,elvish.get(1).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length)) + elvish.get(3).at(frq(rndDoor(elvish.get(3).length)-1,elvish.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
        case 4:
          word += elvish.get(1).at(frq(rndDoor(elvish.get(1).length)-1,elvish.get(1).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length)) + elvish.get(1).at(frq(rndDoor(elvish.get(1).length)-1,elvish.get(1).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length)) + elvish.get(3).at(frq(rndDoor(elvish.get(3).length)-1,elvish.get(3).length)) + elvish.get(2).at(frq(rndDoor(elvish.get(2).length)-1,elvish.get(2).length)) + elvish.get(3).at(frq(rndDoor(elvish.get(3).length)-1,elvish.get(3).length))
          word = word.replace(word[0], word[0].toUpperCase())
          return word;
          break;
      }
      break;
  }
}

// Entity system
class Entity {
  constructor(race,x,y,mat,hp,name,equip,inv){
    this.race=race;
    this.name=name;
    this.x=x;
    this.y=y;
    this.mat=mat;//material
    this.hp=hp;//hit points
    this.equip=equip;//equipment
    this.inv=inv;//inventory
  }
  add(i){
    if(this.inv.size < 10){this.inv.set(this.inv.size+1,i)}
  }
  destroy(i){
    this.inv.delete(i)
    inv();
  }
  equips(i,j){
    //let s = this.inv.keys()
    //console.log(this.inv.get(j).char +'to equip to '+i)
    if(this.inv.has(j)){
      //console.log('inventory has '+this.inv.get(j).char)
      this.equip.set(i,this.inv.get(j))

      console.log(this.inv.get(j).char + ' equiped to ' + i)
      inv()
    }
    //console.log('to destroy '+this.inv.get(j).char)
    this.destroy(j)
    inv()
  }
  getRace(n){
    return this.race[n]
  }
}
const entities = new Set();
function addEntity(entity) {
  entities.add(entity);
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////Player init/////////////////////////////////////////////////////////////
const player = new Entity(Human,160,100,flesh,100,name(Human),new Map(),new Map())

//Starting Gear//

const unknown = new Item(Structural["space"],0,0,fog,1,Body['head'],new Set());
const bronze_pick = new Item(Tool['pickaxe'],25,35,bronze,20,Body['hand_left'],new Set());
const silver_dagger = new Item(Weapon['dagger'],72, 35,silver,100,Body['hand_right'],new Set(['silver']));
player.add(bronze_pick)
player.add(silver_dagger)
entities.add(player);

////////////////////////////////////////////////room 1 entities/////////////////////////////////////////////////////////
/**/
const Dummy = new Entity(Human,160,100,flesh,100,'Dummy')
for(i of COMBAT.keys()){console.log(i);COMBAT.delete(i);console.log(i)}
COMBAT.set(Dummy,Dummy)
const slime = new Entity(Ooze,156,98,termi,5,name(Ooze),'','')
entities.add(slime);
////////////////////////////////////////////////Tile metrics (derived from your original x/y)////////////////////////////
const TILE_W = 11;
const TILE_H = 11;

////////////////////////////////////////////////World size and rooms
const WORLD_W = 320;
const WORLD_H = 200;
const ROOMS = new Set()
const MIN_ROOMS = 5;
const MAX_ROOMS = 20;
////////////////////////////////////////////////Viewport (camera) in world-space tiles
const viewport = {
  x: 0,
  y: 0,
  w: Math.floor(view.width / TILE_W),
  h: Math.floor(view.height / TILE_H)
};

////////////////////////////////////////////////World map data
const Left = 'left'
const Right = 'right'
const Up = 'up'
const Down = 'down'
const No = 'no'
let DIFFICULTY = .4
let LEVEL = 0;
const MULT = (MAX_ROOMS/MIN_ROOMS)/DIFFICULTY
terminal(MULT,termi)
function rndDir(d){
  let dr = rndDoor(3)
  let dn = rndDoor(4)
  switch(d){
    case Up:
      switch(dr){
        case 1: return Up;
          break;
        case 2: return Left;
          break;
        case 3: return Right;
          break;
      }
      break;
    case Down:
      switch(dr){
        case 1: return Left;
          break;
        case 2: return Right;
          break;
        case 3: return Down;
          break;
      }
      break;
    case Left:
      switch(dr){
        case 1: return Left;
          break;
        case 2: return Down;
          break;
        case 3: return Up;
          break;
      }
      break;
    case Right:
      switch(dr){
        case 1: return Right;
          break;
        case 2: return Down;
          break;
        case 3: return Up;
          break;
      }
      break;
    default:
      switch(dn){
        case 1: return Down;
          break;
        case 2: return Left;
          break;
        case 3: return Right;
          break; 
        case 4: return Up;
          break;
      }
  }
}
//rooms
//map
const map = Array.from({ length: WORLD_H }, () =>
            Array.from({ length: WORLD_W }, () => Effect['fog'])
            );

// Simple border generation
function init_map(){
  for (let x=0; x < WORLD_W; x++){
    for (let y = 0; y < WORLD_H; y++){
      map[y][x] = Effect['fog']
    }
  }
  
  for (let x = 0; x < WORLD_W; x++) {
    map[0][x] = Structural['wall'];
    map[WORLD_H - 1][x] = Structural['wall'];
  }
  for (let y = 0; y < WORLD_H; y++) {
    map[y][0] = Structural['wall'];
    map[y][WORLD_W - 1] = Structural['wall'];
  }
}
// check what size room can fit
function tryRoom(x,y,d){
  const sizes = [1,3,5,7,9,11,25]
  outerLoop:
  for(let s of sizes.values()){
    let midS = Math.ceil(s/2)
    let nu = y - s
    let nd = y + s
    let nl = x - s
    let nr = x + s
    switch(d){
      case Up:
        if(s < 11){
          if((map[nu][x] === Effect["fog"] || map[nu-1][x] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[nu + 1][x].includes(v))){rs.up = s}else break outerLoop;
          if((map[y - midS][nl] === Effect["fog"] || map[y - midS][nl-1] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[y - 1][nl + 1].includes(v))){rs.left = s}else break outerLoop;
          if((map[y - midS][nr] === Effect["fog"] || map[y - midS][nr+1] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[y - 1][nr - 1].includes(v))){rs.right = s}else break outerLoop;
        }
        if(s > 10){
          if(map[nu][x] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[nu + 1][x].includes(v))){rs.up = s}else break outerLoop;
          if(map[y - midS][nl] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[y - 1][nl + 1].includes(v))){rs.left = s}else break outerLoop;
          if(map[y - midS][nr] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[y - 1][nr - 1].includes(v))){rs.right = s}else break outerLoop;
        }
        rs.down = 0
        //console.log(rs,s)
        break;
      case Left:
        if(s < 11){
          if((map[y][nl] === Effect["fog"] || map[y][nl-1] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[y][nl + 1].includes(v))){rs.left = s}else break outerLoop;
          if((map[nu][x - midS] === Effect["fog"] || map[nu-1][x - midS] === Effect["fog"])  && ![Structural["wall"],Structural["space"]].some(v => map[nu + 1][x - 1].includes(v))){rs.up = s}else break outerLoop;
          if((map[nd][x - midS] === Effect["fog"] || map[nd+1][x - midS] === Effect["fog"])  && ![Structural["wall"],Structural["space"]].some(v => map[nd - 1][x - 1].includes(v))){rs.down = s}else break outerLoop;
        }
        if(s > 10){
          if(map[y][nl] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[y][nl + 1].includes(v))){rs.left = s}else break outerLoop;
          if(map[nu][x - midS] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[nu + 1][x-1].includes(v))){rs.up = s}else break outerLoop;
          if(map[nd][x - midS] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[nd - 1][x-1].includes(v))){rs.down = s}else break outerLoop;
        }
        rs.right = 0
        //console.log(rs)
        break;
      case Right:
        if(s < 11){
          if((map[y][nr] === Effect["fog"] || map[y][nr+1] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[y][nr - 1].includes(v))){rs.right = s}else break outerLoop;
          if((map[nu][x + midS] === Effect["fog"] || map[nu-1][x + midS] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[nu + 1][x].includes(v))){rs.up = s}else break outerLoop;
          if((map[nd][x + midS] === Effect["fog"] || map[nd+1][x + midS] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[nd - 1][x].includes(v))){rs.down = s}else break outerLoop;
        }
        if(s > 10){
          if(map[y][nr] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[y][nr - 1].includes(v))){rs.right = s}else break outerLoop;
          if(map[nu][x + midS] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[nu + 1][x].includes(v))){rs.up = s}else break outerLoop;
          if(map[nd][x + midS] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[nd - 1][x].includes(v))){rs.down = s}else break outerLoop;
        }
        rs.left = 0
        //console.log(rs)
        break;
      case Down:
        if(s < 11){
          if((map[nd][x] === Effect["fog"] || map[nd+1][x] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[nd + 1][x].includes(v))){rs.down = s}else break outerLoop;
          if((map[y + midS][nl] === Effect["fog"] || map[y - midS][nl-1] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[y+1][nl + 1].includes(v))){rs.left = s}else break outerLoop;
          if((map[y + midS][nr] === Effect["fog"] || map[y + midS][nr+1] === Effect["fog"]) && ![Structural["wall"],Structural["space"]].some(v => map[y+1][nr - 1].includes(v))){rs.right = s}else break outerLoop;
        }
        if(s > 10){
          if(map[nd][x] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[nd + 1][x].includes(v))){rs.down = s}else break outerLoop;
          if(map[y + midS][nl] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[y + 1][nl + 1].includes(v))){rs.left = s}else break outerLoop;
          if(map[y + midS][nr] === Effect["fog"] && ![Structural["wall"],Structural["space"]].some(v => map[y + 1][nr - 1].includes(v))){rs.right = s}else break outerLoop; 
        }
        rs.up = 0
        //console.log(rs)
        break;
    }
  }
  
  return rs
}
function tryDoor(x,y,d){
  switch(d){
    case Up:
      if(map[y][x] === Structural["wall"]){return true}
      break;
  }
}
function level(l){
  entities.clear()
  items.clear()
  entities.add(player)
  ROOMS.clear()
  LEVEL += l
  stat()
  init_map()
  player.x = WORLD_W/2
  player.y = WORLD_H/2
  let rd = rndDir(Down)
  let rndSize = [[11,11],[9,9],[7,7],[5,5],[11,7],[7,11],[9,5],[5,9],[11,9],[9,11],[9,7],[7,9]]
  let rp = rndSize[rndStairs(12)]
  let sx = rp[0]
  let sy = rp[1]
  ROOMS.add([ROOMS.size,addRoom(LEVEL, player.x,player.y, sx, sy,rd,1)]);
  terminal(player.name +' descends further',termi)
  render()
}
//Stairs adder
function stairs(x,y,d){
  let su = (( rs.up + rs.down )/2)
  let sd = (( rs.up + rs.down )/2)
  let sl = (( rs.left + rs.right )/2)
  let sr = (( rs.left + rs.right )/2)
  switch(d){
    case Up:
      if((rs.up < 5 || rs.down < 5) && (rs.left < 5 || rs.right < 5)){map[y - su][x] = Structural.stairs;break;}
      //if((rs.up < 12 || rs.down < 12) && (rs.left < 12 || rs.right < 12)){map[y - su][x] = Structural.stairs}
        break;
    case Down:
      if((rs.up < 5 || rs.down < 5) && (rs.left < 5 || rs.right < 5)){map[y + sd][x] = Structural.stairs;break;}
      //if((rs.up < 12 || rs.down < 12) && (rs.left < 12 || rs.right < 12)){map[y + sd][x] = Structural.stairs}
      break;
    case Left:
      if((rs.up < 5 || rs.down < 5) && (rs.left < 5 || rs.right < 5)){map[y][x - sl] = Structural.stairs;};
      break;
    case Right:
      if((rs.up < 5 || rs.down < 5) && (rs.left < 5 || rs.right < 5)){map[y][x + sr] = Structural.stairs;};
      break;
    default:
      map[y][x] = Structural.stairs
  }
}
function addDoor(x,y,m,c){
  if(tryDoor(x,y,m)){map[y][x] = c.value}
}
// Room adder
function addRoom(room, x, y, sx, sy, d, dr) {//room number, player x, player y,size x, size y, direction travelled, number of doors
  //console.log(room,x,y,sx,sy,d,dr)
  let midY = Math.floor(sy/2)
  let midX = Math.floor(sx/2)
  let newRoom = popStruct(rs.left+rs.right+1,rs.up+rs.down+1,0)
  switch(rndrooms){
    case 1:
      if(room == LEVEL){
        for (let ry = 0; ry < sy; ry++) {
          for (let rx = 0; rx < sx; rx++) {
            map[y-midY+ry][x-midX+rx] = Structural.space;
            map[y - midY + ry][x - midX] = Structural.wall;
            map[y - midY + ry][x + midX] = Structural.wall;    
            map[y - midY][x - midX + rx] = Structural.wall;
            map[y + midY][x - midX + rx] = Structural.wall;  
          }
        }
        switch(d){
            case Up: 
              map[y - midY][x] = Structural.door
              break; 
            case Down:
              map[y + midY][x] = Structural.door
              break;
            case Right:
              map[y][x + midX] = Structural.door
              break;
            case Left:
              map[y][x - midX] = Structural.door
              break;
        }
        popItems(3,d)
      }
      if(room != LEVEL){
        for (let ry = 0; ry <= sy; ry++) {
          for (let rx = 0; rx <= sx; rx++) {
            switch(d){
              case Up:
                map[y - ry][x - rs.left + rx] = Structural.space;//floor
                map[y - ry][x - rs.left] = Structural.wall;//left wall
                map[y - ry][x + rs.right] = Structural.wall;//right wall    
                map[y - sy][x - rs.left + rx] = Structural.wall;//top wall
                map[y][x - rs.left + rx] = Structural.wall;//the original door wall
                break;
              case Down:   
                map[y + ry][x - rs.left + rx] = Structural.space;//floor
                map[y + ry][x - rs.left] = Structural.wall;//left wall
                map[y + ry][x + rs.right] = Structural.wall;//right wall
                map[y + sy][x - rs.left + rx] = Structural.wall;//bottom wall
                map[y][x - rs.left + rx] = Structural.wall;//the original door wall
                break; 
              case Left:
                map[y - rs.up + ry][x - rx] = Structural.space;//floor
                map[y - rs.up][x - rx] = Structural.wall;//top wall
                map[y + rs.down][x - rx] = Structural.wall;//bottom wall  
                map[y - rs.up + ry][x - sx] = Structural.wall;//left wall
                map[y - rs.up + ry][x] = Structural.wall;//the original door wall
                break;
              case Right:
                map[y - rs.up + ry][x + rx] = Structural.space;//floor
                map[y - rs.up][x + rx] = Structural.wall;//top wall
                map[y + rs.down][x + rx] = Structural.wall;//bottom wall 
                map[y - rs.up + ry][x + sx] = Structural.wall;//right wall
                map[y - rs.up + ry][x] = Structural.wall;//the original door wall
                break;
            }
          }
        }
        let nd = rndDir(d)
        const nsy = rs["up"] + rs["down"]
        //console.log(nd,d)
          let n = rndStairs(Math.ceil(MULT/(LEVEL+1)))
          terminal(n,termi)
          popItems(n,d) 

      switch(dr){
        case 0:
          terminal('Stairs appear',termi)
          stairs(x,y,d)   
          break;
        case 1:
          terminal(player.name + ' enters room '+ (ROOMS.size+1),termi) 
            switch(nd){
            case Up:              
              switch(d){
                case Up:
                  if(map[(y - sy) - 1][x]!==Structural["wall"]&&map[(y - sy) - 1][x]!==Structural["space"]){map[y - sy][x] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Left:
                  if(map[(y - rs.up) - 1][x - midX]!==Structural["wall"]&&map[(y - rs.up) - 1][x - midX]!==Structural["space"]){map[y - rs.up][x - midX] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Right:
                  if(map[(y - rs.up) - 1][x + midX]!==Structural["wall"]&&map[(y - rs.up) - 1][x + midX]!==Structural["space"]){map[y - rs.up][x + midX] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                }
                break;
            case Down:
              switch(d){
                case Right:
                  if(map[(y + rs.down) + 1][x + midX]!==Structural["wall"]&&map[(y + rs.down) + 1][x + midX]!==Structural["space"]){map[y + rs.down][x + midX] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Left:
                  if(map[(y + rs.down) + 1][x - midX]!==Structural["wall"]&&map[(y + rs.down) + 1][x - midX]!==Structural["space"]){map[y + rs.down][x - midX] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Down:
                  if(map[(y + sy) + 1][x] !== Structural["wall"]&&map[(y + sy) + 1][x] !== Structural["space"]){map[y + sy][x] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
              } 
              break;
            case Right:
              switch(d){
                case Up:
                  if(map[y - midY][(x + rs.right)+1]!== Structural["wall"]&&map[y - midY][(x + rs.right)+1]!== Structural["space"]){map[y - midY][x + rs.right] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Right:
                  if(map[y][(x + sx)+1]!== Structural["wall"]&&map[y][(x + sx)+1]!== Structural["space"]){map[y][x + sx] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Down:
                  if(map[y + midY][(x + rs.right)+1]!== Structural["wall"]&&map[y + midY][(x + rs.right)+1]!== Structural["space"]){map[y + midY][x + rs.right] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
              } 
              break;
            case Left:
              switch(d){
                case Up:
                  if(map[y - midY][(x - rs.left)-1]!== Structural["wall"]&&map[y - midY][(x - rs.left)-1]!== Structural["space"]){map[y - midY][x - rs.left] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Left:
                  if(map[y][(x - sx-1)]!== Structural["wall"]&&map[y][(x - sx-1)]!== Structural["space"]){map[y][x - sx] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
                case Down:
                  if(map[y + midY][(x - rs.left)-1]!== Structural["wall"]&&map[y + midY][(x - rs.left)-1]!== Structural["space"]){map[y + midY][x - rs.left] = Structural.door;break}
                  stairs(x,y,d)   
                  break;
              } 
              break;
          }
          break;
        }
      }
        break;
    case 0:
      break;
  }
}
// Door handling
function door(dx,dy) {
  let dir;
  let dn = 1;

  if (dx === -1){
    dir = Left;
    tryRoom(player.x,player.y,dir)
    if(((rs.up < 2 || rs.down < 2 || rs.left < 2) && ROOMS.size > MIN_ROOMS)||ROOMS.size > MAX_ROOMS){dn=0}
  }
  if (dx === 1){
      dir = Right;
      tryRoom(player.x,player.y,dir)
      if(((rs.up < 2 || rs.down < 2 || rs.right < 2) && ROOMS.size > MIN_ROOMS)||ROOMS.size > MAX_ROOMS){dn=0}
  }
  if (dy === -1){
      dir = Up;
      tryRoom(player.x,player.y,dir)
      if(((rs.up < 2 || rs.left < 2 || rs.right < 2) && ROOMS.size > MIN_ROOMS)||ROOMS.size > MAX_ROOMS){dn=0}
  } 
  if (dy === 1){
      dir = Down;
      tryRoom(player.x,player.y,dir)
      if(((rs.down < 2 || rs.left < 2 || rs.right < 2) && ROOMS.size > MIN_ROOMS)||ROOMS.size > MAX_ROOMS){dn=0}
  } 
  rs.up = rndRoomToOdd(rndRooms(rs.up))
  rs.down = rndRoomToOdd(rndRooms(rs.down))
  rs.left = rndRoomToOdd(rndRooms(rs.left))
  rs.right = rndRoomToOdd(rndRooms(rs.right))
  rmn = concatNum(rs.up,rs.left)
  console.log(rmn)
  let nrh = rs.up + rs.down
  let nrw = rs.left + rs.right
  ROOMS.add([ROOMS.size, addRoom(Room[rmn],player.x,player.y,nrw,nrh,dir,dn)])
  map[player.y][player.x] = Structural['doorway'];
}
// Spawn
function spawn(m,x,y){
  ctxc.clearRect(0,0,status.width,status.length);
  ctxc.fillStyle = blood;
  terminal('Spawned: '+ m,blood)
  addEntity(m,x,y);
  console.log(m)
  render()
}
// SpawnMonster
function spawnMonster(n,rx,ry){
  const rc = rndStairs(1000);
  switch(n){
    case 0:
      ctxc.clearRect(0,0,status.width,status.height);
      terminal("You hear a noise!",blood);
      break;
    case 1:
      if(rc < 500){addEntity(new Entity(Ogre,rx,ry,termi,10,name(Ogre),new Map(),new Set()))};
      if(rc > 500){addEntity(Skeleton,rx,ry)}
      break;
    case 2:
      if(rc < 500){addEntity(Ogre,rx,ry)};
      if(rc < 500){addEntity(Skeleton,rx,ry)}
      if(rc > 500){addEntity(Ogre,rx,ry)};
      if(rc > 500){addEntity(Skeleton,rx,ry)}
      break;
  }
}

// Terminal
function terminal(s,c) {
  //console.log(s)
  termBuff.push([s,c])
  const tl = termBuff.length
  ctxc.clearRect(0, 0, status.width, status.height);
  for(let l = 0; l<6;l++){
    ctxc.fillStyle=termBuff.at((tl-6)+l)[1];
    ctxc.fillText(termBuff.at((tl-6)+l)[0],5,65-(l*12))
  }
}
//////////////// Graphics handling
// drawing
function graphics(brush, p1, p2, p3, texture, color, param) {
  //handling basics graphics
  let x1 = p1[0];
  let x2 = p2[0];
  let x3 = p3[0];
  let y1 = p1[1];
  let y2 = p2[1];
  let y3 = p3[1];
  switch (brush) {
    case "pixel":
      fillRect(x1, y1, PIXEL[0], PIXLE[1]);
      break;
    case "circle":
      ctx.beginPath();
      fillCircle(x1, y1, param[0], param[1], param[2]);
      ctx.stroke();
      break;
    case "rectangle":
      break;
    case 'line':
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    case "polygon":
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();
      break;
    case "cut":
      let imgData = ctx.getImageData(x1, y1, 50, 50);
      ctx.putImageData(imgData, 10, 70);
      break;
    case "paste":
      break;
    case "peek":
      let peek = param[1].getImageData(x1, y1, PIXEL[0], PIXEL[1]);
      //console.log(peek)
      for(e in peek){if(peek[e]<1){peek[e]++;console.log(peek[e])}}
          let pR = 0;
          let pG = 0;
          let pB = 0;
          let pA = 0;
          let peekC = '';
      switch (param[0]) {
        case "average":
          for (let i = 0; i < RESOLUTION*4; i += 4) {
            pR += peek.data[i];
            pG += peek.data[i + 1];
            pB += peek.data[i + 2];
            pA += peek.data[i + 3];
            console.log(i)
          }
          pR = Math.ceil(pR / RESOLUTION);
          pG = Math.ceil(pG / RESOLUTION);
          pB = Math.ceil(pB / RESOLUTION);
          pA = Math.ceil(pA / RESOLUTION);
          peekC = "#"+pR.toString(16)+pG.toString(16)+pB.toString(16);
          //console.log(peekC)
          return peekC;
          break;
        case "raw":
          for (let i = 0; i < RESOLUTION*4; i++) {
            pR.push(peek.data[i]);
            pG.push(peek.data[i + 1]);
            pB.push(peek.data[i + 2]);
            pA.push(peek.data[i + 3]);
            console.log(pR[i])
          }
          //peekC[] = "#"+pR.toString(16)+pG.toString(16)+pB.toString(16);
          //console.log(peekC)
          return peekC;
          break;
      }
      break;
  }
}
 //screen resolution
function screen(resolution, fps, sizex, sizey) {
    switch (resolution) {
      case 1:
        RESOLUTION = Math.sqrt(resolution);
        PIXEL = [RESOLUTION, RESOLUTION];
        break;
      case 4:
        RESOLUTION = Math.sqrt(resolution);
        PIXEL = [RESOLUTION, RESOLUTION];
        break;
      case 9:
        RESOLUTION = Math.sqrt(resolution);
        PIXEL = [RESOLUTION, RESOLUTION];
        break;
      case 16:
        RESOLUTION = Math.sqrt(resolution);
        PIXEL = [RESOLUTION, RESOLUTION];
        break;
    }
    switch (fps) {
      case 10:
        break;
      case 30:
        break;
      case 45:
        break;
      case 60:
        break;
    }
  }
// Pause handling
function pause() {  
  const px = (pausemenu.width/2)-150;
  const py = (pausemenu.height/2)-140;
  ctxp.clearRect(0,0,pausemenu.width,pausemenu.height)
  if(gpmp !== 0){
    ctxp.fillStyle= statsi;
    ctxp.fillRect(px-480,py-300,px-420,py+100)
    ctxp.fillStyle= carbon;
    ctxp.fillText('carbon',px-475,py-290);
    ctxp.fillStyle=sulphur;
    ctxp.fillText('sulphur',px-475,py-280);
    ctxp.fillStyle=stone;
    ctxp.fillText('stone',px-475,py-270);
    ctxp.fillStyle=floor;
    ctxp.fillText('floor',px-475,py-260);
    ctxp.fillStyle=fog;
    ctxp.fillText('fog',px-475,py-250);
    ctxp.fillStyle=wood_dark;
    ctxp.fillText('wood_dark',px-475,py-240);
    ctxp.fillStyle=wood_light;
    ctxp.fillText('wood_light',px-475,py-230);
    ctxp.fillStyle=flesh;
    ctxp.fillText('flesh',px-475,py-220);
    ctxp.fillStyle=blood;
    ctxp.fillText('blood',px-475,py-210);
    ctxp.fillStyle=steel;
    ctxp.fillText('steel',px-475,py-200);
    ctxp.fillStyle=mercury;
    ctxp.fillText('mercury',px-475,py-190);
    ctxp.fillStyle=iron;
    ctxp.fillText('iron',px-475,py-180);
    ctxp.fillStyle=bronze;
    ctxp.fillText('bronze',px-475,py-170);
    ctxp.fillStyle=brass;
    ctxp.fillText('brass',px-475,py-160);
    ctxp.fillStyle=silver;
    ctxp.fillText('silver',px-475,py-150);
    ctxp.fillStyle=lead;
    ctxp.fillText('lead',px-475,py-140);
    ctxp.fillStyle=bismuth;
    ctxp.fillText('bismuth',px-475,py-130);
    ctxp.fillStyle=tin;
    ctxp.fillText('tin',px-475,py-120);
    ctxp.fillStyle=cobalt;
    ctxp.fillText('cobalt',px-475,py-110);
    ctxp.fillStyle=copper;
    ctxp.fillText('copper',px-475,py-100);
    ctxp.fillStyle=antimony;
    ctxp.fillText('antimony',px-475,py-90);
    ctxp.fillStyle=arsnic;
    ctxp.fillText('arsnic',px-475,py-80);
    ctxp.fillStyle=zinc;
    ctxp.fillText('zinc',px-475,py-70);
    ctxp.fillStyle=cinnabar;
    ctxp.fillText('cinnabar',px-475,py-60);
    ctxp.fillStyle=salt;
    ctxp.fillText('salt',px-475,py-50);
    ctxp.fillStyle=nitre;
    ctxp.fillText('nitre',px-475,py-40);
    ctxp.fillStyle=vitriol;
    ctxp.fillText('vitriol',px-475,py-30);
    ctxp.fillStyle=halite;
    ctxp.fillText('halite',px-475,py-20);
    ctxp.fillStyle=cuprite;
    ctxp.fillText('cuprite',px-475,py-10);
    ctxp.fillStyle=nantokite;
    ctxp.fillText('nantokite',px-475,py);
    ctxp.fillStyle=marcasite;
    ctxp.fillText('marcasite',px-475,py+10);
    ctxp.fillStyle=realgar;
    ctxp.fillText('realgar',px-475,py+20);
    ctxp.fillStyle=orpiment;
    ctxp.fillText('orpiment',px-475,py+30);
    ctxp.fillStyle=bismite;
    ctxp.fillText('bismite',px-475,py+40);
    ctxp.fillStyle=amber;
    ctxp.fillText('amber',px-475,py+50);
    ctxp.fillStyle=lodestone;
    ctxp.fillText('lodestone',px-475,py+60); 
    ctxp.fillStyle=bone;
    ctxp.fillText('bone',px-475,py+70);
    ctxp.fillStyle=spirit;
    ctxp.fillText('spirit',px-475,py+80);
    ctxp.fillStyle=gold;
    ctxp.fillText('gold',px-475,py+90);
  }
  
  ctxp.fillStyle= statsi
  ctxp.fillRect(px,py,300,40)
  ctxp.fillRect(px,py+60,300,40)
  ctxp.fillRect(px,py+120,300,40)
  ctxp.fillRect(px,py+180,300,40)
  ctxp.font = fontInv;
  ctxp.fillStyle = carbon;
  ctxp.fillText('RESUME',px+110,py+27)
  ctxp.fillText('OPTIONS',px+105,py+87)
  ctxp.fillText('LOAD/SAVE',px+92,py+147)
  ctxp.fillText('!!FACTORY RESET!!',px+44,py+208)
  if(paused === 0){
    pausemenu.style='z-index:1';
    paused = 1;
    clearInterval(TICK)
    return
  };
  if(paused === 1){
    pausemenu.style='z-index:-1';
    paused = 0;
    //  TICK is setInterval instead of requestAnimationFrame
    TICK = setInterval(turn,Math.floor((1000/FPS)))
    
    return
  };
  if(paused === 2){
    ctxp.fillStyle=statsi
    ctxp.clearRect(px,py+60,300,180);
    ctxp.fillRect(px,py,300,40)
    ctxp.fillStyle = carbon;
    ctxp.fillText('BACK',px+120,py+27)
    ctxp.fillStyle=statsi
    ctxp.fillRect(px,py+60,40,40);
    ctxp.fillRect(px,py+120,40,40);
    ctxp.fillRect(px,py+180,40,40);
    ctxp.fillRect(px,py+240,40,40);
    ctxp.fillStyle=blood;
    if(gmpd === 1){
      ctxp.fillRect(px+5,py+65,30,30);
    }
    if(graphs === 0){
      ctxp.fillRect(px+5,py+125,30,30);
    }
    if(rndrooms === 1){
      ctxp.fillRect(px+5,py+185,30,30);
    }
    ctxp.fillText('Accessabitlity pad visible',px + 40,py + 88);
    ctxp.fillText('Ascii',px + 40,py + 148);
    ctxp.fillText('Random rooms',px + 40,py + 208);
    ctxp.fillText('UNDEFINED',px + 40,py + 268);
  };
  if(paused === 3){
    ctxp.fillStyle=statsi
    ctxp.clearRect(px,py+120,300,180);
    ctxp.fillRect(px,py,300,40)
    ctxp.fillStyle = carbon;
    ctxp.fillText('BACK',px+120,py+27)
    ctxp.fillStyle=statsi
    ctxp.fillRect(px,py+120,40,40);
    ctxp.fillRect(px+260,py+120,40,40);
    ctxp.fillRect(px,py+180,40,40);
    ctxp.fillRect(px+260,py+180,40,40);
    ctxp.fillRect(px,py+240,40,40);
    ctxp.fillRect(px+260,py+240,40,40);
    ctxp.fillStyle=blood;
    ctxp.fillText('Load| Slot 1 |Save',px + 40,py + 148);
    ctxp.fillText('Load| Slot 2 |Save',px + 40,py + 208);
    ctxp.fillText('Load| Slot 3 |Save',px + 40,py + 268);
  };return
}
// Stats
function stat() {
  ctxs.clearRect(0,0, stats.width, stats.height);
  ctxs.fillStyle=statsi
  ctxs.fillText('Level: '+ LEVEL,5,10);
  ctxs.fillText("Room: " + ROOMS.size,80,10)
  ctxs.fillText("Name: " + player.name,5,20)
  ctxs.fillText("Health: "+player.hp,80,20)
  ctxs.fillText('Race: '+ player.getRace(1),5,30);
  ctxs.fillText("Speed: " ,80,30)
  ctxs.fillText("Attack: " ,5,40)
  ctxs.fillText("Defense: ",80,40)
}
// Inventory screen
function inv(a){
  ctxi.fillStyle = invi;
  for(let i = 0;i <= 405;i+= 45){
    ctxi.fillRect(10 + i,15,35,35);}
  for(let i = 0;i <= 455;i+= 45){
    ctxi.fillRect(475 + i,15,35,35)
  }
  for(let e of player.inv.keys()){
    ctxi.font = fontInv
    ctxi.fillStyle = player.inv.get(e).mat;
    ctxi.fillText(player.inv.get(e).char, player.inv.get(e).x+1, player.inv.get(e).y)
    ctxi.strokeStyle = carbon;
    ctxi.lineWidth = .3
    ctxi.strokeText(player.inv.get(e).char, player.inv.get(e).x+1, player.inv.get(e).y)
    if(e.hp > 0){
      ctxi.font = fontSerif
      ctxi.fillStyle = termi;
      ctxi.fillText(e.hp, e.x+1, e.y + 22)
    }
  }
    for(e of player.equip.keys()){
    ctxi.font = fontInv
    ctxi.fillStyle = player.equip.get(e).mat;
    ctxi.fillText(player.equip.get(e).char, player.equip.get(e).x+1, player.equip.get(e).y)
    ctxi.strokeStyle = carbon;
    ctxi.lineWidth = .3
    ctxi.strokeText(player.equip.get(e).char, player.equip.get(e).x+1, player.equip.get(e).y)
    if(e.hp > 0){
      ctxi.font = fontSerif
      ctxi.fillStyle = termi;
      ctxi.fillText(e.hp, e.x+1, e.y + 22)
    }
  }
  ctxi.strokeStyle = blood
  ctxi.lineWidth = 3
  switch(active_slot){
    case 1:ctxi.strokeRect(11,16,33,33)
      break;
    case 2:ctxi.strokeRect(56,16,33,33)
      break;
    case 3:ctxi.strokeRect(101,16,33,33)
      break;
    case 4:ctxi.strokeRect(146,16,33,33)
      break;
    case 5:ctxi.strokeRect(191,16,33,33)
      break;
    case 6:ctxi.strokeRect(236,16,33,33)
      break;
    case 7:ctxi.strokeRect(281,16,33,33)
      break;
    case 8:ctxi.strokeRect(326,16,33,33)
      break;
    case 9:ctxi.strokeRect(371,16,33,33)
      break;
    case 0:ctxi.strokeRect(416,16,33,33)
      break;
  }
  if(chest_open === true){ctxi.fillStyle = wood_light;
    for(let i = 0;i <= 405; i+=45){
        ctxi.fillRect(10 + i, 65, 35,35)
    }
  }
}
// Rendering
function render() {
  ctx.clearRect(0, 0, view.width, view.height);
  if(gmpd === 0){gamepad.style = 'z-index:-1'}
  else if(gmpd === 1){gamepad.style = 'z-index:1'}

  // Draw map
  for (let vy = 0; vy <= viewport.h; vy++) {
    for (let vx = 0; vx <= viewport.w; vx++) {
      const wx = viewport.x + vx;
      const wy = viewport.y + vy;

      if (wx < 0 || wy < 0 || wx >= WORLD_W || wy >= WORLD_H) continue;

      const ch = map[wy][wx];
      switch(ch){
        case Structural['space']:
          ctx.fillStyle = floor;
          break;
        case Structural['wall']:
          ctx.fillStyle = stone; 
          break;
        case Structural['door']:
          if(graphs===0){ctx.fillStyle = wood_dark};
          if(graphs===1){ctx.fillStyle = wood_light};
          break;          
        case Structural['doorway']:
          ctx.fillStyle = wood_dark;
          break;
        case Structural['stairs']:
          ctx.fillStyle = wood_light;
          break;
        case Effect['fog']:
          ctx.fillStyle = fog;
        break;
      }
      if(graphs === 0){ctx.fillText(
        ch,
        vx * TILE_W,
        vy * TILE_H
      );}
      else if(graphs === 1){ctx.fillRect(
        vx * TILE_W,
        vy * TILE_H,
        TILE_W, TILE_H)}
    }
}
  // Draw items
  
  for(const i of items){
    ctx.strokeStyle = invi;
    ctx.fillStyle = i.mat;
    //terminal(i.mat,termi)

    if (
      i.x >= viewport.x &&
      i.y >= viewport.y &&
      i.x < viewport.x + viewport.w &&
      i.y < viewport.y + viewport.h
    ) 
    {
      ctx.strokeText(
        i.char,
        (i.x - viewport.x) * TILE_W,
        (i.y - viewport.y) * TILE_H
      )
      ctx.fillText(
        i.char,
        (i.x - viewport.x) * TILE_W,
        (i.y - viewport.y) * TILE_H
      )
    }
  }
  // Draw entities
  for (const e of entities) {
    ctx.fillStyle = e.mat;
    
    if (
      e.x >= viewport.x &&
      e.y >= viewport.y &&
      e.x < viewport.x + viewport.w &&
      e.y < viewport.y + viewport.h
    ) {
      ctx.fillText(
        e.race[0],
        (e.x - viewport.x) * TILE_W,
        (e.y - viewport.y) * TILE_H
      );
    }
  }
 //gamepad
  ctxg.clearRect(0,0,gamepad.width,gamepad.width)
  if(gpmp === 0){
    ctxg.fillStyle = statsi;
    ctxg.fillRect(180,0,20,40)//move pad button
    ctxg.fillRect(180,110,20,40)//rndSpawn button
    ctxg.fillRect(55,5,70,50)
    ctxg.fillRect(55,95,70,50)
    ctxg.fillRect(5,40,50,70)
    ctxg.fillRect(125,40,50,70)
    ctxg.fillStyle = stone;
    ctxg.fillText('⇧',86,25)
    ctxg.fillText('⇩',86,125)
    ctxg.fillText('⇦',26,77)
    ctxg.fillText('⇨',146,77) 
  }
  if(gpmp === 1){
    ctxg.fillStyle = termi;
    ctxg.fillRect(180,0,20,20)}
  stat()
  inv()
}
// Camera control
function clampCamera() {
  viewport.x = Math.max(0, Math.min(WORLD_W - viewport.w, viewport.x));
  viewport.y = Math.max(0, Math.min(WORLD_H - viewport.h, viewport.y));
}
// Camera focus
function centerOn(entity) {
  viewport.x = entity.x - Math.floor(viewport.w / 2);
  viewport.y = entity.y - Math.floor(viewport.h / 2);
  clampCamera();
}
// Movement
function tryMove(entity, dx, dy) {
  const nx = entity.x + dx;
  const ny = entity.y + dy;
  for(let e of entities){
    if(e === entity)continue;
    if(e.x === nx && e.y === ny){
      console.log(entity.name + " touched "+ e.name)
    }
  }
  switch(map[ny][nx]){
    case Structural['doorway']:
    case Structural['space']: entity.x = nx; entity.y = ny; break;
    case Structural['wall']: return; break;
    case Structural['door']: if(entity === player){player.x += dx;player.y += dy;door(dx,dy)}; break;
    case Structural['stairs']: level(1); break;
    default: console.log("Item blocks your path");
  }


  centerOn(player);
  render();
}
//!!COMBAT!!//
function combat(c){
  //pull up combat canvas and animate
}
// DICE //
// Chess //
// Cards //
// Turn based system
function turn(e){
  var activities = []

  //check for combat
  if(COMBAT.size > 1){
    for(let i of COMBAT.keys()){
      if(!i[0])continue
      console.log('oh no! ' + i[0].name + ' fighting ' + i[1][1].name + '!\n Turn must wait.')
    }
    combat(COMBAT[1])
  }
  //determine if turn is initialized
  else if(TURN_HIST.get(turn_c)){
    //console.log('Turn '+turn_c+' is started with '+activities.length+' activities')
    turn_c += 1
  }
  //determine if turn is done
  else if(!TURN_HIST.get(turn_c)){
    TURN_HIST.set(turn_c,activities.toString())
    //console.log(turn_c,activities)
  }
  //pass turn to next
  for(e of entities){
    if(e === player)continue;
    //console.log(e)
    let rx=rndStairs(3)
    let ry=rndStairs(3)
    switch(rx){
      case 0:
        rx = 0
        break;
      case 1:
        rx = -1
        break;
      case 2:
        rx = 1
        break;
    }
    switch(ry){
      case 0:
        ry = 0
        break;
      case 1:
        ry = -1
        break;
      case 2:
        ry = 1
        break;
    }
    tryMove(e,rx,ry)
  }
  return;
  
}
// Input
//if(gmpd === 0){gamepad.style = 'z-depth:-1'}
document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp': tryMove(player, 0, -1); break;
    case 'ArrowDown': tryMove(player, 0, 1); break;
    case 'ArrowLeft': tryMove(player, -1, 0); break;
    case 'ArrowRight': tryMove(player, 1, 0); break;
    case '1': active_slot=1; inv(); break;
    case '2': active_slot=2; inv(); break;
    case '3': active_slot=3; inv(); break;
    case '4': active_slot=4; inv(); break;
    case '5': active_slot=5; inv(); break;
    case '6': active_slot=6; inv(); break;
    case '7': active_slot=7; inv(); break;
    case '8': active_slot=8; inv(); break;
    case '9': active_slot=9; inv(); break;
    case '0': active_slot=0; inv(); break;
    case 'e': inv('e'); break;
    case 'Escape': pause(); break;
  }
});
gamepad.addEventListener('click', e => {
  const rect = gamepad.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  if (x > 185 && y < 45){
  ctxg.fillStyle = termi;
  if(gpmp === 0){
    ctxg.fillStyle = termi
  ctxg.fillRect(180,0,20,40)
  gpmp = 1
                return}
  if(gpmp === 1){
    ctxg.fillStyle = statsi
    ctxg.fillRect(180,0,20,40);
    gpmp = 0
    return
  }}
  // rndSpawn button
  if (x > 185 && y > 110) {
    ctxg.fillStyle = termi;
    ctxg.fillRect(180,110,20,40);
    const rsm = frq(2,2);
    const rx = rndStairs(2);
    const ry = rndStairs(2);
    switch(rsm){
      case 1:
        if(rx === 0 && ry === 0){spawn(Ogre,player.x - 1,player.y)}
        if(rx === 0 && ry === 1){spawn(Ogre,player.x,player.y - 1)}
        if(rx === 1 && ry === 0){spawn(Ogre,player.x + 1,player.y)}
        if(rx === 1 && ry === 1){spawn(Ogre,player.x,player.y + 1)}
        break;
      case 2:
        if(rx === 0 && ry === 0){spawn(Skeleton,player.x - 1,player.y)}
        if(rx === 0 && ry === 1){spawn(Skeleton,player.x,player.y - 1)}
        if(rx === 1 && ry === 0){spawn(Skeleton,player.x + 1,player.y)}
        if(rx === 1 && ry === 1){spawn(Skeleton,player.x,player.y + 1)}
        break;
    }
  }
  // top button
  if (x > 60 && x < 135 && y > 10 && y < 60) {
      ctxg.fillStyle = termi;
      ctxg.fillRect(55,5,70,50);
      ctxg.fillStyle = stone;
      ctxg.fillText('⇧',86,25);
    if(gpmp === 0){tryMove(player, 0, -1);}
    if(gpmp === 1){gamepad.style.top = (rect.top - 20) + 'px'}
    }
  //bottom button
  if (x > 60 && x < 130 && y > 100 && y < 150) {
      ctxg.fillStyle = termi;
      ctxg.fillRect(55,95,70,50);
      ctxg.fillStyle = stone;
      ctxg.fillText('⇩',86,125);
    if(gpmp === 0){tryMove(player, 0, +1);}
    if(gpmp === 1){gamepad.style.top = (rect.top + 20) + 'px'}
    }
  //left button
  if (x > 10 && x < 60 && y > 45 && y < 115) {
      ctxg.fillStyle = termi;
      ctxg.fillRect(5,40,50,70);
      ctxg.fillStyle = stone;
      ctxg.fillText('⇦',26,77);
    if(gpmp === 0){tryMove(player, -1, 0);}
    if(gpmp === 1){gamepad.style.left = (rect.left - 20) + 'px'}
    }
  //right button
  if (x > 130 && x < 200 && y > 45 && y < 115) {
      ctxg.fillStyle = termi;
      ctxg.fillRect(125,40,50,70);
      ctxg.fillStyle = stone;
      ctxg.fillText('⇨',146,77);
    if(gpmp === 0){tryMove(player, +1, 0);}
    if(gpmp === 1){gamepad.style.left = (rect.left + 20) + 'px'}
    }
})  
gamepad.addEventListener('mousemove', e => {
    gamepad.style.top = e.clientY;
    gamepad.style.left = e.clientX;
})
pausemenu.addEventListener('click', e => {
  const x = e.clientX
  const y = e.clientY
  console.log(x,y)
  const bx = (pausemenu.width/2)-145
  const by = (pausemenu.height/2)-135
  //paused resume
  if(x > bx && y > by && x < (bx+300) && y < (by + 40)){
    if(paused > 1){
      paused = 0};
    pause()
  }
  //paused options
  if(x > bx && x < (bx+300) && y > (by+60)  && y < (by + 100)){
    paused = 2;
    pause();
  }
  //paused options choises
  if(x > bx && x < (bx + 40) && paused === 2){
    //choices ascii
    if(y > (by+120) && y < (by+160) && paused === 2){
      if(graphs === 1){graphs = 0;render();pause()}
      else if(graphs === 0){graphs = 1;render();pause()}
    }
    //choices gamepad
    else if(y > (by+60) && y < (by+100) && paused === 2){
      if(gmpd === 1){gmpd = 0;render();pause()}
      else if(gmpd === 0){gmpd = 1;render();pause()}
    }
    //coices rndrooms
    else if(y > (by+ 180) && y < (by+220) && paused === 2){
      if(rndrooms === 1){rndrooms = 0;render();pause()}
      else if(rndrooms === 0){rndrooms = 1;render();pause()}
    }
  }
  if(x > bx && y > (by+120) && x < (bx+300) && y < (by + 180) && paused === 1){
    paused = 3;
    pause()
    //if(x > bx && x < (bx + 40) && y > )
  }
  if(x > bx && y > (by+200) && x < (bx+300) && y < (by + 220)){
    //saveload()
  }
})
inventory.addEventListener('click', e => {
  const rect = inventory.getBoundingClientRect()
  const x = e.clientX - rect.left - 5
  const y = e.clientY - rect.top - 5
  console.log(x,y)
  if(x > 10 && x < 45 && y > 15 && y < 55 && active_slot !== 1){
    active_slot = 1;
    inv()
    console.log(active_slot)
  }
  else if(x > 10 && x < 45 && y > 15 && y < 55 && active_slot === 1){
    player.equips(player.inv.get(1).slot, 1)
  }
/*
//ctxi.strokeRect(56,16,33,33)
//ctxi.strokeRect(101,16,33,33)
//ctxi.strokeRect(146,16,33,33)
//ctxi.strokeRect(191,16,33,33)
//ctxi.strokeRect(236,16,33,33)
//ctxi.strokeRect(281,16,33,33)
//ctxi.strokeRect(326,16,33,33)
//ctxi.strokeRect(371,16,33,33)
//ctxi.strokeRect(416,16,33,33)
*/
})
//Do Game
pause();
init_map();
ROOMS.add([ROOMS.size,addRoom(LEVEL, player.x,player.y, 11, 11,rndDir(Up),1)]);
centerOn(player);
render();
