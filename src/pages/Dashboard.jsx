import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMe, logout } from '../api';

const DUMMY_ROWS = [
  { id: 1, name: 'Ada Lovelace', role: 'Administrator', status: 'Active' },
  { id: 2, name: 'Grace Hopper', role: 'Engineer', status: 'Active' },
  { id: 3, name: 'Alan Turing', role: 'Analyst', status: 'Invited' },
  { id: 4, name: 'Katherine Johnson', role: 'Manager', status: 'Suspended' },
];

function Dashboard() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMe()
      .then(({ flow, user }) => setSession({ flow, user }))
      .catch(() => navigate('/', { replace: true }))
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  if (loading) return <p>Loading your SAML identity…</p>;
  if (!session) return null;

  const { flow, user } = session;

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">
            Logged in as: {user.email || user.nameId} ({flow} login)
          </p>
        </div>
        <button type="button" onClick={handleLogout}>End local session</button>
      </header>

      <section className="card">
        <h2>Team members</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_ROWS.map((row) => (
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>{row.role}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Claims received from the SAML assertion</h2>
        <pre>{JSON.stringify(user, null, 2)}</pre>
      </section>
    </div>
  );
}

export default Dashboard;
