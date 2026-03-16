import React, { useState, useRef, useCallback } from 'react';
import './CalendarGen.css';

const CalendarGen: React.FC = () => {
  const [syllabi, setSyllabi] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setSyllabi(files);
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
    
    const files = Array.from(event.dataTransfer.files);
    setSyllabi(files);
  }, []);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.classList.add('dragover');
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
  };

  const processFiles = () => {
    setProcessing(true);
    // Mock processing - no actual functionality
    setTimeout(() => {
      setProcessing(false);
      alert('This is just a demo - no actual processing yet!');
    }, 2000);
  };

  return (
    <div className="calendar-gen">
      <div id="content-wrapper">
        <header>
          <h1><a href="../../">Seif Eldin Metwally</a></h1>
          <nav>
            <a href="../../">Home</a>
            <a href="../../#/blog">Blog</a>
          </nav>
        </header>
        
        <main>
          <hr />
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Calendar Gen</h2>
          
          {/* File Upload Area */}
          <div 
            className="upload-area"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
              border: '2px dashed #d1d5db',
              borderRadius: '12px',
              padding: '3rem 2rem',
              textAlign: 'center',
              cursor: 'pointer',
              backgroundColor: '#fafafa',
              transition: 'all 0.3s ease',
              marginBottom: '2rem'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <svg style={{ width: '48px', height: '48px', marginBottom: '1rem', color: '#6b7280' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              
              <p style={{ marginBottom: '0.5rem', fontWeight: 500, fontSize: '1.125rem' }}>
                <span style={{ color: '#3b82f6' }}>Drop your syllabi here</span> or click to browse
              </p>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>
                Upload multiple PDF syllabi from your courses
              </p>
              
              {syllabi.length > 0 && (
                <div style={{ marginTop: '1rem', textAlign: 'left', width: '100%', maxWidth: '400px' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                    Selected files ({syllabi.length}):
                  </h4>
                  <div style={{ maxHeight: '120px', overflowY: 'auto', background: 'white', border: '1px solid #e5e7eb', borderRadius: '6px', padding: '0.5rem' }}>
                    {syllabi.map((file, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', padding: '0.25rem 0', fontSize: '0.8rem' }}>
                        <svg style={{ width: '16px', height: '16px', marginRight: '0.5rem', color: '#ef4444' }} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                        </svg>
                        <span style={{ color: '#374151', flex: 1 }}>{file.name}</span>
                        <span style={{ color: '#6b7280', fontSize: '0.75rem' }}>
                          {(file.size / 1024 / 1024).toFixed(1)} MB
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileUpload}
              multiple
              accept=".pdf"
              style={{ display: 'none' }}
            />
          </div>

          {/* Process Button */}
          <div style={{ textAlign: 'center', margin: '2rem 0' }}>
            <button 
              onClick={processFiles}
              disabled={syllabi.length === 0 || processing}
              style={{
                background: syllabi.length === 0 ? '#9ca3af' : '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '0.75rem 2rem',
                fontSize: '1rem',
                fontWeight: 500,
                cursor: syllabi.length === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                margin: '0 auto',
                transition: 'all 0.3s ease'
              }}
            >
              {processing ? (
                <>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid #ffffff40',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  <span>Processing Syllabi...</span>
                </>
              ) : (
                <>
                  <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span>Generate Calendar Events</span>
                </>
              )}
            </button>
          </div>
          
          {/* Info Section */}
          <div style={{ 
            padding: '1.5rem', 
            background: '#f0f9ff', 
            border: '1px solid #0ea5e9', 
            borderRadius: '8px',
            marginTop: '2rem' 
          }}>
            <h4 style={{ fontWeight: 600, color: '#0c4a6e', marginBottom: '1rem' }}>
              How it works:
            </h4>
            <ul style={{ 
              fontSize: '0.95rem', 
              color: '#0c4a6e', 
              margin: 0, 
              paddingLeft: '1.5rem',
              lineHeight: 1.6 
            }}>
              <li>Upload multiple syllabus PDFs from your courses</li>
              <li>AI (Claude) extracts all due dates, exams, and assignments</li>
              <li>Automatically creates Google Calendar events with proper titles</li>
              <li>Smart categorization of assignments, midterms, and projects</li>
              <li>One-click semester planning with all your deadlines</li>
            </ul>
          </div>
          
        </main>
      </div>
    </div>
  );
};

export default CalendarGen;