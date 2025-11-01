import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { ResultsDisplay } from './components/ResultsDisplay';
import { ATSInsightAPI } from './services/api';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!selectedFile || !jobDescription.trim()) {
      setError('Please select a resume file and provide a job description.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await ATSInsightAPI.analyzeResume({
        resumeFile: selectedFile,
        jobDescription: jobDescription.trim(),
        jobTitle: jobTitle.trim() || undefined,
        companyName: companyName.trim() || undefined,
      });

      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred during analysis. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setJobDescription('');
    setJobTitle('');
    setCompanyName('');
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px',
          color: 'white',
        }}>
          <h1 style={{
            fontSize: '3rem',
            margin: '0 0 10px 0',
            fontWeight: '700',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          }}>
            ATS Insight
          </h1>
          <p style={{
            fontSize: '1.2rem',
            margin: '0',
            opacity: '0.9',
          }}>
            Optimize your resume for Applicant Tracking Systems
          </p>
        </div>

        {!analysisResult ? (
          /* Analysis Form */
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '40px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          }}>
            <FileUpload
              onFileSelect={setSelectedFile}
              selectedFile={selectedFile}
            />

            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: 'bold',
                color: '#333'
              }}>
                Job Description *
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here..."
                style={{
                  width: '100%',
                  height: '200px',
                  padding: '12px',
                  border: '2px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '30px',
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#333'
                }}>
                  Job Title (Optional)
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g., Senior Software Developer"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#333'
                }}>
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Tech Innovations Inc."
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            {error && (
              <div style={{
                marginBottom: '20px',
                padding: '15px',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                border: '1px solid #f5c6cb',
                borderRadius: '8px',
              }}>
                {error}
              </div>
            )}

            <div style={{ textAlign: 'center' }}>
              <button
                onClick={handleAnalyze}
                disabled={!selectedFile || !jobDescription.trim() || isAnalyzing}
                style={{
                  backgroundColor: (!selectedFile || !jobDescription.trim() || isAnalyzing) ? '#ccc' : '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '15px 40px',
                  fontSize: '18px',
                  borderRadius: '8px',
                  cursor: (!selectedFile || !jobDescription.trim() || isAnalyzing) ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold',
                  transition: 'background-color 0.3s ease',
                }}
              >
                {isAnalyzing ? '🔍 Analyzing...' : '🚀 Analyze Resume'}
              </button>
            </div>

            <div style={{
              marginTop: '20px',
              textAlign: 'center',
              fontSize: '14px',
              color: '#666',
            }}>
              Upload your resume and job description to get started
            </div>
          </div>
        ) : (
          /* Results */
          <div>
            <ResultsDisplay result={analysisResult} />
            
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button
                onClick={handleReset}
                style={{
                  backgroundColor: 'white',
                  color: '#007bff',
                  border: '2px solid #007bff',
                  padding: '12px 30px',
                  fontSize: '16px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease',
                }}
              >
                📝 Analyze Another Resume
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: '40px',
          color: 'white',
          opacity: '0.8',
          fontSize: '14px',
        }}>
          Built with ❤️ to help job seekers optimize their resumes
        </div>
      </div>
    </div>
  );
};

export default App;