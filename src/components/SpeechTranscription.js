'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

export default function SpeechTranscription({ isActive, onTranscript, onInterimTranscript }) {
  const [isListening, setIsListening] = useState(false);
  const [fullTranscript, setFullTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-IN';
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript + ' ';
        } else {
          interim += result[0].transcript;
        }
      }

      if (final) {
        transcriptRef.current += final;
        setFullTranscript(transcriptRef.current);
        if (onTranscript) onTranscript(transcriptRef.current, final.trim());
      }

      setInterimText(interim);
      if (onInterimTranscript) onInterimTranscript(interim);
    };

    recognition.onerror = (event) => {
      console.error('Speech error:', event.error);
      if (event.error === 'not-allowed') {
        setSupported(false);
      }
      // Auto restart on recoverable errors
      if (['network', 'aborted', 'no-speech'].includes(event.error) && isActive) {
        setTimeout(() => {
          try { recognition.start(); } catch (e) {}
        }, 1000);
      }
    };

    recognition.onend = () => {
      // Auto restart if still active
      if (isActive) {
        setTimeout(() => {
          try { recognition.start(); } catch (e) {}
        }, 500);
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      try { recognition.stop(); } catch (e) {}
    };
  }, []);

  useEffect(() => {
    if (!recognitionRef.current || !supported) return;

    if (isActive) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error('Failed to start speech recognition:', e);
      }
    } else {
      try {
        recognitionRef.current.stop();
        setIsListening(false);
      } catch (e) {}
    }
  }, [isActive, supported]);

  const highlightKeywords = (text) => {
    const keywords = ['income', 'salary', 'loan', 'amount', 'purpose', 'employment', 'salaried', 'business', 'agree', 'consent', 'name', 'age', 'years'];
    let result = text;
    keywords.forEach(keyword => {
      const regex = new RegExp(`(${keyword})`, 'gi');
      result = result.replace(regex, `<mark style="background: rgba(245,166,35,0.2); color: var(--accent); padding: 1px 4px; border-radius: 3px;">$1</mark>`);
    });
    return result;
  };

  if (!supported) {
    return (
      <div style={{
        padding: 'var(--space-md)',
        background: 'var(--danger-bg)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(239, 68, 68, 0.2)',
      }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--danger)' }}>
          ⚠️ Speech recognition not supported. Please use Chrome for the best experience.
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Status */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '12px',
      }}>
        <span className={`status-dot ${isListening ? 'active' : 'inactive'}`} />
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          {isListening ? 'Listening...' : 'Microphone off'}
        </span>
        {isListening && (
          <div style={{
            display: 'flex',
            gap: '2px',
            alignItems: 'center',
            marginLeft: '8px',
          }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{
                width: '3px',
                height: `${8 + Math.random() * 12}px`,
                background: 'var(--accent)',
                borderRadius: '2px',
                animation: `pulse ${0.5 + i * 0.1}s ease-in-out infinite alternate`,
              }} />
            ))}
          </div>
        )}
      </div>

      {/* Transcript display */}
      <div style={{
        maxHeight: '200px',
        overflowY: 'auto',
        padding: 'var(--space-md)',
        background: 'var(--bg-glass)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        fontSize: '0.9rem',
        lineHeight: 1.7,
        color: 'var(--text-primary)',
      }}>
        {fullTranscript ? (
          <>
            <span dangerouslySetInnerHTML={{ __html: highlightKeywords(fullTranscript) }} />
            {interimText && (
              <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                {interimText}
              </span>
            )}
          </>
        ) : (
          <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
            {isListening ? 'Start speaking... your words will appear here.' : 'Microphone is off.'}
          </span>
        )}
      </div>
    </div>
  );
}
