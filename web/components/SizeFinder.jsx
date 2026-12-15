'use client';
import { useState } from 'react';
import { SIZE_CHART } from '../lib/support';

export default function SizeFinder() {
  const [unit, setUnit] = useState('in');
  const [chest, setChest] = useState('');
  const [fit, setFit] = useState('regular');

  const inches = unit === 'cm' ? Number(chest) / 2.54 : Number(chest);
  let rec = null;
  if (inches > 0) {
    const target = inches + (fit === 'layer' ? 2 : fit === 'slim' ? -1 : 0);
    rec = SIZE_CHART.find((r) => target <= r[1]) || SIZE_CHART[SIZE_CHART.length - 1];
  }
  const tooBig = inches > SIZE_CHART[SIZE_CHART.length - 1][1] + 2;

  return (
    <div className="sf">
      <div className="sf-controls">
        <div className="sf-field">
          <label htmlFor="sf-chest">Your chest measurement ({unit})</label>
          <div className="sf-input">
            <input
              id="sf-chest"
              type="number"
              min="20"
              max="160"
              step="0.5"
              inputMode="decimal"
              placeholder={unit === 'in' ? 'e.g. 40' : 'e.g. 102'}
              value={chest}
              onChange={(e) => setChest(e.target.value)}
            />
            <div className="sf-unit" role="group" aria-label="Unit">
              {['in', 'cm'].map((u) => (
                <button key={u} type="button" className={unit === u ? 'on' : undefined} aria-pressed={unit === u} onClick={() => setUnit(u)}>{u}</button>
              ))}
            </div>
          </div>
        </div>
        <fieldset>
          <legend>How do you like it to fit?</legend>
          <div className="sf-fit">
            {[['slim', 'Close fit'], ['regular', 'Regular'], ['layer', 'Room for a hoodie']].map(([v, l]) => (
              <button key={v} type="button" className={fit === v ? 'on' : undefined} aria-pressed={fit === v} onClick={() => setFit(v)}>{l}</button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="sf-result" aria-live="polite">
        {rec ? (
          <>
            <span>Recommended size</span>
            <strong>{rec[0]}</strong>
            <p>
              {tooBig
                ? 'Your measurement is above our largest standard size — choose made-to-measure in the design lab and we will cut it to fit.'
                : `Fits a chest up to ${rec[1]}" (${Math.round(rec[1] * 2.54)} cm). Body length ${rec[4]}", sleeve ${rec[3]}".`}
            </p>
          </>
        ) : (
          <p>Enter your chest measurement to see your size.</p>
        )}
      </div>
    </div>
  );
}
