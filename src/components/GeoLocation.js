'use client';
import { useState, useEffect } from 'react';

export default function GeoLocation({ onLocationCaptured }) {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const data = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date(position.timestamp).toISOString(),
        };

        // Reverse geocode
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${data.latitude}&lon=${data.longitude}&zoom=15`
          );
          const geo = await res.json();
          data.address = geo.display_name;
          data.city = geo.address?.city || geo.address?.town || geo.address?.village || 'Unknown';
          data.state = geo.address?.state || 'Unknown';
          data.country = geo.address?.country || 'Unknown';
        } catch (e) {
          data.address = 'Location captured';
          data.city = 'Unknown';
          data.state = 'Unknown';
        }

        setLocation(data);
        setLoading(false);
        if (onLocationCaptured) onLocationCaptured(data);
      },
      (err) => {
        setError('Location access denied');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [onLocationCaptured]);

  return (
    <div style={{
      padding: 'var(--space-md)',
      background: 'var(--bg-glass)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border)',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '8px',
      }}>
        <span style={{ fontSize: '1rem' }}>📍</span>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          Geo-Location
        </span>
        {loading && <div className="spinner spinner-sm" />}
        {location && <span className="badge badge-success">Captured</span>}
        {error && <span className="badge badge-danger">Failed</span>}
      </div>

      {location && (
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <div>{location.city}, {location.state}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            {location.latitude?.toFixed(4)}°N, {location.longitude?.toFixed(4)}°E
          </div>
        </div>
      )}

      {error && (
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{error}</div>
      )}
    </div>
  );
}
