import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

interface Item {
  id: number;
  title: string;
  description?: string;
  location?: string;
  type: 'lost' | 'found';
  status: string;
  images?: { id: number; image_url: string }[];
}

function SearchItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [type, setType] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.get('/items', {
        params: {
          type: type || undefined,
          name: name || undefined,
          location: location || undefined,
        },
      });
      setItems(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchItems();
  };

  return (
    <main>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>🔍 Search Items</h1>
        <button type="button" onClick={() => navigate(-1)} style={{ width: 'auto', background: '#6b7280' }}>
          ← Back
        </button>
      </div>
      <form onSubmit={handleSearch} className="filters">
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="lost">Lost Items</option>
          <option value="found">Found Items</option>
        </select>
        <input
          placeholder="Search by item name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Search by location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button type="submit" style={{ minWidth: '150px' }}>🔎 Search</button>
      </form>
      {loading && <p style={{ textAlign: 'center', color: '#6b7280' }}>Loading items...</p>}
      {error && <div className="error">{error}</div>}
      <ul className="item-list">
        {items.map((item) => (
          <li key={item.id} className="item-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
              <h3 style={{ margin: 0 }}>{item.title}</h3>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                borderRadius: '20px', 
                fontSize: '0.75rem', 
                fontWeight: '600',
                background: item.type === 'lost' ? '#fee2e2' : '#d1fae5',
                color: item.type === 'lost' ? '#dc2626' : '#065f46'
              }}>
                {item.type.toUpperCase()}
              </span>
            </div>
            {item.images && item.images.length > 0 && (
              <img
                src={`${import.meta.env.VITE_API_URL}${item.images[0].image_url}`}
                alt={item.title}
              />
            )}
            {item.description && <p style={{ marginTop: '1rem' }}>{item.description}</p>}
            <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
              <strong>Location:</strong> {item.location || 'Not specified'}
            </p>
            <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
              <strong>Status:</strong> <span style={{ textTransform: 'capitalize' }}>{item.status}</span>
            </p>
          </li>
        ))}
        {!loading && !error && items.length === 0 && (
          <p style={{ textAlign: 'center', color: '#6b7280', gridColumn: '1 / -1', padding: '3rem' }}>
            No items found. Try adjusting your search filters.
          </p>
        )}
      </ul>
    </main>
  );
}

export default SearchItemsPage;
