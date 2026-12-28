'use client';
// Profiles, the characters in the open one, and backups as a code, a link or a file.
import Link from 'next/link';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { cleanName, fromCode, profileNames, toCode } from '@/lib/profiles';
import { ANY_CHARACTER, parseProgress, type Progress } from '@/lib/progress';
import { addProfile, adoptProgress, currentProgress, exportProgress, removeCharacter, removeProfile, renameProfile, switchProfile, useProfiles, useProgress } from '@/lib/progress-store';
import { tabHref } from '@/lib/tabs';
import type { BuildSummary } from '@/lib/types';
import { ROUTES } from '@/lib/routes';

const BLOCKED = 'This browser does not let the site save anything, so nothing changed.';

function download() {
  const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: 'poe2-progress.json' });
  link.click();
  URL.revokeObjectURL(url);
}

/** Removing takes two presses of the same button. */
function RemoveButton({ label, onRemove }: { label: string; onRemove: () => void }) {
  const [sure, setSure] = useState(false);
  return <button onClick={() => (sure ? onRemove() : setSure(true))} onBlur={() => setSure(false)}>{sure ? `Press again: ${label.toLowerCase()}` : label}</button>;
}

/** "Duelist level 24, Monk level 3": what a backup holds. */
const describe = ({ characters }: Progress, builds: BuildSummary[]) => Object.entries(characters).map(([id, { level, checks }]) => {
  const build = builds.find((b) => b.id === id);
  return `${build ? `${build.cls} level ${level}` : 'campaign checklist'}, ${Object.keys(checks).length} ticks`;
}).join('; ') || 'nothing yet';

export function ProgressManager({ builds }: { builds: BuildSummary[] }) {
  const { characters } = useProgress();
  const [message, setMessage] = useState('');
  // A backup that was read but not taken in yet.
  const [found, setFound] = useState<Progress | null>(null);
  const [typed, setTyped] = useState('');

  const look = (progress: Progress | null) => {
    setFound(progress);
    setMessage(progress ? '' : 'That is not a progress backup. Nothing changed.');
  };
  // A shared link carries the code behind the #, which browsers never send to the server.
  useEffect(() => {
    if (!location.hash.startsWith('#code=')) return;
    fromCode(location.hash).then(look);
    history.replaceState(null, '', location.pathname);
  }, []);

  const copy = async (kind: 'code' | 'link') => {
    const code = await toCode(currentProgress());
    try {
      await navigator.clipboard.writeText(kind === 'code' ? code : `${location.origin}${ROUTES.progress}#code=${code}`);
      setMessage(kind === 'code' ? 'Backup code copied. Keep it in a note, or paste it here on another device.' : 'Link copied. Opening it anywhere loads this progress.');
    } catch {
      setTyped(code);
      setMessage('The browser did not allow copying. Your code is in the box below.');
    }
  };
  const readFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    let progress: Progress | null = null;
    try { progress = parseProgress(JSON.parse(await file.text())); } catch {}
    look(progress);
    input.value = ''; // Lets the same file be picked again.
  };
  const readTyped = async (e: FormEvent) => {
    e.preventDefault();
    look(await fromCode(typed));
  };
  const take = () => {
    setMessage(adoptProgress(found!, 'Backup') ? 'Backup loaded.' : BLOCKED);
    setFound(null);
    setTyped('');
  };

  const rows = Object.entries(characters);
  return (
    <div className="progress-page">
      {found && (
        <div className="card hot" role="alert">
          <header><h2>Load this backup?</h2></header>
          <p>It holds: {describe(found, builds)}.</p>
          <p className="muted">{rows.length ? 'It opens as a new profile. What you have now stays in its own profile.' : 'Nothing is saved in this browser yet, so nothing gets lost.'}</p>
          <div className="bar"><button className="go" onClick={take}>Load it</button><button onClick={() => setFound(null)}>Leave it</button></div>
        </div>
      )}
      <Profiles onMessage={setMessage} />
      <section className="card">
        <header><h2>Characters</h2></header>
        {rows.length === 0 && <p className="muted">Nothing saved yet. Open a build and set your level.</p>}
        {rows.map(([id, c]) => {
          const build = builds.find((b) => b.id === id);
          const ticks = Object.keys(c.checks).length;
          return (
            <div className="character" key={id}>
              <div>
                {build ? <Link href={tabHref(build.slug, 'now')}>{build.cls} · {build.name}</Link>
                  : id === ANY_CHARACTER ? <Link href={ROUTES.campaign}>Campaign checklist</Link> : <span>{id}</span>}
                <div className="muted small">{build && `Level ${c.level} · `}{ticks} tick{ticks !== 1 && 's'}</div>
              </div>
              <RemoveButton label="Reset" onRemove={() => removeCharacter(id)} />
            </div>
          );
        })}
      </section>
      <section className="card">
        <header><h2>Backup of this profile</h2></header>
        <p className="muted">Clearing your browser data deletes your ticks. Copy the code first.</p>
        <div className="bar">
          <button className="go" onClick={() => copy('code')} disabled={!rows.length}>Copy backup code</button>
          <button onClick={() => copy('link')} disabled={!rows.length}>Copy link</button>
          <button onClick={download} disabled={!rows.length}>Download file</button>
        </div>
        <form className="bar" onSubmit={readTyped}>
          <input type="text" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Paste a code or link" aria-label="Backup code or link" autoComplete="off" spellCheck={false} />
          <button disabled={!typed.trim()}>Load</button>
          <label className="file">Load a file<input type="file" accept="application/json,.json" onChange={readFile} /></label>
        </form>
        <p role="status">{message}</p>
      </section>
    </div>
  );
}

function Profiles({ onMessage }: { onMessage: (text: string) => void }) {
  const profiles = useProfiles();
  // Which name is being typed: that of a new profile, or a new one for the open profile.
  const [naming, setNaming] = useState<'new' | 'rename' | null>(null);
  const [name, setName] = useState('');
  const start = (kind: 'new' | 'rename') => { setNaming(kind); setName(kind === 'rename' ? profiles.active : ''); };
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!cleanName(name)) return;
    onMessage((naming === 'new' ? addProfile(name) : renameProfile(name)) ? '' : BLOCKED);
    setNaming(null);
  };
  return (
    <section className="card">
      <header><h2>Profiles</h2></header>
      <p className="muted">Playing two characters of the same class, or sharing this computer? Give each its own profile.</p>
      <div className="seg" role="group" aria-label="Profile">
        {/* In a fixed order, so that a profile does not move when it opens. */}
        {profileNames(profiles).sort((a, b) => a.localeCompare(b)).map((id) => <button key={id} aria-pressed={id === profiles.active} onClick={() => onMessage(switchProfile(id) ? '' : BLOCKED)}>{id}</button>)}
      </div>
      {naming ? (
        <form className="bar after" onSubmit={save}>
          <input type="text" autoFocus value={name} maxLength={24} onChange={(e) => setName(e.target.value)} aria-label="Profile name" placeholder="Solo Duelist" />
          <button className="go" disabled={!cleanName(name)}>{naming === 'new' ? 'Create' : 'Rename'}</button>
          <button type="button" onClick={() => setNaming(null)}>Cancel</button>
        </form>
      ) : (
        <div className="bar after">
          <button onClick={() => start('new')}>New profile</button>
          <button onClick={() => start('rename')}>Rename {profiles.active}</button>
          {Object.keys(profiles.others).map((id) => <RemoveButton key={id} label={`Delete ${id}`} onRemove={() => removeProfile(id)} />)}
        </div>
      )}
    </section>
  );
}
