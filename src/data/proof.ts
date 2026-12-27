// How to tell in the game whether something is done: where to look, and what it shows when you have it and when you don't.
// Every entry needs a source for game version 1.0 or later. No source? Leave it out, or say so in `unsure`.
import type { Proof, Source } from '../lib/types.ts';

const RING: Source = ['https://outputlag.com/guides/path-of-exile-2-permanent-campaign-buffs-rewards-checklist/', 'Permanent rewards, 12 Dec'];
const WSP: Source = ['https://pathofexile2wiki.wiki/guide/weapon-set-passive-skill-points', 'Weapon set points, 16 Dec'];
const USE: Source = ['https://gamers.wiki/en/games/path-of-exile-2/guides/poe-2-campaign-bonus-missing-check-passive-skills', 'Missing bonus, 24 Dec'];
const KEYS: Source = ['https://raegrok.com/guides/poe2-keybinds-and-shortcuts/', 'Keys, 20 Dec'];
const ASC: Source = ['https://arpgdb.com/path-of-exile-2/guides/passive-skill-tree-guide/', 'Passive tree, 24 Dec'];
const at = (path: string, label: string): Source => [`https://allthings.how/path-of-exile-2-${path}/`, label];
const ol = (path: string, label: string): Source => [`https://outputlag.com/guides/path-of-exile-2-${path}/`, label];
const A4: Source = ol('act-4-secrets-bosses-kingsmarch-missables', 'Act 4 secrets, 25 Dec');
const A5: Source = ol('act-5-secrets-lumerius-gemcrust-skull-oriath', 'Act 5 secrets, 16 Dec');
const A6: Source = ol('act-6-secrets-the-beast-dreams-oriana', 'Act 6 secrets, 25 Dec');
const ASCP: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ascendancy-points-guide/', 'Ascendancy guide, 10 Dec'];
const QUEST: Source = ['https://pathofexile2.th.gl/db/quests/quest_endgamequestinvestigatetower', 'Quest data'];

// A checklist item and an Ascendancy row share these.
const FIRST_TRIAL: Proof = { steps: [
  'Press P and click the middle of the tree. Your Ascendancy tree with 2 or more points, spent or not: you have it.',
  'Not yet: kill Balbala for a Barya, then clear floor 1 of the Trial of the Sekhemas.'],
  sources: [ASC, ['https://conquestcapped.com/guides/path-of-exile-2/ascendancy-points-guide/', 'Ascendancy guide, 10 Dec']],
  unsure: 'what the middle of the tree shows before your first trial.' };
const SECOND_TRIAL: Proof = { steps: [
  'Press P and click the middle of the tree. 4 Ascendancy points: you have it.',
  'Only 2: take the Chimeral Inscribed Ultimatum (Xyclucian drops it) to The Temple of Chaos. Died inside? The Trialmaster at the entrance gives it back.'],
  sources: [ASC, ['https://conquestcapped.com/guides/path-of-exile-2/ascendancy-points-guide/', 'Ascendancy guide, 10 Dec'], ['https://conquestcapped.com/guides/path-of-exile-2/trial-of-chaos-guide/', 'Trial of Chaos, 12 Dec']] };
const FOURTH_TRIAL: Proof = { steps: [
  'Press P and click the middle of the tree. 8 Ascendancy points: done.',
  'Only 6: do a 4-floor Trial of the Sekhemas with a level 75+ Barya.'],
  sources: [ASC, ASCP] };

/** By saved id: checklist items, free gems, activities and bosses. The four Ascendancies are asc1 to asc4. */
export const PROOF: Record<string, Proof> = {
  a2a: { steps: [
    'Press I. A Book of Specialisation in your bag? Right-click it, and you have it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: hold Ctrl, click Keth, pick NEW, kill Kabala again and look for the book.'],
    sources: [WSP, at('kabala', 'Kabala, 24 Dec'), at('how-to-reset-instance', 'New copies, 22 Dec')],
    unsure: 'whether Kabala drops the book a second time.' },

  a1a: { steps: [
    'Look next to Renly in Clearfell Encampment, by the gate to Clearfell.',
    'A bench there: you have it. No bench: give Renly the tools and keep talking until “Salvage Bench Unlocked” shows.'],
    sources: [at('salvage-bench', 'Salvage Bench, 22 Dec')] },
  a1b: { steps: [
    'Press P. A cold resistance icon around your class picture: you have it. Don’t go by your resistance number: gear changes it.',
    'Not there? Press I: the Head of the Winter Wolf does nothing until you right-click it.',
    'No icon and no head: go back to Clearfell and kill Beira.'],
    sources: [RING, at('act-1-walkthrough', 'Act 1 walkthrough, 22 Dec')], unsure: 'whether Beira drops the head a second time.' },
  a1c: { steps: [
    'Press I. A Book of Specialisation in your bag? Right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: take a NEW copy of the Hunting Grounds and kill the Crowbell.'],
    sources: [WSP, at('the-crowbell', 'Crowbell, 22 Dec')], unsure: 'whether the Crowbell drops the book a second time.' },
  a1d: { steps: [
    'Press C. With no Spirit on your gear, maximum Spirit of 30 means you have it (60 with Ignagduk’s too).',
    'Press I: a Gembloom Skull does nothing until you right-click it.',
    'No Spirit and no skull: go back to Freythorn and beat the King in the Mists.'],
    sources: [RING, USE, KEYS, at('freythorn-king-in-the-mists', 'Freythorn, 22 Dec')] },
  a1e: { steps: [
    'Press I. Lute still there: give it to Una. A Book of Specialisation: right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'No lute, no book, and the lower number: take the lute from Una’s Hut in the Ogham Farmlands.'],
    sources: [WSP, at('lost-lute', 'Una’s Lute, 22 Dec')] },
  a1f: { steps: [
    'Press I: Candlemass’ Essence does nothing until you use it.',
    'Press P: the life bonus shows around your class picture once you have it. Your life number proves nothing.',
    'Neither: kill Candlemass on floor 1 of Ogham Manor.'],
    sources: [RING, at('ogham-manor', 'Ogham Manor, 23 Dec')], unsure: 'that this bonus has its own icon.' },
  a1g: { steps: [
    'Look next to Varric in Clearfell Encampment.',
    'A Reforging Bench there: you have it. No bench: give Varric the Reforging Hammer. No hammer: do the Blood Basin in the Mausoleum of the Praetor.'],
    sources: [ol('mausoleum-of-the-praetor-blood-basin-forged-in-blood', 'Blood Basin, 16 Dec')] },
  a2b: { steps: [
    'Press P: the charm slot bonus shows around your class picture once you have it.',
    'Not there? Press I: relics still in your bag go into the Relic Altar in the Valley of the Titans.',
    'A relic missing: the Sun one drops in the Bone Pits, the Kabala one in Keth, The Lost City or the Buried Shrines.'],
    sources: [RING, at('ancient-vows', 'Clan Relics, 20 Dec')], unsure: 'that the charm slot has its own icon.' },
  a2c: { steps: [
    'Press I. The Final Letter still there: give it to Shambrin (showing Asala is not enough). A Book of Specialisation: right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'No letter, no book, and the lower number: go to Deshar and loot Fallen Dekhara.'],
    sources: [WSP, ol('act-2-secrets-clan-relics-final-letter-missables', 'Act 2 secrets, 25 Dec')] },
  a2d: { steps: [
    'Press P: a lightning resistance icon around your class picture means you have it.',
    'Not there: go to The Spires of Deshar and click the Sisters of Garukhan shrine on the round tower.'],
    sources: [RING, at('spires-of-deshar', 'Spires of Deshar, 24 Dec')] },
  a2e: FIRST_TRIAL,
  asc1: FIRST_TRIAL,
  a3a: { steps: [
    'Press I. A Book of Specialisation in your bag? Right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: take a NEW copy of the Jungle Ruins and kill Mighty Silverfist.'],
    sources: [WSP, ['https://conquestcapped.com/guides/path-of-exile-2/act-3/', 'Act 3, 12 Dec']], unsure: 'whether Silverfist drops the book a second time.' },
  a3b: { steps: [
    'Press P: your draught’s bonus shows around your class picture, and you can change the pick there.',
    'Not there? Press I: give the venom to Servi, then drink the draught (right-click).',
    'Neither: search the corpse marked Orok Poison in The Venom Crypts.'],
    sources: [RING, USE, ol('act-3-secrets-gemrot-skull-venom-draught-missables', 'Act 3 secrets, 13 Dec')] },
  a3c: { steps: [
    'Press P: a fire resistance icon around your class picture means you have it.',
    'Not there? Press I: the Flame Core does nothing until you right-click it.',
    'Neither: open the second Stone Altar in Jiquani’s Machinarium with a Small Soul Core and kill Blackjaw.'],
    sources: [RING, USE, ol('act-3-secrets-gemrot-skull-venom-draught-missables', 'Act 3 secrets, 13 Dec')] },
  a3d: { steps: [
    'Press C. With the King’s skull used and no Spirit on your gear: maximum Spirit 60: you have this one. 30: you don’t.',
    'Press I: a Gemrot Skull does nothing until you right-click it.',
    'At 30 with no skull in your bag: go to The Azak Bog and kill Ignagduk.'],
    sources: [USE, KEYS, ol('act-3-secrets-gemrot-skull-venom-draught-missables', 'Act 3 secrets, 13 Dec')] },
  a3e: { steps: [
    'Press I. A Sacrificial Heart still there: put it on the altar in Aggorat and click the dagger.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'No heart and the lower number: kill Vaal Goliaths in Aggorat until a heart drops.'],
    sources: [WSP, ['https://poe2quests.github.io/guides/sacrificial-heart/', 'Sacrificial Heart, 14 Dec']] },
  a3f: SECOND_TRIAL,
  asc2: SECOND_TRIAL,

  // Acts 4 to 6 and endgame
  a4a: { steps: [
    'Press I. A Mist-shrouded Tome or Book of Specialisation in your bag? Right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: kill Omniphobia at Journey’s End, then talk to Tujen in Kingsmarch.'],
    sources: [WSP, A4] },
  a4b: { steps: [
    'Press I. A Tattoo of Hinekora: use it. A Silver Coin: give it to Navali in the Trial of the Ancestors.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'No coin, no tattoo, and the lower number: kill Yama the White in the Halls of the Dead.'],
    sources: [WSP, A4] },
  a4c: { steps: [
    'Press P: the maximum mana bonus shows around your class picture once you have it.',
    'Not there: pay your respects at Navali’s Rest in the Silent Hall, near the end of The Eye of Hinekora.'],
    sources: [RING, A4], unsure: 'that this bonus has its own icon.' },
  a4d: { steps: [
    'Press P: your three tattoo picks show around your class picture, and you can change them there.',
    'Fewer than three? Press I: a blank tattoo goes to the Totem of Hinekora in the Halls of the Dead.',
    'No blank tattoo: do the test you skipped (Tawhoa, Tasalio or Ngamahu).'],
    sources: [RING, A4] },
  a4e: { steps: [
    'Press I. A Sulphite Potion: drink it.',
    'Press P: lightning resistance around your class picture. Act 2’s shrine gives the same, so there should be two.',
    'Neither potion nor icon: kill the Blind Beast on the Isle of Kin.'],
    sources: [RING, A4], unsure: 'whether the two lightning bonuses show as two icons.' },
  a4f: { steps: [
    'Press P: your lesson shows around your class picture, and you can change the pick there.',
    'Not there? Press I: take the Shark Fin to Kaimana in Kingsmarch.',
    'No fin: kill the Great White One on Whakapanu Island.'],
    sources: [RING, A4] },
  a4g: { steps: [
    'Press P: your flask bonus shows around your class picture.',
    'Not there: use the Goddess of Justice in the Abandoned Prison chapel. Spined Necromancers drop its key.'],
    sources: [RING, A4], unsure: 'that the flask bonus shows there.' },
  a5a: { steps: [
    'Press I. A Mysterious Vial: drink it.',
    'Press P: the maximum life bonus shows around your class picture.',
    'Neither: destroy the Roach Nests on the Waterwheel in The Cisterns (the marker then reads “The water flows once more”) and see Elwynian.'],
    sources: [RING, A5] },
  a5b: { steps: [
    'Press I. Veronica: take her to The Hideaway. A Book of Specialisation: right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'No Veronica, no book, and the lower number: ask Cedrus or Elwynian for the book, or kill Thrax in The Grand Arena.'],
    sources: [WSP, A5] },
  a5c: { steps: [
    'Press C. With no Spirit on your gear, maximum Spirit of 100 means you have it (with the King’s and Ignagduk’s).',
    'Press I: a Gemcrust Skull does nothing until you right-click it.',
    'At 60 with no skull: destroy the Heart of the Blight in the Blighted Crypt.'],
    sources: [USE, KEYS, A5] },
  a5d: { steps: [
    'Press I. A Book of Specialisation: right-click it.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: kill Armando in the Theater of Flesh, inside the Den of Pleasure.'],
    sources: [WSP, A5], unsure: 'whether Armando drops the book a second time.' },
  a6a: { steps: [
    'Press I. A Book of Specialisation: right-click it. The book drops about 30 seconds after the fight.',
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: go back into Oriana’s Dream and kill her again.'],
    sources: [WSP, A6], unsure: 'that she drops it again: one player’s report.' },
  a6b: { steps: [
    'Press P and read the weapon set points, top right. Compare them with the two numbers below.',
    'The lower number: press I and look for the book, or talk to Doryani in the Ziggurat Refuge.'],
    sources: [WSP, ['https://opiest.com/tools/poe-2-campaign-bonuses-checklist/', 'Campaign checklist']] },
  e1: { steps: [
    'Open the Map Device in the Ziggurat Refuge. You can run maps: done.',
    'Can’t yet? Talk to Doryani there.'],
    sources: [QUEST] },
  e2: { steps: [
    'Look at your quest log, Legacy of the Precursors.',
    '“Travel to the Ancient Gateway” or a later step: done. Still the tower: activate the Precursor Beacon.'],
    sources: [QUEST] },
  e3: { steps: [
    'Ancient Crisis Fragment in your bag or stash: done.',
    'Gone because you put it in at the Burning Monolith: done too.'],
    sources: [QUEST] },
  e4: { steps: [
    'Weathered Crisis Fragment in your bag or stash: done.',
    'Gone because you put it in at the Burning Monolith: done too.'],
    sources: [QUEST] },
  e5: { steps: [
    'Look at your quest log, Legacy of the Precursors.',
    '“Investigate the Fourth Edict” or a later step: done.'],
    sources: [QUEST] },
  e6: { steps: [
    'Origin Spark and Origin Cradle in your bag or stash: done.',
    'Quest log at “Travel to the Origin Tower” or later: also done.'],
    sources: [QUEST] },
  e7: { steps: [
    'Look at your quest log, Legacy of the Precursors.',
    'The quest is finished: done. “Speak to Doryani” at the Origin Tower: the boss is dead, hand it in.'],
    sources: [QUEST], unsure: 'what the log shows once a quest is finished.' },
  e8: FOURTH_TRIAL,
  asc4: FOURTH_TRIAL,
  asc3: { steps: [
    'Press P and click the middle of the tree. 6 or more Ascendancy points: done.'],
    sources: [ASC, ASCP] },
  e9: { steps: [
    'Press Ctrl+U and open that league’s tree. Points from its boss there: done.'],
    sources: [['https://conquestcapped.com/guides/path-of-exile-2/atlas-tree/', 'Atlas tree, 13 Dec']], unsure: 'how the tree looks before the first kill.' },
  e10: { steps: [
    'Travel to The Withered Willow. The Decanter of Madness can be used: done.',
    'Still closed: kill five map bosses inside the fog of a Mirror of Delirium.'],
    sources: [['https://conquestcapped.com/guides/path-of-exile-2/delirium-league-guide/', 'Delirium, 12 Dec']] },
};

/** The data page of a mark, whose field "Once completed" has the text. */
export const markPage = (page: string): Source => [`https://pathofexile2.th.gl/db/campaign/campaign_${page}`, 'Map marks, game data'];

/** What the mark on the world map reads once the place is done, in the game's words. `true`: that settles it.
    The others only show that the fight is over: the book, skull or potion from it may still lie in your bag. */
export const MARKS: Record<string, [text: string, page: string, settled?: true]> = {
  a1a: ['Back in their rightful hands.', 'g1_13_2_renlyforge', true],
  a1b: ['This wolf head seems to hold power even after the Crone is dead.', 'g1_2_carrioncrone'],
  a1c: ['The monstrosity is slain but this place is no quieter.', 'g1_11_crowbell'],
  a1d: ['Was that a man? Insects? One of the trees?', 'g1_12_kinginthemists'],
  a1e: ['Such beautiful music has been returned to the forest.', 'g1_13_1_unalute'],
  a1f: ['There is no safety in a church when such a beast lurks at the centre of it.', 'g1_15_candlemass'],
  a1g: ['Their blood is your blood. May none spill.', 'g1_8_conquerorsbloodbasin', true],
  a2a: ['…she knew the consequences…', 'g2_4_1_kabala'],
  a2b: ['…where the Third Pact was forged… +1 Charm Slot', 'g2_6_fragmentaltar', true],
  a2c: ['…she will be remembered.', 'g2_8_finalletter'],
  a2d: ['…make a legend of yourself…', 'g2_9_2_lightningshrine', true],
  a3a: ['…a shame that such a majestic creature is gone…', 'g3_3_silverback'],
  a3c: ['…should have left him to suffer…', 'g3_6_1_blackjaw'],
  a3d: ['…a good day in the jungle, indeed.', 'g3_7_ignagduk'],
  a3e: ['…a strange power, but worth the price?…', 'g3_16_bloodsacrifice', true],
  a4b: ['Monkey business solved.', 'g4_4_2_yamaboss'],
  a4c: ['…5% increased Maximum Mana', 'g4_4_1_navalireward', true],
  a4d: ['The ancestors favour you.', 'g4_4_2_tattoos', true],
  a4e: ['…even the mightiest must fall…', 'g4_1_1_blindbeast'],
  a4f: ['…won’t be eating anyone anymore…', 'g4_3_1_greatwhiteone'],
  a4g: ['Her scales weigh only truth.', 'g4_5_1goddessofjustice', true],
  a5a: ['The water flows once more.', 'g5_3_1_waterwheel'],
  a5b: ['Thrax’s reign as champion has ended.', 'g5_6_boss'],
  a5c: ['Nothing left of the man beneath the blight.', 'g5_8_2_boss'],
  a5d: ['An audience of one for Armando’s last performance.', 'g5_4_boss'],
  a6a: ['She’d see it all burn before admitting defeat.', 'g6_5_boss'],
  a6b: ['Naught is left of the Beast but the visceral stain of its last cataclysm.', 'g6_6_2_boss'],
  // Other places and bosses
  g1b: ['That gargantuan beast, could that have been human once?', 'g1_1_bloatedmiller'],
  g1c: ['Better a quick death to an arrow than to see your brothers become the undead.', 'g1_2_clearfellchest'],
  g1d: ['It is a little easier for the townsfolk huddled between the walls of Clearfell Encampment to sleep', 'g1_3_mudburrower'],
  g1f: ['The bramble is still, but the stench of the corpses remains.', 'g1_4_brambleghast'],
  'x-1-tree-of-souls': ['The Hooded One is free but corruption still lurks in these woods.', 'g1_4_treeofsouls', true],
  g1e: ['Another mind lost to the corruption. Better dead than alive in that state.', 'g1_4_oldhag'],
  'x-1-dead-courier': ['Defectors of the Count look for a new cause.', 'g1_4_deadmessenger', true],
  'b-the-rust-king': ['The metal is silent now, maybe this battlefield can finally rest.', 'g1_5_rustking', true],
  'x-1-tarnished-skeletons': ['With what life is left, they will fight by your side.', 'g1_5_rustedskeletons', true],
  'x-1-tangle-runestones': ['Attuning to the runestones confirmed more await discovery.', 'g1_6_grimtanglerune', true],
  'b-lachlann-of-endless-lament': ['Finally the family can all rest together.', 'g1_7_lachlann', true],
  'x-1-knights-sword': ['A sworn oath of loyalty undying.', 'g1_7_slainknight', true],
  'x-1-forgotten-riches': ['Even more treasure than the burial chamber. What a lucky find.', 'g1_8_goldroom', true],
  g1h: ['…another soul put to rest…', 'g1_9_trappedchest'],
  'x-1-ritual-altar': ['A sign of what might be in the treetops above.', 'g1_11_ritual', true],
  'x-1-hunting-runestones': ['The whispering of runestones has faded from the wilderness.', 'g1_11_huntinggroundsrune', true],
  'x-1-farmlands-runestones': ['A vigil of stones surround the newly uncovered rune.', 'g1_11_farmlandrune', true],
  g1l: ['If only the entire field was flattened.', 'g1_13_1_cropcircle'],
  'x-1-winter-henge': ['Those who hunt now aim where you command.', 'g1_13_1_frostwolf', true],
  g1m: ['One life for another.', 'g1_13_executioner'],
  'x-1-yseld': ['Her raging pyre is now extinguished.', 'g1_13_2_flamewraith', true],
  g1n: ['How can one follow the law when the land itself is fighting against you?', 'g1_14_hangingbody'],
  g1g: ['The druid dead but the spores remain. It must be rooted deeper.', 'g1_6_fungusbehemoth'],
  'x-1-cemetery-of-the-et-ring': ['The dead won’t miss their ring.', 'g1_7_ringchest', true],
  'b-draven-the-eternal-praetor': ['His spirit has been banished, for now.', 'g1_8_draven', true],
  'b-asinia-the-praetors-consort': ['A grave destroyed and the owner expelled. Let’s hope it stays that way.', 'g1_9_asinia', true],
  g1j: ['An incomplete magic can never stand to true power.', 'g1_11_stonehenge'],
  'x-1-blacksmith-chest': ['The slumber ends. The burden of purpose begins anew.', 'g1_13_2_blacksmithchest', true],
  g1o: ['The head of the manor may be dead but the corruption remains. Nowhere is safe.', 'g1_15_ironcount'],
  g2a: ['Only silence lurks now.', 'g2_1_rathbreaker'],
  'b-balbala-the-traitor': ['…the traitor, once bound, has now been released…', 'g2_2_balbala', true],
  g2b: ['The bell chest lay silent, its chimes unheard for ages.', 'g2_2_bellchest'],
  'x-2-impaler': ['…the Impaler will rot on a spike of her own.', 'g2_3_lim', true],
  g2c: ['…the coward fled rather than face another death…', 'g2_3_perennialking'],
  'x-2-keth-shrine': ['…untouched by mortals for centuries at the least…', 'g2_4_1_tomb', true],
  'x-2-imperilled-merchant': ['The grateful merchant knows sellswords for hire.', 'g2_4_1_merchantrescue', true],
  'x-2-emerging-arm': ['Marked by earth, to which all should return.', 'g2_4_1_runehand1', true],
  'x-2-the-lost-city-beetle': ['…now nothing but an empty shell…', 'g2_4_2_beetle', true],
  g2f: ['…treasure for the lucky, it seems…', 'g2_4_2_ambush'],
  g2g: ['…a tragic reflection of our history…', 'g2_4_3_forsakenson'],
  'x-2-guarded-sarcophagus': ['…of course it was a trap!…', 'g2_4_3_ambush', true],
  'x-2-buried-shrines-ring': ['…go with their blessing…', 'g2_4_3_offering', true],
  g2e: ['…the Lost Men will not soon forget this lesson in blood…', 'g2_5_1_bonechest'],
  'x-2-badlands-abyss': ['It is doubtful that was the only one…', 'g2_5_1_abyss', true],
  'x-2-og': ['You’ve earned the respect of his bone brutes.', 'g2_5_1_ogthemangler', true],
  g2d: ['…the rest he earned…', 'g2_5_2_ekbab'],
  'x-2-preserved-witness': ['Marked by soul, to fight those with none.', 'g2_5_2_runehand2', true],
  'x-2-valley-abyss': ['For their trespass, they have been destroyed.', 'g2_6_abyss', true],
  'x-2-valley-essence': ['What force is causing these crystals to appear?', 'g2_6_essence', true],
  'x-2-titans-treasure': ['…ancient relics forged in primordial fire…', 'g2_7_titanaugment', true],
  'x-2-the-titan-grotto-sword': ['What once shook the sky now lies quiet beneath it.', 'g2_7_titanssword', true],
  g2h: ['…proven yourself worthy…', 'g2_7_thecolossus'],
  'x-2-watchful-twins': ['…good riddance to those carrion feeders…', 'g2_8_twinbosses', true],
  'x-2-deshar-unremembered': ['His silence remains. But someone, at last, bore witness.', 'g2_8_skeleton', true],
  'x-2-warding-hand': ['Marked by oath, to protect what once lived.', 'g2_8_runehead', true],
  g2i: ['…nothing dead can be trusted now…', 'g2_9_1_vaseroom'],
  'b-tor-gul-the-defiler': ['…vile dog, violating our Honoured Dead!…', 'g2_9_2_torgul', true],
  'x-2-corpse-pit': ['His abominations wander, awaiting instruction.', 'g2_9_2_locustmaster', true],
  'x-2-tinkers-tools': ['…forgotten tools, now in better hands…', 'g2_10_1_qualitycurrency', true],
  'x-2-mawdun-quarry-cache': ['Patience is past. Only vengeance remains.', 'g2_10_1_fariduntrunk', true],
  'x-2-rashida': ['Beasts trained to lift stone seek new purpose.', 'g2_10_1_rashida', true],
  'b-rudja-the-dread-engineer': ['…one less terror in the world…', 'g2_10_2_rudja', true],
  'x-2-mawdun-mine-essence': ['These crystalline prisons are no Faridun creation.', 'g2_10_2_essence', true],
  'x-2-sealed-basin': ['We are bound by oath in sanguine writ.', 'g2_10_2_sealedvampire', true],
  'b-jamanra-the-abomination': ['…all they wanted was acceptance…', 'g2_12_perennialking', true],
  'x-2-runic-vault': ['Here, Vorana forged blades of glorious blasphemy.', 'g2_expeditionencounter', true],
  g3a: ['…chopped down a tree, did you?…', 'g3_1_rootdredge'],
  'x-3-sandswept-marsh-tree': ['…never can be sure what killed them…', 'g3_1_corpse', true],
  'x-3-sandswept-marsh-orok': ['…the Orok will be out for blood now…', 'g3_1_cannibalduo', true],
  'x-3-infested-barrens-camp': ['…well, now their silence makes sense…', 'g3_2_1_explorercamp', true],
  'x-3-ants-nest': ['The grieving knight offers his services.', 'g3_2_1_antrare', true],
  'x-3-mystic-refuge': ['Corruption severed them irrevocably from the future-past.', 'g3_expeditionencounter', true],
  'x-3-beacon-barrens': ['The beacon is lit.', 'g3_2_1_incursion', true],
  'x-3-beacon-matlan': ['The second beacon is lit.', 'g3_2_2_incursion', true],
  'x-3-beacon-jungle': ['The third beacon is lit.', 'g3_3_incursion', true],
  'x-3-beacon-crypts': ['The fourth beacon is lit.', 'g3_4_incursion', true],
  'x-3-beacon-wetlands': ['The fifth beacon is lit.', 'g3_5_incursion', true],
  'x-3-beacon-sanctum': ['…an ancient Queen calls.', 'g3_6_2_incursion', true],
  'x-3-the-matlan-waterwa-hut': ['…she won’t be speaking much now…', 'g3_2_2_shaman', true],
  'x-3-the-matlan-waterwa-corpse': ['…oh… that’s terrible…', 'g3_3_finalrest', true],
  'x-3-jungle-ruins-camp': ['…I’ll add it to my log…', 'g3_3_explorercamp', true],
  'x-3-rune-warning': ['A towering stone, threatening those who would trespass.', 'g3_3_carverrune', true],
  'x-3-rune-reprieve': ['Runes bolstered the warmth of this humble hearth.', 'g3_4_orokrune', true],
  'x-3-rune-travesty': ['The Azak’s depravity defiled this runestone.', 'g3_7_servirune', true],
  'b-xyclucian-the-chimera': ['…truly, the beast is felled? Impressive…', 'g3_5_xyclucian', true],
  'x-3-chimeral-wetlands-camp': ['…as I expected. I’ll add it to the log…', 'g3_5_deadexplorercamp', true],
  'x-3-chimeral-wetlands-bloom': ['…a lucky fool. Lucky, but foolish…', 'g3_5_flowergauntlet', true],
  'x-3-ritual-of-the-lost': ['The cultists cannot be allowed to continue.', 'g3_5_ritual', true],
  'b-zicoatl-warden-of-the-core': ['…of course it was a trap!…', 'g3_6_2_zicoatl', true],
  'x-3-jiquanis-sanctum-altar': ['…was it worth it?…', 'g3_6_2_corruptionaltar', true],
  g3b: ['…a good day in the jungle, indeed.', 'g3_7_ignagduk'],
  'x-3-parasites-lair': ['Where might such a creature have come from?', 'g3_8_parasiterare', true],
  g3c: ['…finally, silence!…', 'g3_9_mektul'],
  'x-3-molten-chests': ['…you can walk on it, if your greed outweighs your sense…', 'g3_9_inaccessiblealcoves', true],
  'b-the-queen-of-filth': ['…let’s never speak of this again…', 'g3_11_thequeenoffilth', true],
  'x-3-apex-of-filth-trader': ['…oh, well that was nice…', 'g3_11_cronevendor', true],
  'x-3-gnawing-alcove': ['Rivers run red with the cost of our waking.', 'g3_11_sealedvampire', true],
  'b-ketzuli-high-priest-of-the-sun': ['…good to put them out of their endless misery…', 'g3_12_ketzuli', true],
  'b-viper-napuatzi': ['…disappeared just before her death…', 'g3_14_vipernapuatzi', true],
  'x-3-chaos-statue': ['…a Trial of Chaos awaits.', 'g3_14_trialmasterstatue', true],
  'x-3-idols': ['…just imagine Oswald’s glee…', 'g3_14_artefacts', true],
  'x-3-undamaged-core': ['…what is the morality of using these Cores, anyway?…', 'g3_16_goliathsoulcore', true],
  'b-doryani-royal-thaumaturge': ['…we’ll see how this strange new alliance goes…', 'g3_17_doryani', true],
};
