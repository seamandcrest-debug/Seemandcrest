'use client';
import { useEffect, useRef } from 'react';
import { initStudio } from '../lib/studio';
import { store } from '../lib/store';

// Imperative configurator (lib/studio.js) mounted on the markup below.
// opts: { lockedStyle, initial, labTitle }
export default function Studio({ opts = {} }) {
  const optsRef = useRef(opts);
  optsRef.current = opts;

  useEffect(() => {
    const s = initStudio(
      {
        onChange: (design) => store.set({ design }),
        addToCart: (design) => store.set({ cart: [...store.get().cart, design], drawer: true }),
      },
      optsRef.current,
    );
    store.api = s;
    store.set({ design: structuredClone(optsRef.current.initial || store.get().design) });
    return () => {
      s.destroy();
      store.api = null;
    };
    // Mount once; initial design is passed into initStudio.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <section id="studio" className="lab-studio" aria-label="Varsity design lab">
        <div id="wrap">
          <div id="stage">
            <svg id="bg" viewBox="0 0 1600 900" aria-hidden="true" />
            <div id="brandc" className="glass" />
            <div id="side" className="glass" />
            <div id="jw">
              <div className="jw" id="jwi" />
              <div id="floor" />
              <div id="hots" />
            </div>
            <div id="lib" className="glass" />
            <div id="tabs" className="glass">
              <span className="pill-on" id="pill" />
            </div>
            <div id="panel" className="glass">
              <div id="pv" />
            </div>
            <div id="ctl" className="glass">
              <button type="button" id="undo">Undo</button>
              <button type="button" id="redo">Redo</button>
              <button type="button" id="view">View: Front</button>
              <button type="button" id="rnd" title="Randomize">&#10227;</button>
              <button type="button" id="reset">Reset</button>
            </div>
            <div id="price" className="glass pcard">
              <div className="big" id="tot">$ 279</div>
              <small id="brk" />
              <small>Delivery 10–14 days · live total</small>
            </div>
            <div id="cta" className="glass">
              <button type="button" className="btn" id="save">SAVE DESIGN</button>
              <button type="button" className="btn acc" id="add">ADD TO CART</button>
            </div>
            <div id="light">
              <button type="button" className="c on" data-l="">Studio</button>
              <button type="button" className="c" data-l="daylight">Daylight</button>
              <button type="button" className="c" data-l="warm">Warm</button>
            </div>
          </div>
        </div>
      </section>
      <div id="toast" className="glass">
        ✓ <span id="tm" />
      </div>
    </>
  );
}
