import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMe, loginUrl } from '../api';

function Login() {
  const navigate = useNavigate();
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchMe()
      .then(() => {
        if (!cancelled) navigate('/dashboard', { replace: true });
      })
      .catch(() => {
        if (!cancelled) setCheckingSession(false);
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  if (checkingSession) return null;

  return (
    <div className="login-page">
      <h1>SAML SSO demo</h1>
      <p className="muted">Auth0 is the Identity Provider; this application is the SAML Service Provider.</p>

      <section className="card">
        <h2>SP-initiated login</h2>
        <p>Start here. The application creates an AuthnRequest and redirects you to Auth0.</p>
        <a className="button" href={loginUrl()}>Login with SSO</a>
      </section>
    </div>
  );
}

export default Login;
