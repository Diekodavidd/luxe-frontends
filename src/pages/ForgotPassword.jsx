import React, { useState } from 'react';
import { css } from '../dc/runtime.jsx';
import Shell, { Eng } from '../components/Shell.jsx';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Enter a valid email address.'); return; }
    setErr(''); setState('sending');
    try { await fetch('/api/auth/forgot', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); } catch (_) { /* shown as sent either way */ }
    setState('sent');
  };
  return (
    <Shell>
      <section style={css("padding:80px 5% 120px;background:#faf6ef;min-height:560px")}>
        <div style={css("max-width:520px;margin:0 auto;text-align:center")}>
          <p style={css("margin:0 0 14px;font-size:13px;letter-spacing:.32em;color:#9a7326")}>{"ACCOUNT"}</p>
          <h1 className="it eng" aria-label="Reset Your Password" style={css("margin:0 0 16px;font-size:clamp(34px,5vw,60px);line-height:1.08")}><Eng text="Reset Your Password" /></h1>
          {state !== 'sent' ? (
            <>
              <p style={css("margin:0 0 30px;font-size:18px;color:#5f4750")}>{"Enter the email on your account and we will send you a link to choose a new password."}</p>
              <form onSubmit={submit} noValidate style={css("text-align:left")}>
                <label htmlFor="fp" style={css("display:block;font-size:13px;letter-spacing:.2em;color:#9a7326;margin-bottom:8px")}>{"EMAIL"}</label>
                <input id="fp" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={css("width:100%;box-sizing:border-box;min-height:52px;padding:0 18px;border:1px solid #d8cbb9;background:#fffcf8;font:inherit;color:#3d2937")} />
                {!!err && <div role="alert" style={css("margin-top:14px;padding:12px 16px;background:#f3d9d2;color:#7a2a18;font-size:15px")}>{err}</div>}
                <button type="submit" className="pill" disabled={state === 'sending'} style={css("width:100%;margin-top:22px;background:#915F6D;color:#faf6ef;min-height:56px")}>{state === 'sending' ? 'Sending' : 'Send Reset Link'}</button>
              </form>
            </>
          ) : (
            <div role="status" style={css("margin-top:30px;padding:34px 28px;border:1px solid #d8cbb9;background:#fffcf8")}>
              <h2 className="d" style={css("margin:0 0 10px;font-size:28px;font-weight:500")}>{"Check Your Email"}</h2>
              <p style={css("margin:0;color:#5f4750")}>{"If an account exists for that address, a reset link is on its way. It can take a few minutes to arrive."}</p>
            </div>
          )}
          <p style={css("margin:34px 0 0;font-size:15px")}><Link to="/sign-in" style={css("color:#915F6D;text-decoration:underline")}>{"Back to sign in"}</Link></p>
        </div>
      </section>
    </Shell>
  );
}
