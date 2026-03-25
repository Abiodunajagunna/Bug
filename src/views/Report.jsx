import React, { useState, useEffect } from 'react';

function Report({ onSubmitSuccess }) {
  const [image, setImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
      setIsScanning(true);
      setScanResult(null);
    }
  };

  useEffect(() => {
    let timer;
    if (isScanning) {
      timer = setTimeout(() => {
        setIsScanning(false);
        setScanResult({
          confidence: 94,
          label: 'Suspected Bed Bug',
          severity: 'high'
        });
      }, 2500); // Mock 2.5s scan
    }
    return () => clearTimeout(timer);
  }, [isScanning]);

  const resetForm = () => {
    setImage(null);
    setIsScanning(false);
    setScanResult(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        if (onSubmitSuccess) onSubmitSuccess();
      }, 2000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="view-container slide-in" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', minHeight: '60vh' }}>
        <div style={{ fontSize: '4rem', marginBottom: 'var(--spacing-3)' }}>✅</div>
        <h2>Report Submitted!</h2>
        <p className="text-muted">Thank you for updating the community map. Your report helps prevent future outbreaks in the area.</p>
      </div>
    );
  }

  return (
    <div className="view-container slide-in">
      <h2>Report an Infestation</h2>
      <p className="text-muted">Take a clear picture of the bug or visible signs (bites, shells).</p>
      
      <div className="upload-container">
        {image ? (
          <div className="image-preview">
            <img src={image} alt="Uploaded bug" />
            
            {isScanning && (
              <div className="scanner-overlay">
                <div className="scanner-line"></div>
                <div className="scanner-text">Analyzing Image...</div>
              </div>
            )}

            {!isScanning && scanResult && (
              <div className={`scan-result-badge ${scanResult.severity}`}>
                <div className="scan-icon">🔍</div>
                <div>
                  <strong className="text-primary">{scanResult.confidence}% Match</strong>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{scanResult.label}</div>
                </div>
              </div>
            )}
            
            {!isScanning && (
              <button className="btn btn-secondary retake-btn" onClick={resetForm}>
                Retake Image
              </button>
            )}
          </div>
        ) : (
          <label className="upload-box">
            <span className="upload-icon">📷</span>
            <span className="upload-text">Tap to Upload Image</span>
            <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
          </label>
        )}
      </div>

      <div className="form-group">
        <label>Location Details</label>
        <input type="text" className="input-field" placeholder="e.g. My Bedroom, Hotel Room 302" />
      </div>

      <div className="form-group">
        <label>Additional Notes</label>
        <textarea className="input-field" rows="3" placeholder="Describe the signs..."></textarea>
      </div>

      <button className="btn btn-primary btn-full" disabled={isScanning || isSubmitting} onClick={handleSubmit}>
        {isScanning ? 'Processing AI...' : isSubmitting ? 'Verifying Coordinates...' : 'Submit Report'}
      </button>
    </div>
  );
}

export default Report;
