import React from 'react';
import { AnalysisResult } from '../types';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const getScoreColor = (score: number): string => {
    if (score >= 80) return '#28a745'; // Green
    if (score >= 60) return '#ffc107'; // Yellow
    return '#dc3545'; // Red
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '30px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      marginTop: '20px',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>
          Analysis Results
        </h2>
        <div style={{ color: '#666', fontSize: '14px' }}>
          {result.fileName} • {new Date(result.analyzedAt).toLocaleDateString()}
        </div>
      </div>

      {/* Overall Score */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
      }}>
        <div style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: getScoreColor(result.overallScore),
          marginBottom: '10px',
        }}>
          {result.overallScore.toFixed(1)}%
        </div>
        <div style={{
          fontSize: '18px',
          color: getScoreColor(result.overallScore),
          fontWeight: '600',
        }}>
          {getScoreLabel(result.overallScore)}
        </div>
      </div>

      {/* Score Breakdown */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px',
      }}>
        {/* Keyword Analysis */}
        <div style={{
          border: '1px solid #e9ecef',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#495057' }}>
            🔍 Keyword Match
          </h3>
          <div style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: getScoreColor(result.keywordAnalysis.matchPercentage),
            marginBottom: '10px',
          }}>
            {result.keywordAnalysis.matchPercentage.toFixed(1)}%
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            {result.keywordAnalysis.matchedKeywordsCount} of {result.keywordAnalysis.totalJobKeywords} keywords matched
          </div>
        </div>

        {/* Format Analysis */}
        <div style={{
          border: '1px solid #e9ecef',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#495057' }}>
            📄 Format Score
          </h3>
          <div style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: getScoreColor(result.formatAnalysis.formatScore),
            marginBottom: '10px',
          }}>
            {result.formatAnalysis.formatScore.toFixed(1)}%
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            {result.formatAnalysis.isAtsCompatible ? '✅ ATS Compatible' : '⚠️ Issues Found'}
          </div>
        </div>

        {/* Readability Analysis */}
        <div style={{
          border: '1px solid #e9ecef',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#495057' }}>
            📊 Readability
          </h3>
          <div style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: getScoreColor(result.readabilityAnalysis.readabilityScore),
            marginBottom: '10px',
          }}>
            {result.readabilityAnalysis.readabilityScore.toFixed(1)}%
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            {result.readabilityAnalysis.wordCount} words
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginBottom: '30px',
      }}>
        {/* Keywords Found */}
        {result.keywordAnalysis.matchedKeywords.length > 0 && (
          <div>
            <h4 style={{ color: '#28a745', marginBottom: '10px' }}>
              ✅ Keywords Found ({result.keywordAnalysis.matchedKeywords.length})
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {result.keywordAnalysis.matchedKeywords.map((keyword, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: '#d4edda',
                    color: '#155724',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    border: '1px solid #c3e6cb',
                  }}
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Missing Keywords */}
        {result.keywordAnalysis.missingKeywords.length > 0 && (
          <div>
            <h4 style={{ color: '#dc3545', marginBottom: '10px' }}>
              ❌ Missing Keywords ({result.keywordAnalysis.missingKeywords.length})
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {result.keywordAnalysis.missingKeywords.map((keyword, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: '#f8d7da',
                    color: '#721c24',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    border: '1px solid #f5c6cb',
                  }}
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {result.suggestions.length > 0 && (
        <div style={{
          backgroundColor: '#e7f3ff',
          border: '1px solid #b3d9ff',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h4 style={{ margin: '0 0 15px 0', color: '#004085' }}>
            💡 Recommendations
          </h4>
          <ul style={{ margin: '0', paddingLeft: '20px', color: '#004085' }}>
            {result.suggestions.map((suggestion, index) => (
              <li key={index} style={{ marginBottom: '8px' }}>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Resume Sections */}
      {result.readabilityAnalysis.detectedSections.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4 style={{ color: '#495057', marginBottom: '10px' }}>
            📋 Detected Sections
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {result.readabilityAnalysis.detectedSections.map((section, index) => (
              <span
                key={index}
                style={{
                  backgroundColor: '#e2e3e5',
                  color: '#495057',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  border: '1px solid #ced4da',
                }}
              >
                {section}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};