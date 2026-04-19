'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      icon: '📹',
      title: 'Video Call Onboarding',
      desc: 'Complete your loan application through a secure, live video call. No paperwork, no branch visits.',
      gradient: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(59,130,246,0.05))',
      border: 'rgba(59,130,246,0.2)',
    },
    {
      icon: '🎙️',
      title: 'Speech-to-Text Capture',
      desc: 'Your verbal responses are transcribed in real-time. Key data like income, employment, and consent captured automatically.',
      gradient: 'linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.05))',
      border: 'rgba(245,166,35,0.2)',
    },
    {
      icon: '👤',
      title: 'Face Analysis & KYC',
      desc: 'Computer vision estimates your age from the video feed for identity verification and policy compliance.',
      gradient: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))',
      border: 'rgba(168,85,247,0.2)',
    },
    {
      icon: '🤖',
      title: 'LLM Intelligence',
      desc: 'AI interprets conversational context, classifies risk profiles, and generates personalized insights.',
      gradient: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))',
      border: 'rgba(34,197,94,0.2)',
    },
    {
      icon: '⚡',
      title: 'Instant Risk Assessment',
      desc: 'Real-time risk scoring using bureau data, policy rules, and ML propensity models for instant decisions.',
      gradient: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))',
      border: 'rgba(239,68,68,0.2)',
    },
    {
      icon: '💰',
      title: 'Personalized Offers',
      desc: 'Get customized loan offers with optimal amounts, tenure options, interest rates, and EMI structures.',
      gradient: 'linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.05))',
      border: 'rgba(245,166,35,0.2)',
    },
  ];

  const stats = [
    { value: '< 5 min', label: 'Average Processing Time' },
    { value: '100%', label: 'Paperless Journey' },
    { value: 'Real-time', label: 'Risk Assessment' },
    { value: 'AI-Powered', label: 'Decision Engine' },
  ];

  const flow = [
    { step: '01', title: 'Access Campaign Link', desc: 'Receive a secure link via SMS, WhatsApp, or Email', icon: '🔗' },
    { step: '02', title: 'Video Call Session', desc: 'Join a live video call with our AI-powered assistant', icon: '📹' },
    { step: '03', title: 'Data Capture & KYC', desc: 'Voice, face, and geo-location verified in real-time', icon: '🛡️' },
    { step: '04', title: 'AI Risk Analysis', desc: 'Bureau data, policy rules, and LLM intelligence combined', icon: '🧠' },
    { step: '05', title: 'Instant Offer', desc: 'Receive personalized loan offers with EMI options', icon: '🎉' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: 'calc(100vh - 70px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
        {/* Animated background elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)',
          animation: 'float 6s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,58,107,0.15) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite reverse',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-3xl)',
            alignItems: 'center',
          }}>
            {/* Left: Text */}
            <div style={{ animation: mounted ? 'fadeInUp 0.8s ease' : 'none' }}>
              <div className="tag" style={{ marginBottom: 'var(--space-md)' }}>
                🏆 Hackathon Prototype — Poonawalla Fincorp
              </div>

              <h1 style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 'var(--space-lg)',
              }}>
                <span style={{ color: 'var(--text-primary)' }}>AI-Powered </span>
                <span style={{
                  background: 'var(--gradient-text)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% auto',
                  animation: 'shimmer 3s linear infinite',
                }}>
                  Video Call
                </span>
                <br />
                <span style={{ color: 'var(--text-primary)' }}>Loan Onboarding</span>
              </h1>

              <p style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                maxWidth: '520px',
                marginBottom: 'var(--space-xl)',
                lineHeight: 1.7,
              }}>
                Complete your loan application in under 5 minutes through a secure video call. 
                AI-driven verification, real-time risk assessment, and instant personalized offers.
              </p>

              <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
                <Link href="/onboarding" className="btn btn-primary btn-lg" id="cta-apply-now">
                  Start Application →
                </Link>
                <Link href="/dashboard" className="btn btn-secondary btn-lg" id="cta-dashboard">
                  View Dashboard
                </Link>
              </div>

              {/* Stats */}
              <div style={{
                display: 'flex',
                gap: 'var(--space-xl)',
                marginTop: 'var(--space-2xl)',
                flexWrap: 'wrap',
              }}>
                {stats.map((stat, i) => (
                  <div key={i} style={{
                    animation: mounted ? `fadeInUp 0.6s ease ${0.3 + i * 0.1}s both` : 'none',
                  }}>
                    <div style={{
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-heading)',
                    }}>{stat.value}</div>
                    <div style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      marginTop: '2px',
                    }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual */}
            <div style={{
              animation: mounted ? 'fadeInUp 0.8s ease 0.2s both' : 'none',
              position: 'relative',
            }}>
              <div style={{
                background: 'var(--gradient-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-xl)',
                backdropFilter: 'blur(20px)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Mock video call UI */}
                <div style={{
                  background: '#111',
                  borderRadius: 'var(--radius-lg)',
                  aspectRatio: '16/10',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  marginBottom: 'var(--space-md)',
                }}>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(26,58,107,0.4) 0%, rgba(13,31,60,0.8) 100%)',
                  }} />
                  <div style={{
                    position: 'relative',
                    textAlign: 'center',
                    zIndex: 1,
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '8px' }}>📹</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Video Call Session
                    </div>
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      justifyContent: 'center',
                      marginTop: '12px',
                    }}>
                      <span className="status-dot recording" />
                      <span style={{ fontSize: '0.75rem', color: 'var(--danger)' }}>Live</span>
                    </div>
                  </div>

                  {/* Face detection frame overlay */}
                  <div style={{
                    position: 'absolute',
                    top: '20%', left: '30%',
                    width: '40%', height: '55%',
                    border: '2px solid var(--accent)',
                    borderRadius: 'var(--radius-md)',
                    opacity: 0.4,
                    animation: 'pulse 2s ease-in-out infinite',
                  }} />
                </div>

                {/* Mock data cards */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {['🎙️ Speech-to-Text', '👤 Face Analysis', '📍 Geo-Location', '🤖 AI Classification'].map((label, i) => (
                    <div key={i} style={{
                      padding: '10px',
                      background: 'var(--bg-glass)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      fontSize: '0.7rem',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}>
                      <span className="status-dot active" style={{ width: '6px', height: '6px' }} />
                      {label}
                    </div>
                  ))}
                </div>

                {/* Shimmer overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)',
                  animation: 'shimmer 4s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <div className="tag" style={{ marginBottom: 'var(--space-md)' }}>Features</div>
            <h2 style={{ marginBottom: 'var(--space-md)' }}>End-to-End Digital Loan Journey</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1rem' }}>
              Every step of the loan origination process — from identity verification to offer generation — 
              powered by cutting-edge AI technology.
            </p>
          </div>

          <div className="grid grid-3" style={{ gap: 'var(--space-lg)' }}>
            {features.map((feat, i) => (
              <div key={i} className="glass-card" style={{
                padding: 'var(--space-xl)',
                background: feat.gradient,
                borderColor: feat.border,
                animation: mounted ? `fadeInUp 0.6s ease ${i * 0.1}s both` : 'none',
                cursor: 'default',
              }}>
                <div style={{
                  fontSize: '2rem',
                  marginBottom: 'var(--space-md)',
                  width: '50px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                }}>{feat.icon}</div>
                <h4 style={{ marginBottom: 'var(--space-sm)', fontSize: '1.05rem' }}>{feat.title}</h4>
                <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <div className="tag" style={{ marginBottom: 'var(--space-md)' }}>Process</div>
            <h2 style={{ marginBottom: 'var(--space-md)' }}>How It Works</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1rem' }}>
              From campaign link to personalized offer in 5 simple steps.
            </p>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-lg)',
            maxWidth: '700px',
            margin: '0 auto',
          }}>
            {flow.map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 'var(--space-lg)',
                alignItems: 'flex-start',
                padding: 'var(--space-lg)',
                background: 'var(--gradient-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                animation: mounted ? `fadeInUp 0.6s ease ${i * 0.1}s both` : 'none',
                transition: 'all var(--transition-base)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--border-accent)';
                e.currentTarget.style.transform = 'translateX(8px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              >
                <div style={{
                  flexShrink: 0,
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: 'var(--gradient-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  color: 'var(--primary-dark)',
                }}>{item.icon}</div>
                <div>
                  <div style={{
                    fontSize: '0.65rem',
                    color: 'var(--accent)',
                    fontWeight: 700,
                    marginBottom: '4px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>Step {item.step}</div>
                  <h4 style={{ marginBottom: '4px', fontSize: '1rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{
        background: 'linear-gradient(135deg, rgba(26,58,107,0.2) 0%, rgba(245,166,35,0.05) 100%)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: 'var(--space-md)' }}>Ready to Get Started?</h2>
          <p style={{
            maxWidth: '500px',
            margin: '0 auto var(--space-xl) auto',
            fontSize: '1rem',
          }}>
            Experience the future of loan origination. Click below to start your AI-powered video call onboarding.
          </p>
          <Link href="/onboarding" className="btn btn-primary btn-lg" id="cta-bottom-apply">
            Begin Video Onboarding →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: 'var(--space-xl) 0',
        borderTop: '1px solid var(--border)',
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-md)',
        }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © 2026 Poonawalla Fincorp Loan Wizard — AI Hackathon Prototype
          </div>
          <div style={{
            display: 'flex',
            gap: 'var(--space-lg)',
            fontSize: '0.8rem',
          }}>
            <span style={{ color: 'var(--text-muted)' }}>Built with Next.js + Gemini AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
