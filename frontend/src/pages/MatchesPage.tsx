import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';

interface Item {
  id: number;
  title: string;
  description?: string;
  location?: string;
  type: 'lost' | 'found';
  images?: { id: number; image_url: string }[];
}

interface MatchResult {
  item_id: number;
  score: number;
}

function MatchesPage() {
  const [lostItems, setLostItems] = useState<Item[]>([]);
  const [selectedLostId, setSelectedLostId] = useState<number | ''>('');
  const [matches, setMatches] = useState<(MatchResult & { item: Item | null })[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadLostItems = async () => {
      try {
        const res = await axiosClient.get<Item[]>('/items', { params: { type: 'lost' } });
        setLostItems(res.data);
      } catch (err: any) {
        setError(err.response?.data?.detail ?? 'Failed to load lost items');
      }
    };
    loadLostItems();
  }, []);

  const fetchMatches = async () => {
    if (!selectedLostId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.get<MatchResult[]>(`/items/matches/${selectedLostId}`);

      // For each match, fetch full found item details (including images)
      const enriched = await Promise.all(
        res.data.map(async (m) => {
          try {
            const itemRes = await axiosClient.get<Item>(`/items/${m.item_id}`);
            return { ...m, item: itemRes.data };
          } catch {
            return { ...m, item: null };
          }
        }),
      );

      setMatches(enriched);
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Failed to load matches');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>🔍 Find Matches</h1>
        <button type="button" onClick={() => navigate(-1)} style={{ width: 'auto', background: '#6b7280' }}>
          ← Back
        </button>
      </div>
      <p style={{ color: '#6b7280', marginBottom: '2rem', textAlign: 'center' }}>
        Select a lost item to see similar found items based on AI image matching.
      </p>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', marginBottom: '2rem' }}>
        <label style={{ display: 'block', marginBottom: '1rem' }}>
          <strong>Select Lost Item:</strong>
          <select
            value={selectedLostId}
            onChange={(e) => setSelectedLostId(e.target.value ? Number(e.target.value) : '')}
            style={{ marginTop: '0.5rem' }}
          >
            <option value="">-- Choose a lost item --</option>
            {lostItems.map((item) => (
              <option key={item.id} value={item.id}>
                #{item.id} - {item.title}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={fetchMatches} disabled={!selectedLostId || loading} style={{ width: 'auto', minWidth: '200px' }}>
          {loading ? '🔄 Searching...' : '🔍 Find Matches'}
        </button>
      </div>
      {loading && <p style={{ textAlign: 'center', color: '#6b7280' }}>Analyzing images with AI...</p>}
      {error && <div className="error">{error}</div>}
      <ul className="item-list">
        {matches.map((m) => (
          <li key={m.item_id} className="item-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>Found Item #{m.item_id}</h3>
              <span className="match-score">
                {(m.score * 100).toFixed(1)}% Match
              </span>
            </div>
            {m.item ? (
              <>
                {m.item.images && m.item.images.length > 0 && (
                  <img
                    src={`${import.meta.env.VITE_API_URL}${m.item.images[0].image_url}`}
                    alt={m.item.title}
                  />
                )}
                <h4 style={{ marginTop: '1rem', color: '#1f2937' }}>{m.item.title}</h4>
                {m.item.description && <p style={{ color: '#6b7280' }}>{m.item.description}</p>}
                <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                  <strong>Location:</strong> {m.item.location || 'Not specified'}
                </p>
              </>
            ) : (
              <p style={{ color: '#6b7280' }}>Details not available for this item.</p>
            )}
          </li>
        ))}
        {!loading && !error && matches.length === 0 && selectedLostId && (
          <p style={{ textAlign: 'center', color: '#6b7280', gridColumn: '1 / -1', padding: '3rem' }}>
            No matches found. Try posting more found items or adjust the image quality.
          </p>
        )}
      </ul>
    </main>
  );
}

export default MatchesPage;
