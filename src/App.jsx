import { useState, useEffect } from 'react';
import * as Freighter from '@stellar/freighter-api';
import './styles.css';

const CONTRACT_ID = 'CDFWFCO4BRZ2Q7553XZ45LCDQLBCPN27UW36FV5YBNKFHMMMMQLUV5X7';

function App() {
  const [address, setAddress] = useState(null);
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ amount: '', projectName: '' });

  const connectWallet = async () => {
    try {
      const { address } = await Freighter.getAddress();
      setAddress(address);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Mocking donation registration
    setTimeout(() => {
      setRecord({
        amount: formData.amount,
        projectName: formData.projectName,
        timestamp: Date.now() / 1000,
        donor: address
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="container">
      <header>
        <div className="logo">AETHERIS<span>CHARITY</span></div>
        {!address ? (
          <button className="btn" style={{width: 'auto', padding: '0.8rem 2rem'}} onClick={connectWallet}>Authorize Wallet</button>
        ) : (
          <div className="impact-badge">{address.slice(0, 6)}...{address.slice(-4)}</div>
        )}
      </header>

      <main>
        <section className="hero">
          <h1>Transparency in Giving, <br />Trust in Impact.</h1>
          <p>Aetheris Charity is a decentralized protocol for immutable donation tracking. Ensure every cent reaches its destination and verify your social impact instantly on the Stellar network.</p>
        </section>

        {!address ? (
          <div className="card" style={{textAlign: 'center', maxWidth: '600px', margin: '0 auto'}}>
            <h2>Connect Your Identity</h2>
            <p style={{marginBottom: '2rem'}}>Authorize your Stellar wallet to view your donation history and register new contributions to the ledger.</p>
            <button className="btn" onClick={connectWallet}>Connect Wallet</button>
          </div>
        ) : (
          <div className="grid">
            <section className="card">
              <h2>Register Donation</h2>
              <form onSubmit={handleDonate}>
                <div className="form-group">
                  <label>Donation Amount (XLM)</label>
                  <input 
                    type="number" 
                    value={formData.amount} 
                    onChange={e => setFormData({...formData, amount: e.target.value})}
                    placeholder="e.g. 100"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Project Name</label>
                  <input 
                    type="text" 
                    value={formData.projectName} 
                    onChange={e => setFormData({...formData, projectName: e.target.value})}
                    placeholder="e.g. Clean Water Initiative"
                    required
                  />
                </div>
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? 'Committing to Ledger...' : 'Register Contribution'}
                </button>
              </form>
            </section>

            <section className="card">
              <h2>Verified Impact</h2>
              {record ? (
                <div>
                  <div className="impact-badge">VERIFIED ON-CHAIN</div>
                  <div className="record-row">
                    <span className="record-label">Target Project</span>
                    <span className="record-value">{record.projectName}</span>
                  </div>
                  <div className="record-row">
                    <span className="record-label">Contribution</span>
                    <span className="record-value">{record.amount} XLM</span>
                  </div>
                  <div className="record-row">
                    <span className="record-label">Ledger Time</span>
                    <span className="record-value">{new Date(record.timestamp * 1000).toLocaleString()}</span>
                  </div>
                  <div className="record-row" style={{border: 'none'}}>
                    <span className="record-label">Donor ID</span>
                    <span className="record-value">{record.donor.slice(0, 12)}...</span>
                  </div>
                </div>
              ) : (
                <p style={{color: 'var(--text-muted)'}}>No registered contributions found for this signature. Use the portal to create an immutable record of your philanthropic impact.</p>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
