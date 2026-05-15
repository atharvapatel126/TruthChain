import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ThumbsUp, ThumbsDown, AlertCircle } from 'lucide-react';

const Vote = () => {
  const { id } = useParams();
  const [stake, setStake] = useState('100');
  
  const handleVote = (isTrue) => {
    alert(`Voted ${isTrue ? 'TRUE' : 'FAKE'} for News #${id} with ${stake} TRUTH tokens!`);
  };

  return (
    <div className="page-wrapper container animate-fade-in" style={{ maxWidth: '800px' }}>
      <div className="glass-panel mb-4">
        <div className="flex justify-between items-center mb-3">
          <span className="badge badge-pending">PENDING VERIFICATION</span>
          <span className="text-secondary">News ID: #{id}</span>
        </div>
        
        <h1 className="mb-2">Mars Colony Established by 2028?</h1>
        <p className="text-secondary mb-4">Submitted by 0x123...456 • IPFS Hash: QmXYZ...</p>
        
        <div className="form-control mb-4" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <p>Leaked documents suggest that a private aerospace company has secretly accelerated their Mars colonization timeline. The documents claim that the first uncrewed supply missions have already launched.</p>
        </div>
        
        <a href="#" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>View Source on IPFS</a>
      </div>

      <div className="glass-panel">
        <h2 className="mb-2">Cast Your Vote</h2>
        <p className="mb-4">Stake your TRUTH tokens. If you vote correctly with the consensus, you earn rewards. If you vote against consensus, your stake is slashed.</p>
        
        <div className="form-group">
          <label className="form-label">Stake Amount (TRUTH)</label>
          <input 
            type="number" 
            className="form-control" 
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            min="1"
          />
        </div>

        <div className="grid-2 mt-4">
          <button onClick={() => handleVote(true)} className="btn btn-success" style={{ height: '4rem', fontSize: '1.25rem' }}>
            <ThumbsUp size={24} /> True News
          </button>
          <button onClick={() => handleVote(false)} className="btn btn-danger" style={{ height: '4rem', fontSize: '1.25rem' }}>
            <ThumbsDown size={24} /> Fake News
          </button>
        </div>
        
        <div className="mt-4 flex items-center gap-2 text-secondary" style={{ fontSize: '0.875rem' }}>
          <AlertCircle size={16} /> Current Consensus: 65% True / 35% Fake
        </div>
      </div>
    </div>
  );
};

export default Vote;
