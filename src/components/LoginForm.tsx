import { useState, type FormEvent } from 'react';
import Captcha, { makeChallenge } from './Captcha';
import { validateDemo } from '../utils/loginValidation';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState('vk');
  const [user, setUser] = useState('vk');
  const [password, setPassword] = useState('1779');
  const [answer, setAnswer] = useState('');
  const [challenge, setChallenge] = useState(makeChallenge);
  const [notice, setNotice] = useState('');
  function submit(event: FormEvent) {
    event.preventDefault();
    const error = validateDemo(code, user, password, answer, challenge);
    if (error) {
      setNotice(error);
      return;
    }
    login();
    navigate('/dashboard', { replace: true });
  }
  function refresh() { setChallenge(makeChallenge()); setAnswer(''); setNotice(''); }
  return <form className="login-form" onSubmit={submit}>
    <h1>Branch All Level Login</h1>
    <div className="login-credentials">
      <input aria-label="Code" placeholder="Code" value={code} onChange={e => setCode(e.target.value)} />
      <input aria-label="User ID" placeholder="User ID" value={user} onChange={e => setUser(e.target.value)} />
      <input aria-label="Password" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
    </div>
    <select aria-label="Financial year" defaultValue="CAPSFO-2026">{[2025,2026,2027].map(year => <option key={year}>CAPSFO-{year}</option>)}</select>
    <Captcha value={challenge} refresh={refresh}/>
    <input aria-label="Demo code" placeholder="Enter the text shown above" value={answer} onChange={e => setAnswer(e.target.value)} />
    <button className="sign-in" type="submit">Sign in</button>
    <div className="links"><button type="button" onClick={() => setNotice('Change Password is not implemented in this demo.')}>Change Password</button><span> | </span><button type="button" onClick={() => setNotice('Forgot Password is not implemented in this demo.')}>Forgot Password</button></div>
    {notice && <p role="status" className="notice">{notice}</p>}
  </form>;
}
