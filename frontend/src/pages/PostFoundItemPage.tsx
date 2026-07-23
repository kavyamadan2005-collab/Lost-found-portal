import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

function PostFoundItemPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [dateReported, setDateReported] = useState('');
  const [images, setImages] = useState<FileList | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setImages(files);
    
    if (files) {
      const previews: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          previews.push(reader.result as string);
          if (previews.length === files.length) {
            setImagePreviews(previews);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setIsSuccess(false);
    setLoading(true);
    
    const form = new FormData();
    form.append('title', title);
    form.append('description', description);
    form.append('location', location);
    if (dateReported) form.append('date_reported', dateReported);
    if (images) {
      Array.from(images).forEach((file) => form.append('images', file));
    }
    
    try {
      await axiosClient.post('/items/found', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('✅ Found item posted successfully!');
      setIsSuccess(true);
      setTimeout(() => navigate('/home'), 2000);
    } catch (err: any) {
      setMessage(err.response?.data?.detail ?? '❌ Failed to post found item');
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>🎉 Post Found Item</h1>
        <button type="button" onClick={() => navigate(-1)} style={{ width: 'auto', background: '#6b7280' }}>
          ← Back
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Item Title *</label>
          <input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="e.g., Black Laptop, Blue Water Bottle"
            required 
          />
        </div>
        <div>
          <label>Description</label>
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Describe the found item in detail..."
            rows={4}
          />
        </div>
        <div>
          <label>Location Where Found</label>
          <input 
            value={location} 
            onChange={(e) => setLocation(e.target.value)} 
            placeholder="e.g., Library, Cafeteria, Room 101"
          />
        </div>
        <div>
          <label>Date Found</label>
          <input 
            type="date" 
            value={dateReported} 
            onChange={(e) => setDateReported(e.target.value)} 
          />
        </div>
        <div>
          <label>Upload Images (Optional but recommended)</label>
          <input 
            type="file" 
            multiple 
            accept="image/*"
            onChange={handleImageChange}
            style={{ padding: '0.75rem' }}
          />
          {imagePreviews.length > 0 && (
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {imagePreviews.map((preview, idx) => (
                <img 
                  key={idx} 
                  src={preview} 
                  alt={`Preview ${idx + 1}`} 
                  style={{ 
                    width: '120px', 
                    height: '120px', 
                    objectFit: 'cover', 
                    borderRadius: '8px',
                    border: '2px solid #e5e7eb'
                  }} 
                />
              ))}
            </div>
          )}
        </div>
        {message && (
          <div className={isSuccess ? 'success' : 'error'}>
            {message}
          </div>
        )}
        <button type="submit" disabled={loading}>
          {loading ? '⏳ Posting...' : '📤 Post Found Item'}
        </button>
      </form>
    </main>
  );
}

export default PostFoundItemPage;
