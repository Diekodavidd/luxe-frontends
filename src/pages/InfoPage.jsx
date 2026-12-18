import React, { useState } from 'react';
import { css } from '../dc/runtime.jsx';
import Shell, { Eng } from '../components/Shell.jsx';
import { PAGES } from '../data/info.js';

export default function InfoPage({ kind }) {
  const p = PAGES[kind];
  const [open, setOpen] = useState('0-0');
  return (
    <Shell>
      <section className="pgs" style={css("padding:70px 0 20px;background:#faf6ef")}>
        <div style={css("padding:0 5%;max-width:900px;margin:0 auto;text-align:center")}>
          <p style={css("margin:0 0 14px;font-size:13px;letter-spacing:.32em;color:#9a7326")}>{p.label}</p>
          <h1 className="it eng" aria-label={p.title} style={css("margin:0 0 18px;font-size:clamp(36px,5.4vw,72px);line-height:1.06")}><Eng text={p.title} /></h1>
          <p style={css("margin:0 auto;max-width:560px;font-size:19px;color:#5f4750")}>{p.intro}</p>
        </div>
      </section>
      <section style={css("padding:40px 5% 100px;background:#faf6ef")}>
        <div style={css("max-width:820px;margin:0 auto")}>
          {p.groups && p.groups.map(([g, items], gi) => (
            <div key={gi} style={css("margin:0 0 54px")}>
              <h2 className="d" style={css("margin:0 0 18px;font-size:clamp(26px,3vw,38px);font-weight:500")}>{g}</h2>
              {items.map(([q, a], i) => {
                const id = gi + '-' + i; const on = open === id;
                return (
                  <div key={id} className={on ? 'fq open' : 'fq'}>
                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? '' : id)}><span>{q}</span><span className="pm" aria-hidden="true">+</span></button>
                    <div className="bd2"><div><p>{a}</p></div></div>
                  </div>
                );
              })}
            </div>
          ))}
          {p.sections && p.sections.map(([h, b], i) => (
            <div key={i} style={css("margin:0 0 34px")}>
              <h2 className="d" style={css("margin:0 0 10px;font-size:clamp(24px,2.6vw,32px);font-weight:500")}>{h}</h2>
              <p style={css("margin:0;color:#5f4750;max-width:720px")}>{b}</p>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
