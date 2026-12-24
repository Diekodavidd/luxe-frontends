import React, { useEffect, useMemo, useState } from 'react';
import { A } from '../dc/runtime.jsx';
import { adminApi, adminUpload } from '../lib/api.js';
import { loadStats, navBadges } from '../lib/adminData.js';
import { categoryLabel } from '../lib/cart.js';
import styles from './AdminProducts.css?raw';

/* Admin: add and edit the shop catalogue (jewelry and the leather collection). Written by hand, not generated. */

const COLLECTIONS = [['jewelry', 'Jewelry'], ['leather', 'Leather Collection'], ['accessories', 'Accessories']];
const CATEGORIES = { jewelry: ['necklaces', 'bracelets', 'rings', 'dog-tags'], leather: ['luggage-tags', 'keychains'] };
const GLYPHS = [['necklace', 'Necklace'], ['bracelet', 'Bracelet'], ['luggagetag', 'Luggage tag'], ['keychain', 'Keychain / small tag'], ['dogtag', 'Dog tag (rounded)'], ['bone', 'Bone dog tag'], ['bar', 'Bar necklace'], ['cross', 'Cross pendant'], ['sidecross', 'Sideways cross'], ['ring', 'Ring']];
const blank = () => ({ _id: '', name: '', collection: 'jewelry', category: 'necklaces', glyph: 'necklace', price: '', description: '', finishes: '', specs: [{ label: '', value: '' }], images: [], active: false, sort: 0 });
const toForm = (p) => ({ _id: p._id, name: p.name, collection: p.group || 'jewelry', category: p.category || '', glyph: p.glyph || 'bracelet', price: String(p.price ?? ''), description: p.description || '', finishes: (p.finishes || []).join(', '), specs: p.specs && p.specs.length ? p.specs.map((s) => ({ label: s.label, value: s.value })) : [{ label: '', value: '' }], images: p.images || [], active: !!p.active, sort: p.sort || 0 });

export default function AdminProducts() {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(blank());
  const [stats, setStats] = useState(null);
  const [msg, setMsg] = useState({ t: '', k: '' });
  const [busy, setBusy] = useState(false);

  const load = () => adminApi('/products').then(setItems).catch((e) => { setItems([]); setMsg({ t: e.message, k: 'er' }); });
  useEffect(() => { load(); loadStats().then(setStats); }, []);
  const nb = navBadges(stats);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const cats = useMemo(() => Array.from(new Set([...(CATEGORIES[form.collection] || []), form.category].filter(Boolean))), [form.collection, form.category]);

  const save = async () => {
    if (!form.name.trim()) return setMsg({ t: 'Give the product a name.', k: 'er' });
    if (!(Number(form.price) >= 0) || form.price === '') return setMsg({ t: 'Enter a price (it can be changed any time).', k: 'er' });
    const body = {
      name: form.name.trim(), group: form.collection, category: form.category, glyph: form.glyph, price: Number(form.price),
      description: form.description.trim(), finishes: form.finishes.split(',').map((x) => x.trim()).filter(Boolean),
      specs: form.specs.filter((s) => s.label.trim() && s.value.trim()), images: form.images, active: form.active, sort: Number(form.sort) || 0,
    };
    setBusy(true); setMsg({ t: '', k: '' });
    try {
      const saved = form._id ? await adminApi('/products/' + form._id, { method: 'PATCH', body }) : await adminApi('/products', { method: 'POST', body });
      await load(); setForm(toForm(saved)); setMsg({ t: 'Saved.', k: 'ok' });
    } catch (e) { setMsg({ t: e.message, k: 'er' }); } finally { setBusy(false); }
  };
  const remove = async () => {
    if (!form._id || !window.confirm('Delete this product? Old orders keep their own copy of the details.')) return;
    try { await adminApi('/products/' + form._id, { method: 'DELETE' }); await load(); setForm(blank()); setMsg({ t: 'Deleted.', k: 'ok' }); } catch (e) { setMsg({ t: e.message, k: 'er' }); }
  };
  const addImage = async (e) => {
    const file = e.target.files && e.target.files[0]; e.target.value = '';
    if (!file) return;
    setBusy(true);
    try { const r = await adminUpload(file, 'products'); setForm((f) => ({ ...f, images: [...f.images, { url: r.url, publicId: r.publicId, finish: '' }] })); setMsg({ t: 'Photo added. Press Save to keep it.', k: 'ok' }); }
    catch (err) { setMsg({ t: err.message, k: 'er' }); } finally { setBusy(false); }
  };
  const signOut = () => { try { localStorage.removeItem('lg_admin'); localStorage.removeItem('lg_admin_token'); } catch { /* ignore */ } };

  return (
    <>
      <style>{styles}</style>
      <div className="ad">
        <aside className="sb">
          <A href="AdminDash.dc.html" className="lgo cr" aria-label="Luxe Gatherings admin"></A>
          <div className="cap">MANAGE</div>
          <A className="nv" href="AdminDash.dc.html"><i>◈</i>Overview</A>
          <A className="nv" href="AdminOrders.dc.html"><i>✦</i>Orders<span className="bg">{nb[0]}</span></A>
          <A className="nv" href="AdminEngraving.dc.html"><i>❖</i>Live engraving<span className="bg">{nb[1]}</span></A>
          <A className="nv" href="AdminChampagne.dc.html"><i>◇</i>Champagne cart<span className="bg">{nb[2]}</span></A>
          <A className="nv" href="AdminEnquiries.dc.html"><i>✉</i>Enquiries<span className="bg">{nb[3]}</span></A>
          <A className="nv on" href="AdminProducts.dc.html"><i>◆</i>Products</A>
          <div className="ft">
            <A className="nv" href="Main.dc.html"><i>↗</i>View website</A>
            <A className="nv" href="AdminLogin.dc.html" onClick={signOut}><i>⎋</i>Sign out</A>
          </div>
        </aside>
        <main className="mx">
          <header className="tb">
            <div><h1>Products</h1><p>Add pieces to the catalogue and confirm their finishes and measurements before switching them on.</p></div>
            <button type="button" className="btn g" onClick={() => { setForm(blank()); setMsg({ t: '', k: '' }); }}>+ New product</button>
          </header>
          <div className="pr-grid">
            <div className="pr-list">
              {items === null && <p>Loading…</p>}
              {items && !items.length && <p>No products yet. Add your first piece with “New product”.</p>}
              {(items || []).map((p) => (
                <button key={p._id} type="button" className={'pr-row' + (form._id === p._id ? ' on' : '') + (p.active ? '' : ' pr-off')} onClick={() => { setForm(toForm(p)); setMsg({ t: '', k: '' }); }}>
                  <span className="pr-th" style={p.images && p.images[0] ? { backgroundImage: `url(${p.images[0].url})` } : undefined}>{p.images && p.images[0] ? '' : '◆'}</span>
                  <span><b>{p.name}</b><small>{categoryLabel(p.category)} · ${Number(p.price).toFixed(2)} · {p.active ? 'Live' : 'Hidden'}</small></span>
                </button>
              ))}
            </div>
            <section className="card">
              <h2 className="d" style={{ margin: '0 0 16px', fontSize: 26 }}>{form._id ? 'Edit product' : 'New product'}</h2>
              <div className="pr-f">
                <div className="full"><label className="lb" htmlFor="pn">NAME</label><input id="pn" className="in" value={form.name} onChange={set('name')} /></div>
                <div><label className="lb" htmlFor="pc">COLLECTION</label>
                  <select id="pc" className="in" value={form.collection} onChange={(e) => setForm((f) => ({ ...f, collection: e.target.value, category: (CATEGORIES[e.target.value] || [''])[0] }))}>{COLLECTIONS.map(([id, l]) => <option key={id} value={id}>{l}</option>)}</select></div>
                <div><label className="lb" htmlFor="pk">CATEGORY</label>
                  <select id="pk" className="in" value={form.category} onChange={set('category')}>{cats.map((c) => <option key={c} value={c}>{categoryLabel(c)}</option>)}</select></div>
                <div><label className="lb" htmlFor="pp">PRICE (USD)</label><input id="pp" className="in" inputMode="decimal" value={form.price} onChange={set('price')} /></div>
                <div><label className="lb" htmlFor="pg">PREVIEW SHAPE</label>
                  <select id="pg" className="in" value={form.glyph} onChange={set('glyph')}>{GLYPHS.map(([id, l]) => <option key={id} value={id}>{l}</option>)}</select></div>
                <div className="full"><label className="lb" htmlFor="pd">DESCRIPTION</label><textarea id="pd" className="in" rows="2" style={{ padding: 12 }} value={form.description} onChange={set('description')} /></div>
                <div className="full"><label className="lb" htmlFor="pf">FINISHES (COMMA SEPARATED, E.G. GOLD, SILVER)</label><input id="pf" className="in" value={form.finishes} onChange={set('finishes')} /></div>
                <div className="full">
                  <div className="lb">MEASUREMENTS THAT APPLY</div>
                  {form.specs.map((s, i) => (
                    <div className="pr-sp" key={i}>
                      <input className="in" placeholder="e.g. Chain length" value={s.label} onChange={(e) => setForm((f) => ({ ...f, specs: f.specs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) }))} />
                      <input className="in" placeholder="e.g. 18 in" value={s.value} onChange={(e) => setForm((f) => ({ ...f, specs: f.specs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)) }))} />
                      <button type="button" className="ch" onClick={() => setForm((f) => ({ ...f, specs: f.specs.length > 1 ? f.specs.filter((_, j) => j !== i) : [{ label: '', value: '' }] }))}>Remove</button>
                    </div>
                  ))}
                  <button type="button" className="ch" onClick={() => setForm((f) => ({ ...f, specs: [...f.specs, { label: '', value: '' }] }))}>+ Add measurement</button>
                </div>
                <div className="full">
                  <div className="lb">PHOTOS (UPLOADED TO CLOUDINARY)</div>
                  <div className="pr-img">{form.images.map((im, i) => (<div key={im.url}><img src={im.url} alt="" /><select aria-label="Finish this photo shows" value={im.finish || ''} onChange={(e) => setForm((f) => ({ ...f, images: f.images.map((x, j) => (j === i ? { ...x, finish: e.target.value } : x)) }))}><option value="">Any finish</option>{form.finishes.split(',').map((x) => x.trim()).filter(Boolean).map((x) => <option key={x} value={x}>{x}</option>)}</select><button type="button" aria-label="Remove photo" onClick={() => setForm((f) => ({ ...f, images: f.images.filter((_, j) => j !== i) }))}>×</button></div>))}</div>
                  <input type="file" accept="image/*" onChange={addImage} />
                </div>
                <div><label className="lb" htmlFor="ps">SORT ORDER</label><input id="ps" className="in" inputMode="numeric" value={form.sort} onChange={set('sort')} /></div>
                <div style={{ display: 'flex', alignItems: 'end', paddingBottom: 12 }}><label style={{ display: 'flex', gap: 10, alignItems: 'center' }}><input type="checkbox" checked={form.active} onChange={set('active')} /> Show in the shop</label></div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                <button type="button" className="btn g" disabled={busy} onClick={save}>{busy ? 'Working…' : 'Save product'}</button>
                {!!form._id && <button type="button" className="ch" onClick={remove}>Delete</button>}
              </div>
              {!!msg.t && <p className={'pr-msg ' + msg.k} role="status">{msg.t}</p>}
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
