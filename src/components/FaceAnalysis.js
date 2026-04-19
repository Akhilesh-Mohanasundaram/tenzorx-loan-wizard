'use client';
import { useState, useCallback } from 'react';

export default function FaceAnalysis({ onAgeEstimated }) {
  const [ageData, setAgeData] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [faceApiRef, setFaceApiRef] = useState(null);

  const loadModels = useCallback(async () => {
    try {
      const faceapi = await import('face-api.js');
      const MODEL_URL = '/models';
      
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.ageGenderNet.loadFromUri(MODEL_URL),
      ]);
      
      setFaceApiRef(faceapi);
      setModelsLoaded(true);
      return faceapi;
    } catch (error) {
      console.error('Failed to load face-api models:', error);
      return null;
    }
  }, []);

  const analyzeFrame = useCallback(async (canvas, video) => {
    if (analyzing) return;
    
    let faceapi = faceApiRef;
    if (!faceapi) {
      faceapi = await loadModels();
      if (!faceapi) return;
    }

    setAnalyzing(true);
    try {
      const detections = await faceapi
        .detectAllFaces(canvas, new faceapi.TinyFaceDetectorOptions())
        .withAgeAndGender();

      if (detections.length > 0) {
        const detection = detections[0];
        const result = {
          age: Math.round(detection.age),
          gender: detection.gender,
          genderProbability: (detection.genderProbability * 100).toFixed(1),
          faceDetected: true,
          confidence: (detection.detection.score * 100).toFixed(1),
          timestamp: new Date().toISOString(),
        };
        setAgeData(result);
        if (onAgeEstimated) onAgeEstimated(result);
      }
    } catch (err) {
      console.error('Face analysis error:', err);
    }
    setAnalyzing(false);
  }, [analyzing, faceApiRef, loadModels, onAgeEstimated]);

  return { analyzeFrame, ageData, modelsLoaded, analyzing };
}

// Displayable overlay component
export function FaceAnalysisOverlay({ ageData }) {
  if (!ageData || !ageData.faceDetected) return null;

  return (
    <div style={{
      position: 'absolute',
      top: '12px',
      right: '12px',
      padding: '10px 14px',
      background: 'rgba(0, 0, 0, 0.7)',
      borderRadius: 'var(--radius-md)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(245, 166, 35, 0.3)',
      animation: 'fadeIn 0.3s ease',
    }}>
      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Face Analysis
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
            ~{ageData.age} yrs
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
            Estimated Age
          </div>
        </div>
        <div style={{ width: '1px', height: '30px', background: 'var(--border)' }} />
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {ageData.gender === 'male' ? '♂ Male' : '♀ Female'}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
            {ageData.genderProbability}% conf
          </div>
        </div>
      </div>
    </div>
  );
}
