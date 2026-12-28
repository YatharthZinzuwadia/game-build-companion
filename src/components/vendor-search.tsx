'use client';
// Makes the text to paste into the search box of a vendor or stash tab.
import { useState } from 'react';
import { MAX_LENGTH, PARTS, READY, SEARCH_SOURCES, searchString } from '@/lib/vendor-search';
import { SourceLine } from './ui';

function CopyButton({ text, main }: { text: string; main?: boolean }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 1800);
  };
  return <button className={`copy ${main ? 'go' : ''}`} onClick={copy} disabled={!text}><span aria-live="polite">{{ idle: 'Copy', copied: 'Copied', failed: 'Select it by hand' }[state]}</span></button>;
}

export function VendorSearch() {
  const [ids, setIds] = useState<string[]>(['move', 'life', 'fire', 'cold', 'light']);
  const [every, setEvery] = useState(false);
  const [corrupted, setCorrupted] = useState(true);
  const text = searchString(ids, every, corrupted);
  const flip = (id: string) => setIds((all) => (all.includes(id) ? all.filter((x) => x !== id) : [...all, id]));
  return (
    <>
      <section className="card">
        <header><h2>Ready for your weapon</h2></header>
        <p className="muted">Use the one for the weapon you hold. Paste it at every vendor you pass.</p>
        <ul className="ready">
          {READY.map(({ name, finds, text: ready }) => (
            <li key={name}><div><b>{name}</b><p className="muted small">{finds}.</p><code>{ready}</code></div><CopyButton text={ready} /></li>
          ))}
        </ul>
      </section>
      <section className="card after">
        <header><h2>Make your own</h2></header>
        <div className="parts">
          {Object.entries(PARTS).map(([title, parts]) => (
            <fieldset key={title}>
              <legend>{title}</legend>
              {parts.map(({ id, label }) => <label key={id}><input type="checkbox" checked={ids.includes(id)} onChange={() => flip(id)} />{label}</label>)}
            </fieldset>
          ))}
        </div>
        <div className="run-filters">
          <button className="switch" aria-pressed={every} onClick={() => setEvery(!every)}>Item needs all of them</button>
          <button className="switch" aria-pressed={!corrupted} onClick={() => setCorrupted(!corrupted)}>Hide corrupted</button>
        </div>
        <div className="result">
          <output><code>{text || 'Tick what you are looking for.'}</code></output>
          <CopyButton text={text} main />
        </div>
        <p className={text.length > MAX_LENGTH ? 'bad' : 'muted small'}>{text.length} of {MAX_LENGTH} characters{text.length > MAX_LENGTH && '. The game cuts off the rest, so untick something'}.</p>
      </section>
      <p className="muted small">The texts follow the linked guides. They have not been tried in the game by us. They need the game in English.</p>
      <SourceLine sources={SEARCH_SOURCES} />
    </>
  );
}
