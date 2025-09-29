import React, { useState } from 'react';
import './HelpFAQ.css';
import { useLanguage } from '../../contexts/LanguageContext';
import Translate from '../../components/Translate/Translate';

const HelpFAQ = () => {
  const [activeTab, setActiveTab] = useState('video-guide');
  const { t } = useLanguage();
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'video-guide', label: t('videoRecordingGuide'), icon: '📹' },
    { id: 'faq', label: t('frequentlyAskedQuestions'), icon: '❓' },
    { id: 'troubleshooting', label: t('troubleshooting'), icon: '🔧' },
    { id: 'contact', label: t('contactSupport'), icon: '📞' }
  ];

  const videoSteps = [
    {
      id: 1,
      title: 'Prepare Your Space',
      description: 'Find a well-lit area with enough space to move freely',
      details: [
        'Choose a room with good natural or artificial lighting',
        'Ensure you have at least 6 feet of clear space around you',
        'Remove any obstacles or distractions from the background',
        'Use a plain wall or background for better video quality'
      ],
      icon: '🏠',
      tips: [
        'Avoid backlighting (don\'t stand in front of windows)',
        'Test your space by doing a few practice movements',
        'Make sure the floor is non-slip for safety'
      ]
    },
    {
      id: 2,
      title: 'Set Up Your Device',
      description: 'Position your camera at the right angle and height',
      details: [
        'Place your device 6-8 feet away from your exercise area',
        'Position the camera at chest height for best results',
        'Ensure your entire body will be visible in the frame',
        'Use landscape orientation (horizontal) for recording'
      ],
      icon: '📱',
      tips: [
        'Use a tripod or stable surface to avoid shaky footage',
        'Test the angle by recording a short practice video',
        'Make sure your device has enough storage space'
      ]
    },
    {
      id: 3,
      title: 'Check Technical Requirements',
      description: 'Ensure your device meets the minimum requirements',
      details: [
        'Stable internet connection for uploading',
        'Device with camera capability (phone, tablet, or webcam)',
        'Minimum video resolution: 720p (HD)',
        'Supported formats: MP4, MOV, AVI'
      ],
      icon: '⚙️',
      tips: [
        'Close other apps to free up device memory',
        'Ensure your device is fully charged or plugged in',
        'Test your internet speed before recording'
      ]
    },
    {
      id: 4,
      title: 'Record Your Assessment',
      description: 'Follow the on-screen instructions carefully',
      details: [
        'Wait for the countdown before starting each exercise',
        'Perform movements clearly and at the instructed pace',
        'Stay within the camera frame throughout the exercise',
        'Complete all repetitions as demonstrated'
      ],
      icon: '🎬',
      tips: [
        'Practice the movements before recording',
        'Wear contrasting clothing for better motion detection',
        'Follow the rhythm and timing shown in the demo'
      ]
    },
    {
      id: 5,
      title: 'Review and Submit',
      description: 'Check your video before uploading',
      details: [
        'Review the recorded video for clarity',
        'Ensure all exercises are visible and complete',
        'Check that audio instructions are audible (if applicable)',
        'Retake if the video quality is poor'
      ],
      icon: '✅',
      tips: [
        'Watch the entire video before submitting',
        'Make sure your face and body are clearly visible',
        'Retake if you made significant errors in form'
      ]
    }
  ];

  const faqs = [
    {
      id: 1,
      category: 'General',
      question: 'What is the Sports Talent Assessment Platform?',
      answer: 'Our platform uses AI-powered video analysis to assess athletic performance across multiple sports disciplines. We evaluate speed, strength, agility, coordination, and endurance through standardized tests that can be taken from home.'
    },
    {
      id: 2,
      category: 'Video Recording',
      question: 'What equipment do I need to record my assessment?',
      answer: 'You only need a smartphone, tablet, or computer with a camera. Ensure you have good lighting, stable internet connection, and enough space to move freely. A tripod or stable surface for your device is recommended but not required.'
    },
    {
      id: 3,
      category: 'Video Recording',
      question: 'How long should my assessment video be?',
      answer: 'Assessment videos typically range from 5-15 minutes depending on the sport and tests selected. Each individual exercise usually takes 30 seconds to 2 minutes. The platform will guide you through the timing for each test.'
    },
    {
      id: 4,
      category: 'Technical',
      question: 'What video quality is required?',
      answer: 'Minimum 720p (HD) resolution is required for accurate analysis. Higher quality (1080p) is preferred. Ensure good lighting and that your entire body is visible in the frame throughout the assessment.'
    },
    {
      id: 5,
      category: 'Assessment',
      question: 'How accurate are the AI assessments?',
      answer: 'Our AI system has been trained on thousands of athletic performances and achieves 95%+ accuracy in movement analysis. Results are validated by certified sports professionals and continuously improved through machine learning.'
    },
    {
      id: 6,
      category: 'Results',
      question: 'When will I receive my results?',
      answer: 'Initial AI analysis is available immediately after upload. Detailed reports with personalized recommendations are typically ready within 24-48 hours. You\'ll receive an email notification when your complete assessment is ready.'
    },
    {
      id: 7,
      category: 'Privacy',
      question: 'Is my video data secure and private?',
      answer: 'Yes, all videos are encrypted and stored securely. Your data is only used for assessment purposes and is not shared with third parties without your explicit consent. You can delete your videos at any time from your profile.'
    },
    {
      id: 8,
      category: 'Technical',
      question: 'What if my video upload fails?',
      answer: 'Check your internet connection and try again. Ensure your video file is under 500MB and in a supported format (MP4, MOV, AVI). If problems persist, try uploading during off-peak hours or contact our support team.'
    },
    {
      id: 9,
      category: 'Assessment',
      question: 'Can I retake my assessment?',
      answer: 'Yes, you can retake assessments to improve your scores. We recommend waiting at least 48 hours between attempts to allow for recovery and practice. Your best score will be used for rankings and recommendations.'
    },
    {
      id: 10,
      category: 'General',
      question: 'Is the platform suitable for all age groups?',
      answer: 'Our platform is designed for athletes aged 10 and above. Minors (under 18) require parental consent. Exercises are adapted based on age group and fitness level to ensure safety and appropriate challenge.'
    }
  ];

  const troubleshootingIssues = [
    {
      id: 1,
      problem: 'Video is too dark or unclear',
      solutions: [
        'Move to a well-lit area or add more lighting',
        'Avoid standing in front of windows or bright backgrounds',
        'Clean your camera lens',
        'Adjust your device\'s camera settings if possible'
      ],
      icon: '💡'
    },
    {
      id: 2,
      problem: 'Upload keeps failing',
      solutions: [
        'Check your internet connection speed',
        'Try uploading during off-peak hours',
        'Reduce video file size by lowering quality slightly',
        'Close other apps that might be using bandwidth',
        'Try using a different browser or device'
      ],
      icon: '📶'
    },
    {
      id: 3,
      problem: 'AI cannot detect my movements',
      solutions: [
        'Wear contrasting clothing against your background',
        'Ensure your entire body is visible in the frame',
        'Improve lighting to reduce shadows',
        'Move more slowly and deliberately',
        'Check that you\'re following the exact exercise form shown'
      ],
      icon: '🤖'
    },
    {
      id: 4,
      problem: 'Video is shaky or unstable',
      solutions: [
        'Use a tripod or stable surface for your device',
        'Hold the device with both hands if handheld',
        'Enable image stabilization if available',
        'Record from a fixed position rather than moving around'
      ],
      icon: '📹'
    },
    {
      id: 5,
      problem: 'Assessment results seem inaccurate',
      solutions: [
        'Ensure you followed all exercise instructions precisely',
        'Check that your video quality meets requirements',
        'Verify that your entire body was visible throughout',
        'Consider retaking the assessment with better conditions',
        'Contact support if results consistently seem wrong'
      ],
      icon: '📊'
    }
  ];

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (faqId) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  return (
    <div className="help-faq">
      {/* Header */}
      <div className="help-header">
        <div className="container">
          <h1>{t('helpSupportCenter')}</h1>
          <p>{t('helpSubtitle')}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="help-nav">
        <div className="container">
          <div className="nav-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="help-content">
        <div className="container">
          {/* Video Recording Guide */}
          {activeTab === 'video-guide' && (
            <div className="video-guide-section">
              <div className="section-header">
                <h2>📹 {t('videoRecordingGuide')}</h2>
                <p>{t('followSteps')}</p>
              </div>

              <div className="steps-container">
                {videoSteps.map((step, index) => (
                  <div key={step.id} className="step-card">
                    <div className="step-header">
                      <div className="step-number">{step.id}</div>
                      <div className="step-icon">{step.icon}</div>
                      <div className="step-title">
                        <h3><Translate>{step.title}</Translate></h3>
                        <p><Translate>{step.description}</Translate></p>
                      </div>
                    </div>

                    <div className="step-content">
                      <div className="step-details">
                        <h4>{t('whatToDo')}</h4>
                        <ul>
                          {step.details.map((detail, idx) => (
                            <li key={idx}><Translate>{detail}</Translate></li>
                          ))}
                        </ul>
                      </div>

                      <div className="step-tips">
                        <h4>💡 {t('proTips')}</h4>
                        <ul>
                          {step.tips.map((tip, idx) => (
                            <li key={idx}><Translate>{tip}</Translate></li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {index < videoSteps.length - 1 && (
                      <div className="step-connector">
                        <div className="connector-line"></div>
                        <div className="connector-arrow">↓</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick Checklist */}
              <div className="quick-checklist">
                <h3>📋 {t('quickChecklist')}</h3>
                <div className="checklist-grid">
                  <div className="checklist-item">
                    <input type="checkbox" id="lighting" />
                    <label htmlFor="lighting">{t('goodLightingSetup')}</label>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" id="space" />
                    <label htmlFor="space">{t('clearMovementSpace')}</label>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" id="device" />
                    <label htmlFor="device">{t('devicePositionedCorrectly')}</label>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" id="clothing" />
                    <label htmlFor="clothing">{t('appropriateClothing')}</label>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" id="internet" />
                    <label htmlFor="internet">{t('stableInternetConnection')}</label>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" id="practice" />
                    <label htmlFor="practice">{t('practicedTheMovements')}</label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FAQ Section */}
          {activeTab === 'faq' && (
            <div className="faq-section">
              <div className="section-header">
                <h2>❓ {t('frequentlyAskedQuestions')}</h2>
                <div className="search-container">
                  <input
                    type="text"
                    placeholder={t('searchFaqsPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                  <span className="search-icon">🔍</span>
                </div>
              </div>

              <div className="faq-list">
                {filteredFAQs.map(faq => (
                  <div key={faq.id} className="faq-item">
                    <button
                      className={`faq-question ${expandedFAQ === faq.id ? 'expanded' : ''}`}
                      onClick={() => toggleFAQ(faq.id)}
                    >
                      <span className="faq-category"><Translate>{faq.category}</Translate></span>
                      <span className="faq-text"><Translate>{faq.question}</Translate></span>
                      <span className="faq-toggle">
                        {expandedFAQ === faq.id ? '−' : '+'}
                      </span>
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="faq-answer">
                        <p><Translate>{faq.answer}</Translate></p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {filteredFAQs.length === 0 && (
                <div className="no-results">
                  <p>{t('noFaqsFound')}</p>
                </div>
              )}
            </div>
          )}

          {/* Troubleshooting Section */}
          {activeTab === 'troubleshooting' && (
            <div className="troubleshooting-section">
              <div className="section-header">
                <h2>🔧 {t('troubleshooting')}</h2>
                <p>{t('troubleshootingSubtitle')}</p>
              </div>

              <div className="issues-grid">
                {troubleshootingIssues.map(issue => (
                  <div key={issue.id} className="issue-card">
                    <div className="issue-header">
                      <span className="issue-icon">{issue.icon}</span>
                      <h3><Translate>{issue.problem}</Translate></h3>
                    </div>
                    <div className="issue-solutions">
                      <h4>Solutions:</h4>
                      <ul>
                        {issue.solutions.map((solution, idx) => (
                          <li key={idx}><Translate>{solution}</Translate></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="additional-help">
                <h3><Translate>Still having issues?</Translate></h3>
                <p><Translate>If none of these solutions work, please contact our support team with details about your specific problem.</Translate></p>
                <button className="contact-support-btn">
                  📞 Contact Support
                </button>
              </div>
            </div>
          )}

          {/* Contact Support Section */}
          {activeTab === 'contact' && (
            <div className="contact-section">
              <div className="section-header">
                <h2>📞 {t('contactSupport')}</h2>
                <p><Translate>Get personalized help from our support team</Translate></p>
              </div>

              <div className="contact-options">
                <div className="contact-card">
                  <div className="contact-icon">💬</div>
                  <h3><Translate>{t('liveChat')}</Translate></h3>
                  <p><Translate>Get instant help from our support team</Translate></p>
                  <p className="contact-hours"><Translate>{t('available')}:</Translate> {t('contactHoursChat')}</p>
                  <button className="contact-btn primary">{t('startChat')}</button>
                </div>

                <div className="contact-card">
                  <div className="contact-icon">📧</div>
                  <h3><Translate>{t('emailSupport')}</Translate></h3>
                  <p><Translate>Send us detailed questions or issues</Translate></p>
                  <p className="contact-hours"><Translate>{t('responseWithin')}</Translate>: 24h</p>
                  <button className="contact-btn secondary">{t('sendEmail')}</button>
                </div>

                <div className="contact-card">
                  <div className="contact-icon">📱</div>
                  <h3><Translate>{t('whatsappSupport')}</Translate></h3>
                  <p><Translate>Quick help via WhatsApp</Translate></p>
                  <p className="contact-hours"><Translate>{t('available')}:</Translate> {t('contactHoursWhatsApp')}</p>
                  <button className="contact-btn whatsapp">{t('messageUs')}</button>
                </div>
              </div>

              <div className="contact-form">
                <h3>{t('sendUsMessage')}</h3>
                <form className="support-form">
                  <div className="form-group">
                    <label htmlFor="name">{t('yourName')}</label>
                    <input type="text" id="name" name="name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">{t('emailAddress')}</label>
                    <input type="email" id="email" name="email" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="category">{t('issueCategory')}</label>
                    <select id="category" name="category" required>
                      <option value="">{t('selectCategory')}</option>
                      <option value="video-recording">Video Recording</option>
                      <option value="upload-issues">Upload Issues</option>
                      <option value="assessment-results">Assessment Results</option>
                      <option value="technical-problems">Technical Problems</option>
                      <option value="account-issues">Account Issues</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">{t('describeIssue')}</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows="5" 
                      placeholder={t('describeIssue')}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="submit-btn">
                    {t('submit')}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HelpFAQ;
