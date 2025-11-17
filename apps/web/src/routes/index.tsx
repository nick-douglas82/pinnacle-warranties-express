import { createFileRoute } from '@tanstack/react-router';
import { trpc } from '../trpc';

export const Route = createFileRoute('/')({
  component: IndexPage
});

function IndexPage() {
  const { data: users, isLoading, error } = trpc.user.list.useQuery();

  if (isLoading) {
    return (
      <section>
        <h2>Home</h2>
        <p>Loading users...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h2>Home</h2>
        <p style={{ color: 'red' }}>Error loading users: {error.message}</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Home</h2>
      <h3>Users ({users?.length || 0})</h3>
      {users && users.length > 0 ? (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map((user) => (
            <li
              key={user.id}
              style={{
                padding: '0.75rem',
                marginBottom: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                backgroundColor: '#f9f9f9'
              }}
            >
              <div style={{ fontWeight: 'bold' }}>{user.name}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>{user.email}</div>
              <div style={{ color: '#999', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                Created: {new Date(user.createdAt).toLocaleDateString()}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No users found.</p>
      )}
    </section>
  );
}
