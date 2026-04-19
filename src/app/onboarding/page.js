'use client';
import { useState, useCallback, useEffect, useRef } from 'react';
import VideoCapture from '@/components/VideoCapture';
import SpeechTranscription from '@/components/SpeechTranscription';
import FaceAnalysis, { FaceAnalysisOverlay } from '@/components/FaceAnalysis';
import AIAssistant from '@/components/AIAssistant';
import GeoLocation from '@/components/GeoLocation';
import ProgressStepper from '@/components/ProgressStepper';
import AuditTimeline from '@/components/AuditTimeline';
import LoanOfferCard from '@/components/LoanOfferCard';

const STAGES = ['consent', 'identity', 'employment', 'loan', 'processing', 'offer'];

export default function OnboardingPage() {
  const [started, setStarted] = useState(false);
  const [currentStage, setCurrentStage] = useState('consent');
  const [completedStages, setCompletedStages] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [extractedData, setExtractedData] = useState({});
  const [ageData, setAgeData] = useState(null);
  const [geoData, setGeoData] = useState(null);
  const [riskAssessment, setRiskAssessment] = useState(null);
  const [offers, setOffers] = useState([]);
  const [auditEvents, setAuditEvents] = useState([]);
  const [showAudit, setShowAudit] = useState(false);
  const [acceptedOffer, setAcceptedOffer] = useState(null);
  const [sessionId] = useState(() => 'SESSION_' + Date.now());
  const transcriptAccumulator = useRef('');
  const lastAnalysisLength = useRef(0);

  const { analyzeFrame, ageData: faceData } = FaceAnalysis({
    onAgeEstimated: (data) => {
      setAgeData(data);
      addAuditEvent('face_detected', `Age estimated: ~${data.age} years, Gender: ${data.gender} (${data.genderProbability}% confidence)`);
    }
  });

  const addAuditEvent = useCallback((type, detail) => {
    setAuditEvents(prev => [...prev, {
      type,
      detail,
      timestamp: new Date().toISOString(),
    }]);
  }, []);

  const addMessage = useCallback((role, text) => {
    setMessages(prev => [...prev, { role, text, timestamp: new Date().toISOString() }]);
  }, []);

  const fetchAIResponse = useCallback(async (stage, context = {}) => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/conversation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage, context }),
      });
      const data = await res.json();
      if (data.success) {
        addMessage('assistant', data.message);
      }
    } catch (error) {
      console.error('AI response error:', error);
      addMessage('assistant', getDefaultMessage(stage));
    }
    setIsProcessing(false);
  }, [addMessage]);

  const getDefaultMessage = (stage) => {
    const defaults = {
      consent: "Welcome to Poonawalla Fincorp! I'm your AI loan assistant. Before we proceed, I need your verbal consent. Please say 'I agree to proceed with the loan application.'",
      identity: "Thank you for your consent. I can see you on camera. I'm analyzing your identity. Could you please tell me your full name and age?",
      employment: "Great! Now let's talk about your employment. What type of work do you do? Are you salaried, self-employed, or running a business? And what's your approximate monthly income?",
      loan: "Thank you. Now, what's the purpose of the loan? And how much are you looking to borrow?",
      processing: "I have all the information I need. Let me process your application now. This will take just a moment...",
      offer: "Great news! Your application has been processed. Here are your personalized loan offers.",
    };
    return defaults[stage] || defaults.consent;
  };

  const handleStart = useCallback(() => {
    setStarted(true);
    addAuditEvent('session_start', `Session ${sessionId} initiated`);
    fetchAIResponse('consent');
  }, [addAuditEvent, fetchAIResponse, sessionId]);

  const handleTranscript = useCallback((fullText, newSegment) => {
    transcriptAccumulator.current = fullText;
    setTranscript(fullText);
    addMessage('user', newSegment);

    // Check for consent keywords
    if (currentStage === 'consent') {
      const lower = newSegment.toLowerCase();
      if (lower.includes('agree') || lower.includes('consent') || lower.includes('yes') || lower.includes('accept')) {
        addAuditEvent('consent_captured', `Verbal consent detected: "${newSegment}"`);
        moveToNextStage();
      }
    }
  }, [currentStage, addAuditEvent]);

  const moveToNextStage = useCallback(() => {
    const currentIndex = STAGES.indexOf(currentStage);
    setCompletedStages(prev => [...prev, currentStage]);

    if (currentIndex < STAGES.length - 1) {
      const nextStage = STAGES[currentIndex + 1];
      setCurrentStage(nextStage);
      fetchAIResponse(nextStage, extractedData);

      if (nextStage === 'processing') {
        runFullAnalysis();
      }
    }
  }, [currentStage, extractedData, fetchAIResponse]);

  const runFullAnalysis = useCallback(async () => {
    setIsProcessing(true);
    addAuditEvent('data_extracted', 'Running AI analysis on collected transcript...');

    try {
      // Step 1: Analyze transcript
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: transcriptAccumulator.current,
          sessionId,
        }),
      });
      const analyzeData = await analyzeRes.json();

      if (analyzeData.success) {
        const extracted = analyzeData.extractedData;
        
        // Add age mismatch check
        if (ageData && extracted.age) {
          const ageDiff = Math.abs(ageData.age - extracted.age);
          if (ageDiff > 8) {
            extracted.ageMismatch = true;
            addAuditEvent('age_mismatch', `Declared age (${extracted.age}) differs significantly from estimated age (~${ageData.age})`);
          }
        }
        
        // Add face data
        if (ageData) {
          extracted.estimatedAge = ageData.age;
          extracted.estimatedGender = ageData.gender;
        }

        setExtractedData(extracted);
        addAuditEvent('data_extracted', `Extracted: Name=${extracted.customerName}, Income=₹${extracted.monthlyIncome}, Purpose=${extracted.loanPurpose}`);

        // Step 2: Risk assessment
        const riskRes = await fetch('/api/risk', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            extractedData: extracted,
            bureauData: analyzeData.bureauData,
          }),
        });
        const riskData = await riskRes.json();

        if (riskData.success) {
          setRiskAssessment(riskData.riskAssessment);
          addAuditEvent('risk_assessed', `Risk Band: ${riskData.riskAssessment.riskBand}, Score: ${riskData.riskAssessment.riskScore}, Eligible: ${riskData.riskAssessment.eligible}`);

          // Step 3: Generate offers
          const offerRes = await fetch('/api/offer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              riskAssessment: riskData.riskAssessment,
              extractedData: extracted,
            }),
          });
          const offerData = await offerRes.json();

          if (offerData.success && offerData.offers) {
            setOffers(offerData.offers);
            addAuditEvent('offer_generated', `${offerData.offers.length} offer(s) generated. Max eligible: ₹${offerData.maxEligibleAmount?.toLocaleString('en-IN')}`);
          }

          // Move to offer stage
          setCompletedStages(prev => [...prev, 'processing']);
          setCurrentStage('offer');
          addMessage('assistant', offerData.offers?.length
            ? `Great news! Based on our analysis, you're eligible for ${offerData.offers.length} loan offer(s). Please review them below.`
            : 'I apologize, but based on our current assessment, we are unable to generate an offer at this time. Please contact our branch for assistance.'
          );
        }
      }
    } catch (error) {
      console.error('Full analysis error:', error);
      addMessage('assistant', 'There was an issue processing your application. Please try again.');
    }

    setIsProcessing(false);
  }, [sessionId, ageData, addAuditEvent, addMessage]);

  const handleAcceptOffer = useCallback((offer) => {
    setAcceptedOffer(offer);
    addAuditEvent('offer_accepted', `Accepted: ${offer.productName} - ₹${offer.amount.toLocaleString('en-IN')} at ${offer.interestRate}%`);
    setCompletedStages(prev => [...prev, 'offer']);
  }, [addAuditEvent]);

  const handleLocationCaptured = useCallback((data) => {
    setGeoData(data);
    addAuditEvent('location_captured', `Location: ${data.city}, ${data.state} (${data.latitude?.toFixed(4)}°N, ${data.longitude?.toFixed(4)}°E)`);
  }, [addAuditEvent]);

  // Auto advance after each stage on timer (for demo)
  const handleAdvanceStage = useCallback(() => {
    moveToNextStage();
  }, [moveToNextStage]);

  // Pre-start screen
  if (!started) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 70px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <div style={{
            animation: 'fadeInUp 0.6s ease',
            padding: 'var(--space-3xl)',
            background: 'var(--gradient-card)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border)',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--gradient-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              margin: '0 auto var(--space-lg) auto',
              animation: 'glow 2s ease-in-out infinite',
            }}>📹</div>

            <h2 style={{ marginBottom: 'var(--space-md)' }}>Video Call Onboarding</h2>
            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-secondary)',
              marginBottom: 'var(--space-xl)',
              lineHeight: 1.7,
            }}>
              You&apos;re about to begin your loan application through a secure video call.
              We&apos;ll need access to your <strong>camera</strong>, <strong>microphone</strong>, and <strong>location</strong>.
            </p>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              marginBottom: 'var(--space-xl)',
              textAlign: 'left',
              padding: '0 var(--space-lg)',
            }}>
              {[
                '📹 Camera — for identity verification & face analysis',
                '🎙️ Microphone — for speech-to-text data capture',
                '📍 Location — for geo-compliance verification',
              ].map((item, i) => (
                <div key={i} style={{
                  padding: '10px 14px',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                }}>{item}</div>
              ))}
            </div>

            <button
              className="btn btn-primary btn-lg"
              onClick={handleStart}
              id="btn-start-onboarding"
              style={{ width: '100%' }}
            >
              🚀 Start Video Call
            </button>

            <p style={{
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              marginTop: 'var(--space-md)',
            }}>
              Session ID: {sessionId} • Secure & encrypted • Compliant with RBI guidelines
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Accepted offer screen
  if (acceptedOffer) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 70px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div className="container" style={{ maxWidth: '650px', textAlign: 'center' }}>
          <div style={{
            animation: 'fadeInUp 0.6s ease',
            padding: 'var(--space-3xl)',
            background: 'var(--gradient-card)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--gradient-success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              margin: '0 auto var(--space-lg) auto',
            }}>✅</div>

            <h2 style={{ marginBottom: 'var(--space-sm)', color: 'var(--success)' }}>
              Congratulations!
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              marginBottom: 'var(--space-xl)',
            }}>
              Your loan application has been accepted. Here&apos;s your summary:
            </p>

            <div style={{
              background: 'var(--bg-glass)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-xl)',
              border: '1px solid var(--border)',
              marginBottom: 'var(--space-xl)',
              textAlign: 'left',
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  ['Product', acceptedOffer.productName],
                  ['Loan Amount', `₹${acceptedOffer.amount.toLocaleString('en-IN')}`],
                  ['Interest Rate', `${acceptedOffer.interestRate}% p.a.`],
                  ['Tenure', `${acceptedOffer.recommendedTenure} months`],
                  ['Monthly EMI', `₹${acceptedOffer.recommendedEMI.toLocaleString('en-IN')}`],
                  ['Processing Fee', `₹${acceptedOffer.processingFeeAmount.toLocaleString('en-IN')}`],
                ].map(([label, value], i) => (
                  <div key={i}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '2px' }}>{label}</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 'var(--space-lg)' }}>
              Session recorded. Audit trail and compliance documents are stored securely.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setShowAudit(!showAudit)}>
                {showAudit ? 'Hide' : 'View'} Audit Trail
              </button>
              <a href="/dashboard" className="btn btn-primary">
                Go to Dashboard →
              </a>
            </div>

            {showAudit && (
              <div style={{ marginTop: 'var(--space-xl)', textAlign: 'left' }}>
                <AuditTimeline events={auditEvents} />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main onboarding UI
  return (
    <div className="container" style={{ paddingTop: 'var(--space-lg)', paddingBottom: 'var(--space-xl)' }}>
      {/* Progress */}
      <ProgressStepper currentStep={currentStage} completedSteps={completedStages} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 380px',
        gap: 'var(--space-lg)',
        marginTop: 'var(--space-lg)',
        minHeight: '70vh',
      }}>
        {/* Left: Video + Transcript + Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          {/* Video area */}
          <div style={{ position: 'relative' }}>
            <VideoCapture
              isActive={started}
              onFrame={analyzeFrame}
            />
            <FaceAnalysisOverlay ageData={ageData || faceData} />
          </div>

          {/* Controls bar */}
          <div style={{
            display: 'flex',
            gap: 'var(--space-md)',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}>
            <GeoLocation onLocationCaptured={handleLocationCaptured} />
            
            <div style={{ display: 'flex', gap: '8px' }}>
              {currentStage !== 'processing' && currentStage !== 'offer' && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleAdvanceStage}
                  disabled={isProcessing}
                >
                  Next Step →
                </button>
              )}
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAudit(!showAudit)}
              >
                📋 {showAudit ? 'Hide' : 'Show'} Audit
              </button>
            </div>
          </div>

          {/* Transcript */}
          <SpeechTranscription
            isActive={started && currentStage !== 'processing' && currentStage !== 'offer'}
            onTranscript={handleTranscript}
          />

          {/* Risk Assessment Results */}
          {riskAssessment && (
            <div style={{
              padding: 'var(--space-lg)',
              background: 'var(--gradient-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              animation: 'fadeInUp 0.5s ease',
            }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                ⚖️ Risk Assessment Results
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: 'var(--space-md)' }}>
                <div style={{ textAlign: 'center', padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Risk Band</div>
                  <div style={{
                    fontSize: '1rem',
                    fontWeight: 800,
                    color: riskAssessment.riskBand === 'LOW' ? 'var(--success)' : riskAssessment.riskBand === 'MEDIUM' ? 'var(--warning)' : 'var(--danger)',
                  }}>{riskAssessment.riskBand}</div>
                </div>
                <div style={{ textAlign: 'center', padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Risk Score</div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>{riskAssessment.riskScore}/100</div>
                </div>
                <div style={{ textAlign: 'center', padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Credit Score</div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent)' }}>{riskAssessment.creditScore}</div>
                </div>
                <div style={{ textAlign: 'center', padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Eligible</div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: riskAssessment.eligible ? 'var(--success)' : 'var(--danger)' }}>
                    {riskAssessment.eligible ? '✅ Yes' : '❌ No'}
                  </div>
                </div>
              </div>

              {/* Eligibility checks */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {riskAssessment.eligibilityChecks?.map((check, i) => (
                  <span key={i} className={`badge badge-${check.status === 'PASS' ? 'success' : check.status === 'WARN' ? 'warning' : 'danger'}`}>
                    {check.status === 'PASS' ? '✓' : check.status === 'WARN' ? '⚠' : '✗'} {check.rule}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Offers */}
          {offers.length > 0 && (
            <div style={{ animation: 'fadeInUp 0.5s ease' }}>
              <h3 style={{ marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                💰 Your Personalized Loan Offers
              </h3>
              <div className="grid grid-2" style={{ gap: 'var(--space-lg)' }}>
                {offers.map((offer, i) => (
                  <LoanOfferCard
                    key={offer.id}
                    offer={offer}
                    index={i}
                    onAccept={handleAcceptOffer}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Audit trail */}
          {showAudit && (
            <div style={{ animation: 'fadeInUp 0.3s ease' }}>
              <h4 style={{ marginBottom: 'var(--space-md)', fontSize: '0.9rem' }}>📋 Audit Trail</h4>
              <AuditTimeline events={auditEvents} />
            </div>
          )}
        </div>

        {/* Right: AI Assistant */}
        <div style={{ height: 'fit-content', position: 'sticky', top: '85px' }}>
          <AIAssistant
            messages={messages}
            extractedData={extractedData}
            isProcessing={isProcessing}
            currentStage={currentStage}
          />
        </div>
      </div>
    </div>
  );
}
