'use client';
import { useState, useEffect, useRef } from 'react';

export default function AIAssistant({ messages = [], extractedData, isProcessing, currentStage }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: 'var(--bg-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '14px var(--space-md)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: 'rgba(245, 166, 35, 0.03)',
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: 'var(--gradient-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.9rem',
        }}>🤖</div>
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            AI Loan Assistant
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span className="status-dot active" style={{ width: '6px', height: '6px' }} />
            Active
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{
        flex: 1,
        overflowY: 'auto',
        padding: 'var(--space-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: msg.role === 'assistant' ? 'flex-start' : 'flex-end',
            animation: 'fadeInUp 0.3s ease forwards',
          }}>
            <div style={{
              maxWidth: '85%',
              padding: '10px 14px',
              borderRadius: msg.role === 'assistant' ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
              background: msg.role === 'assistant'
                ? 'rgba(26, 58, 107, 0.3)'
                : 'rgba(245, 166, 35, 0.15)',
              border: `1px solid ${msg.role === 'assistant' ? 'rgba(26, 58, 107, 0.4)' : 'rgba(245, 166, 35, 0.2)'}`,
              fontSize: '0.85rem',
              lineHeight: 1.6,
              color: 'var(--text-primary)',
            }}>
              {msg.text}
            </div>
          </div>
        ))}

        {isProcessing && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-start',
            animation: 'fadeIn 0.3s ease',
          }}>
            <div style={{
              padding: '10px 14px',
              borderRadius: '4px 16px 16px 16px',
              background: 'rgba(26, 58, 107, 0.3)',
              border: '1px solid rgba(26, 58, 107, 0.4)',
              display: 'flex',
              gap: '6px',
              alignItems: 'center',
            }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    animation: `pulse 1s ease-in-out ${i * 0.2}s infinite`,
                  }} />
                ))}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Extracted Data Panel */}
      {extractedData && Object.keys(extractedData).length > 0 && (
        <div style={{
          borderTop: '1px solid var(--border)',
          padding: 'var(--space-md)',
          maxHeight: '200px',
          overflowY: 'auto',
          background: 'rgba(0,0,0,0.2)',
        }}>
          <div style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '8px',
          }}>
            📋 Extracted Data
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            {Object.entries(extractedData).map(([key, value]) => {
              if (!value || key === 'riskIndicators' || key === 'summary' || key === 'consentPhraseDetected') return null;
              const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
              const displayVal = typeof value === 'boolean' ? (value ? '✅ Yes' : '❌ No') : String(value);
              return (
                <div key={key} style={{
                  padding: '4px 8px',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.7rem',
                }}>
                  <div style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: '1px' }}>{displayVal}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
