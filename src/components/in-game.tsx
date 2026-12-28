'use client';
// Download of the guide for the game's own Build Planner, with the steps to load it.
import { plannerHref } from '@/lib/tabs';
import { useBuild } from './build-context';
import { SourceLink } from './ui';

export function InGame() {
  const { build } = useBuild();
  return (
    <div className="card wide" id="in-game">
      <header><h2>See this guide inside the game</h2><span className="badge new">NEW</span></header>
      <p className="muted before">The game&rsquo;s own Build Planner lights up your next passives and shows the gems and gear for your level. PC only.</p>
      <ol className="steps">
        <li><a className="button go" href={plannerHref(build.slug)} download={`${build.slug}.build`}>Download the build file</a></li>
        <li>Move it to <b>Documents\My Games\Path of Exile 2\BuildPlanner</b>. Make that folder if it is not there.</li>
        <li>In the game, press <kbd>P</kbd> for the passive tree and pick the build at the top left.</li>
      </ol>
      <p className="muted small after">We have not tried this file in the game yet, so trust this page if the two differ. Gems that hold other gems, such as Blasphemy, are not in it, because the game can&rsquo;t read them yet.</p>
    </div>
  );
}

/** A loot filter is set up once and helps from the first area on. Steps and strictness are the filter author's own. */
export function LootFilter() {
  return (
    <div className="card wide">
      <header><h2>Hide the junk: set up a loot filter</h2></header>
      <p className="muted before">A loot filter hides items you don&rsquo;t need and marks the good ones. You do this once.</p>
      <ol className="steps">
        <li>Open <a href="https://www.pathofexile.com/account/view-profile/NeverSink-3349/item-filters" target="_blank" rel="noopener">NeverSink&rsquo;s filters</a>, sign in and choose Path of Exile 2.</li>
        <li>Follow the one called <b>Semi-Strict</b>. It updates itself.</li>
        <li>Restart the game. Pick it under Options, Game, Filters.</li>
      </ol>
      <p className="muted small after">Follow the <b>Strict</b> one instead when you reach maps. Never use Very Strict while you level. <SourceLink source={['https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2', 'The author’s guide']} /> <SourceLink source={['https://outputlag.com/guides/path-of-exile-2-loot-filter-filterblade-setup/', 'Loot filter guide, 16 Dec']} /></p>
    </div>
  );
}
