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
};
