import React, { useState } from 'react';
import { Upload } from 'lucide-react';

const Submit = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call to backend /upload and blockchain tx
    setTimeout(() => {
      alert("News submitted successfully! IPFS Hash generated and stored on-chain.");
      setIsSubmitting(false);
      setTitle('');
      setDescription('');
      setFile(null);
    }, 2000);
  };

  return (
    <div className="page-wrapper container animate-fade-in" style={{ maxWidth: '800px' }}>
      <div className="glass-panel">
        <h1 className="mb-1">Submit News</h1>
        <p className="mb-4">Upload news content to IPFS and register it on the blockchain for verification.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Headline / Title</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Enter the news headline..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description</label>
            <textarea 
              className="form-control" 
              rows="6" 
              placeholder="Provide context or full text..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Evidence / Image (Optional)</label>
            <div className="form-control flex items-center justify-center" style={{ borderStyle: 'dashed', padding: '2rem', cursor: 'pointer' }}>
              <div className="text-center">
                <Upload size={32} className="mb-2 text-secondary mx-auto" />
                <p className="mb-0">{file ? file.name : "Click to upload or drag and drop"}</p>
              </div>
              <input 
                type="file" 
                style={{ display: 'none' }} 
                onChange={(e) => setFile(e.target.files[0])}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting} style={{ width: '100%', marginTop: '1rem' }}>
            {isSubmitting ? 'Uploading to IPFS & Blockchain...' : 'Submit for Verification'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Submit;
