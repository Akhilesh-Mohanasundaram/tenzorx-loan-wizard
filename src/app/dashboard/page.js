'use client';
import { useState, useEffect } from 'react';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Demo session data
  const sessions = [
    {
      id: 'SESSION_1713200001',
      customerName: 'Rahul Sharma',
      status: 'completed',
      riskBand: 'LOW',
      creditScore: 742,
      loanAmount: '₹5,00,000',
      offerStatus: 'Accepted',
      city: 'Mumbai',
      duration: '4m 32s',
      timestamp: '2026-04-15 14:30',
    },
    {
      id: 'SESSION_1713200002',
      customerName: 'Priya Patel',
      status: 'completed',
      riskBand: 'MEDIUM',
      creditScore: 680,
      loanAmount: '₹3,00,000',
      offerStatus: 'Pending',
      city: 'Ahmedabad',
      duration: '6m 15s',
      timestamp: '2026-04-15 15:45',
    },
    {
      id: 'SESSION_1713200003',
      customerName: 'Amit Kumar',
      status: 'dropped',
      riskBand: '-',
      creditScore: '-',
      loanAmount: '-',
      offerStatus: 'N/A',
      city: 'Delhi',
      duration: '1m 20s',
      timestamp: '2026-04-15 16:10',
    },
    {
      id: 'SESSION_1713200004',
      customerName: 'Sneha Reddy',
      status: 'completed',
      riskBand: 'LOW',
      creditScore: 765,
      loanAmount: '₹8,00,000',
      offerStatus: 'Accepted',
      city: 'Hyderabad',
      duration: '5m 02s',
      timestamp: '2026-04-15 16:55',
    },
    {
      id: 'SESSION_1713200005',
      customerName: 'Vijay Nair',
      status: 'processing',
      riskBand: 'HIGH',
      creditScore: 610,
      loanAmount: '₹1,50,000',
      offerStatus: 'Under Review',
      city: 'Kochi',
      duration: '3m 45s',
      timestamp: '2026-04-15 17:20',
    },
  ];

  const overviewStats = [
    { label: 'Total Sessions', value: '127', change: '+12 today', icon: '📹', color: 'var(--info)' },
    { label: 'Conversion Rate', value: '74%', change: '+3.2%', icon: '📈', color: 'var(--success)' },
    { label: 'Avg. Processing', value: '4.2m', change: '-0.8m', icon: '⏱️', color: 'var(--accent)' },
    { label: 'Fraud Alerts', value: '3', change: '-2 vs last week', icon: '🛡️', color: 'var(--danger)' },
  ];

  const auditEvents = [
    { time: '17:20', event: 'Session started', user: 'Vijay Nair', type: 'info' },
    { time: '17:15', event: 'Offer accepted', user: 'Sneha Reddy', type: 'success' },
    { time: '16:55', event: 'Risk assessment completed', user: 'Sneha Reddy', type: 'info' },
    { time: '16:45', event: 'Age mismatch detected', user: 'Unknown User', type: 'danger' },
    { time: '16:30', event: 'Consent captured', user: 'Sneha Reddy', type: 'success' },
    { time: '16:10', event: 'Session dropped', user: 'Amit Kumar', type: 'warning' },
    { time: '15:50', event: 'Offer generated', user: 'Priya Patel', type: 'info' },
    { time: '15:45', event: 'KYC completed', user: 'Priya Patel', type: 'success' },
    { time: '14:35', event: 'Loan disbursed', user: 'Rahul Sharma', type: 'success' },
  ];

  const riskDistribution = [
    { band: 'LOW', count: 67, percentage: 53, color: 'var(--success)' },
    { band: 'MEDIUM', count: 38, percentage: 30, color: 'var(--warning)' },
    { band: 'HIGH', count: 18, percentage: 14, color: 'var(--danger)' },
    { band: 'VERY HIGH', count: 4, percentage: 3, color: '#dc2626' },
  ];

  return (
    <div className="container" style={{ paddingTop: 'var(--space-xl)', paddingBottom: 'var(--space-3xl)' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--space-xl)',
        animation: mounted ? 'fadeInUp 0.5s ease' : 'none',
      }}>
        <div>
          <div className="tag" style={{ marginBottom: 'var(--space-sm)' }}>Admin Dashboard</div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '4px' }}>Loan Wizard Dashboard</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Monitor onboarding sessions, audit trails, and risk analytics
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <a href="/onboarding" className="btn btn-primary btn-sm">+ New Session</a>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-4" style={{
        marginBottom: 'var(--space-xl)',
      }}>
        {overviewStats.map((stat, i) => (
          <div key={i} className="glass-card" style={{
            padding: 'var(--space-lg)',
            animation: mounted ? `fadeInUp 0.5s ease ${i * 0.1}s both` : 'none',
            cursor: 'default',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{stat.label}</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
                <div style={{ fontSize: '0.7rem', color: stat.color, marginTop: '4px', fontWeight: 600 }}>{stat.change}</div>
              </div>
              <div style={{
                width: '44px', height: '44px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
              }}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '4px',
        marginBottom: 'var(--space-lg)',
        background: 'var(--bg-glass)',
        borderRadius: 'var(--radius-full)',
        padding: '4px',
        border: '1px solid var(--border)',
        width: 'fit-content',
      }}>
        {['overview', 'sessions', 'audit', 'risk'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === tab ? 'var(--gradient-accent)' : 'transparent',
              color: activeTab === tab ? 'var(--primary-dark)' : 'var(--text-secondary)',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
              fontFamily: 'var(--font-body)',
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content based on tab */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-lg)' }}>
        {/* Main content */}
        <div>
          {/* Sessions Table */}
          {(activeTab === 'overview' || activeTab === 'sessions') && (
            <div className="glass-card" style={{
              padding: 0,
              overflow: 'hidden',
              animation: 'fadeInUp 0.4s ease',
            }}>
              <div style={{
                padding: 'var(--space-lg)',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <h3 style={{ fontSize: '1rem' }}>Recent Sessions</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{sessions.length} sessions</span>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-glass)' }}>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Customer</th>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Status</th>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Risk</th>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Credit</th>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Loan</th>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Offer</th>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.map((session, i) => (
                      <tr key={i} style={{
                        borderTop: '1px solid var(--border)',
                        transition: 'background var(--transition-fast)',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-glass-hover)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{session.customerName}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{session.city}</div>
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <span className={`badge badge-${session.status === 'completed' ? 'success' : session.status === 'processing' ? 'warning' : 'danger'}`}>
                            {session.status}
                          </span>
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <span style={{
                            fontWeight: 700,
                            color: session.riskBand === 'LOW' ? 'var(--success)' : session.riskBand === 'MEDIUM' ? 'var(--warning)' : session.riskBand === 'HIGH' ? 'var(--danger)' : 'var(--text-muted)'
                          }}>{session.riskBand}</span>
                        </td>
                        <td style={{ padding: '12px 16px', color: 'var(--text-primary)', fontWeight: 600 }}>{session.creditScore}</td>
                        <td style={{ padding: '12px 16px', color: 'var(--accent)', fontWeight: 600 }}>{session.loanAmount}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <span className={`badge badge-${session.offerStatus === 'Accepted' ? 'success' : session.offerStatus === 'Pending' ? 'info' : session.offerStatus === 'Under Review' ? 'warning' : 'danger'}`}>
                            {session.offerStatus}
                          </span>
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          <div>{session.timestamp}</div>
                          <div>{session.duration}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Risk Distribution */}
          {(activeTab === 'overview' || activeTab === 'risk') && (
            <div className="glass-card" style={{
              padding: 'var(--space-lg)',
              marginTop: 'var(--space-lg)',
              animation: 'fadeInUp 0.4s ease 0.1s both',
            }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>Risk Distribution</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {riskDistribution.map((band, i) => (
                  <div key={i}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '6px',
                      fontSize: '0.8rem',
                    }}>
                      <span style={{ fontWeight: 600, color: band.color }}>{band.band}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{band.count} ({band.percentage}%)</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${band.percentage}%`,
                          background: band.color,
                          transition: 'width 1s ease',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Audit Events */}
          {activeTab === 'audit' && (
            <div className="glass-card" style={{
              padding: 'var(--space-lg)',
              animation: 'fadeInUp 0.4s ease',
            }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-lg)' }}>System Audit Log</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {auditEvents.map((event, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 14px',
                    background: 'var(--bg-glass)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    animation: `fadeInUp 0.3s ease ${i * 0.05}s both`,
                  }}>
                    <span style={{
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'monospace',
                      minWidth: '45px',
                    }}>{event.time}</span>
                    <span className={`status-dot ${event.type === 'success' ? 'active' : event.type === 'danger' ? 'recording' : 'inactive'}`} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)' }}>{event.event}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '8px' }}>— {event.user}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          {/* Live Activity Feed */}
          <div className="glass-card" style={{
            padding: 'var(--space-lg)',
            animation: mounted ? 'fadeInUp 0.5s ease 0.2s both' : 'none',
          }}>
            <h4 style={{ fontSize: '0.9rem', marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="status-dot recording" />
              Live Activity
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {auditEvents.slice(0, 5).map((event, i) => (
                <div key={i} style={{
                  padding: '8px 12px',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  fontSize: '0.75rem',
                }}>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{event.event}</div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '2px' }}>{event.user} • {event.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Status */}
          <div className="glass-card" style={{
            padding: 'var(--space-lg)',
            animation: mounted ? 'fadeInUp 0.5s ease 0.3s both' : 'none',
          }}>
            <h4 style={{ fontSize: '0.9rem', marginBottom: 'var(--space-md)' }}>🛡️ Compliance Status</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { label: 'Video KYC Recordings', status: '127/127 stored', ok: true },
                { label: 'Consent Records', status: '122/122 captured', ok: true },
                { label: 'Geo-Location Logs', status: '125/127 captured', ok: true },
                { label: 'Transcript Archives', status: '127/127 saved', ok: true },
                { label: 'Fraud Alerts Resolved', status: '1/3 pending', ok: false },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 12px',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)' }}>{item.label}</span>
                  <span className={`badge badge-${item.ok ? 'success' : 'warning'}`} style={{ fontSize: '0.65rem' }}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline Summary */}
          <div className="glass-card" style={{
            padding: 'var(--space-lg)',
            animation: mounted ? 'fadeInUp 0.5s ease 0.4s both' : 'none',
          }}>
            <h4 style={{ fontSize: '0.9rem', marginBottom: 'var(--space-md)' }}>📊 Pipeline Today</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Sessions Started', value: 12, color: 'var(--info)' },
                { label: 'KYC Completed', value: 10, color: 'var(--accent)' },
                { label: 'Offers Generated', value: 8, color: 'var(--warning)' },
                { label: 'Offers Accepted', value: 6, color: 'var(--success)' },
                { label: 'Dropped Off', value: 2, color: 'var(--danger)' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.label}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
