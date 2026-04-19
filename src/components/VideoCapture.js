'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

export default function VideoCapture({ onFrame, onRecordingReady, isActive }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const [cameraReady, setCameraReady] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState(null);
  const [facingMode, setFacingMode] = useState('user');

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 640 }, height: { ideal: 480 } },
        audio: true
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraReady(true);
      }

      // Start recording
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9') 
          ? 'video/webm;codecs=vp9' 
          : 'video/webm'
      });

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        if (onRecordingReady) onRecordingReady(blob);
        chunksRef.current = [];
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start(1000);
      setIsRecording(true);
    } catch (err) {
      console.error('Camera error:', err);
      setError('Could not access camera. Please allow camera permissions.');
    }
  }, [facingMode, onRecordingReady]);

  const stopCamera = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setCameraReady(false);
    setIsRecording(false);
  }, []);

  // Frame capture for face analysis
  useEffect(() => {
    if (!cameraReady || !onFrame || !videoRef.current) return;

    const interval = setInterval(() => {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      if (!canvas || !video) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      onFrame(canvas, video);
    }, 2000); // Every 2 seconds

    return () => clearInterval(interval);
  }, [cameraReady, onFrame]);

  useEffect(() => {
    if (isActive) {
      startCamera();
    }
    return () => stopCamera();
  }, [isActive, startCamera, stopCamera]);

  return (
    <div className="video-capture-wrapper" style={{
      position: 'relative',
      width: '100%',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      background: '#000',
      aspectRatio: '4/3',
    }}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: 'scaleX(-1)',
        }}
      />
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* Recording indicator */}
      {isRecording && (
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          background: 'rgba(0,0,0,0.6)',
          borderRadius: 'var(--radius-full)',
          backdropFilter: 'blur(10px)',
        }}>
          <span className="status-dot recording" />
          <span style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 600 }}>REC</span>
        </div>
      )}

      {/* Camera status overlay */}
      {!cameraReady && !error && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(10, 14, 26, 0.9)',
          gap: '16px',
        }}>
          <div className="spinner" />
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Initializing camera...</p>
        </div>
      )}

      {error && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(10, 14, 26, 0.95)',
          gap: '12px',
          padding: '20px',
        }}>
          <span style={{ fontSize: '2rem' }}>📷</span>
          <p style={{ fontSize: '0.9rem', color: 'var(--danger)', textAlign: 'center' }}>{error}</p>
          <button className="btn btn-secondary btn-sm" onClick={startCamera}>Retry</button>
        </div>
      )}

      {/* Poonawalla Fincorp watermark */}
      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        padding: '4px 10px',
        background: 'rgba(0,0,0,0.5)',
        borderRadius: 'var(--radius-sm)',
        backdropFilter: 'blur(10px)',
      }}>
        <span style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.5px' }}>
          POONAWALLA FINCORP
        </span>
      </div>
    </div>
  );
}
