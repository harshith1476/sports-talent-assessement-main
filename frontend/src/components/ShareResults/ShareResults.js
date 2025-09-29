import React, { useState, useRef } from 'react';
import './ShareResults.css';

const ShareResults = ({ userResults, onClose }) => {
  const [shareFormat, setShareFormat] = useState('card');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const canvasRef = useRef(null);

  // Mock user results - in real app, this would come from props
  const mockResults = {
    athleteName: 'Rajesh Kumar',
    sport: 'Athletics',
    overallScore: 87,
    rank: 'Top 8%',
    scores: {
      speed: 92,
      strength: 78,
      endurance: 85,
      agility: 89,
      coordination: 84
    },
    achievements: ['Speed Demon', 'Top 10% Performer', 'Consistent Athlete'],
    testDate: '2024-01-15',
    location: 'Mumbai, Maharashtra'
  };

  const results = userResults || mockResults;

  const shareFormats = [
    {
      id: 'card',
      name: 'Performance Card',
      description: 'Clean card with key stats',
      icon: '🏆'
    },
    {
      id: 'certificate',
      name: 'Achievement Certificate',
      description: 'Official-looking certificate',
      icon: '📜'
    },
    {
      id: 'infographic',
      name: 'Stats Infographic',
      description: 'Visual breakdown of all scores',
      icon: '📊'
    },
    {
      id: 'story',
      name: 'Social Story',
      description: 'Perfect for Instagram/Facebook stories',
      icon: '📱'
    }
  ];

  const socialPlatforms = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: '💬',
      color: '#25D366',
      action: 'shareToWhatsApp'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: '📷',
      color: '#E4405F',
      action: 'shareToInstagram'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: '👥',
      color: '#1877F2',
      action: 'shareToFacebook'
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: '🐦',
      color: '#1DA1F2',
      action: 'shareToTwitter'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: '💼',
      color: '#0A66C2',
      action: 'shareToLinkedIn'
    },
    {
      id: 'download',
      name: 'Download',
      icon: '💾',
      color: '#6B7280',
      action: 'downloadImage'
    }
  ];

  const generateShareImage = async (format) => {
    setIsGenerating(true);
    
    // Simulate image generation
    setTimeout(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      // Set canvas size based on format
      if (format === 'story') {
        canvas.width = 1080;
        canvas.height = 1920;
      } else {
        canvas.width = 1200;
        canvas.height = 630;
      }

      // Generate different designs based on format
      switch (format) {
        case 'card':
          generatePerformanceCard(ctx, canvas);
          break;
        case 'certificate':
          generateCertificate(ctx, canvas);
          break;
        case 'infographic':
          generateInfographic(ctx, canvas);
          break;
        case 'story':
          generateStoryFormat(ctx, canvas);
          break;
        default:
          generatePerformanceCard(ctx, canvas);
      }

      // Convert canvas to image
      const imageDataUrl = canvas.toDataURL('image/png');
      setGeneratedImage(imageDataUrl);
      setIsGenerating(false);
    }, 2000);
  };

  const generatePerformanceCard = (ctx, canvas) => {
    const { width, height } = canvas;
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // White card background
    ctx.fillStyle = 'white';
    ctx.roundRect(50, 50, width - 100, height - 100, 20);
    ctx.fill();

    // Header
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Sports Talent Assessment', width / 2, 150);

    // Athlete name
    ctx.font = 'bold 36px Arial';
    ctx.fillStyle = '#667eea';
    ctx.fillText(results.athleteName, width / 2, 220);

    // Overall score circle
    const centerX = width / 2;
    const centerY = 350;
    const radius = 80;
    
    // Score circle background
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#f3f4f6';
    ctx.fill();
    
    // Score circle fill
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 10, 0, 2 * Math.PI);
    ctx.fillStyle = '#10b981';
    ctx.fill();
    
    // Score text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 32px Arial';
    ctx.fillText(results.overallScore, centerX, centerY + 10);

    // Rank
    ctx.fillStyle = '#1f2937';
    ctx.font = '24px Arial';
    ctx.fillText(`Rank: ${results.rank}`, centerX, centerY + 120);

    // Sport and date
    ctx.font = '20px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText(`${results.sport} • ${results.testDate}`, centerX, height - 100);
  };

  const generateCertificate = (ctx, canvas) => {
    const { width, height } = canvas;
    
    // Background
    ctx.fillStyle = '#fefefe';
    ctx.fillRect(0, 0, width, height);

    // Border
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    // Inner border
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    // Header
    ctx.fillStyle = '#d4af37';
    ctx.font = 'bold 42px serif';
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFICATE OF ACHIEVEMENT', width / 2, 120);

    // Subtitle
    ctx.fillStyle = '#1f2937';
    ctx.font = '24px serif';
    ctx.fillText('Sports Talent Assessment Platform', width / 2, 160);

    // Main text
    ctx.font = '28px serif';
    ctx.fillText('This certifies that', width / 2, 230);

    // Athlete name
    ctx.font = 'bold 48px serif';
    ctx.fillStyle = '#667eea';
    ctx.fillText(results.athleteName, width / 2, 290);

    // Achievement text
    ctx.fillStyle = '#1f2937';
    ctx.font = '28px serif';
    ctx.fillText(`has achieved an outstanding score of ${results.overallScore}%`, width / 2, 340);
    ctx.fillText(`in ${results.sport} assessment`, width / 2, 380);
    ctx.fillText(`ranking in the ${results.rank} of all participants`, width / 2, 420);

    // Date
    ctx.font = '20px serif';
    ctx.fillStyle = '#6b7280';
    ctx.fillText(`Assessed on ${results.testDate}`, width / 2, 500);
  };

  const generateInfographic = (ctx, canvas) => {
    const { width, height } = canvas;
    
    // Background
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#f8fafc');
    gradient.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Title
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${results.athleteName} - ${results.sport} Performance`, width / 2, 60);

    // Stats bars
    const stats = Object.entries(results.scores);
    const barWidth = 300;
    const barHeight = 30;
    const startY = 120;
    const spacing = 60;

    stats.forEach(([skill, score], index) => {
      const y = startY + (index * spacing);
      const barX = (width - barWidth) / 2;
      
      // Skill label
      ctx.fillStyle = '#374151';
      ctx.font = '20px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(skill.charAt(0).toUpperCase() + skill.slice(1), barX - 120, y + 20);
      
      // Bar background
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(barX, y, barWidth, barHeight);
      
      // Bar fill
      const fillWidth = (score / 100) * barWidth;
      ctx.fillStyle = score >= 90 ? '#10b981' : score >= 80 ? '#f59e0b' : '#ef4444';
      ctx.fillRect(barX, y, fillWidth, barHeight);
      
      // Score text
      ctx.fillStyle = '#1f2937';
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${score}%`, barX + barWidth + 40, y + 20);
    });

    // Overall score
    ctx.fillStyle = '#667eea';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Overall Score: ${results.overallScore}% (${results.rank})`, width / 2, height - 60);
  };

  const generateStoryFormat = (ctx, canvas) => {
    const { width, height } = canvas;
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(0.5, '#764ba2');
    gradient.addColorStop(1, '#667eea');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Top section
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, 0, width, 400);

    // Title
    ctx.fillStyle = 'white';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('My Sports Assessment', width / 2, 120);

    // Athlete name
    ctx.font = 'bold 42px Arial';
    ctx.fillText(results.athleteName, width / 2, 200);

    // Sport
    ctx.font = '32px Arial';
    ctx.fillText(results.sport, width / 2, 250);

    // Large score circle
    const centerX = width / 2;
    const centerY = 600;
    const radius = 150;
    
    // Circle background
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fill();
    
    // Circle border
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 8;
    ctx.stroke();
    
    // Score text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 72px Arial';
    ctx.fillText(results.overallScore, centerX, centerY + 20);
    
    // Percentage sign
    ctx.font = 'bold 36px Arial';
    ctx.fillText('%', centerX + 80, centerY - 20);

    // Rank
    ctx.font = 'bold 32px Arial';
    ctx.fillText(results.rank, centerX, centerY + 100);

    // Bottom achievements
    ctx.font = '28px Arial';
    ctx.fillText('Recent Achievements:', width / 2, 900);
    
    results.achievements.slice(0, 2).forEach((achievement, index) => {
      ctx.font = '24px Arial';
      ctx.fillText(`🏆 ${achievement}`, width / 2, 950 + (index * 40));
    });

    // Date
    ctx.font = '20px Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText(results.testDate, width / 2, height - 100);
  };

  // Helper function for rounded rectangles
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
    this.beginPath();
    this.moveTo(x + radius, y);
    this.lineTo(x + width - radius, y);
    this.quadraticCurveTo(x + width, y, x + width, y + radius);
    this.lineTo(x + width, y + height - radius);
    this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    this.lineTo(x + radius, y + height);
    this.quadraticCurveTo(x, y + height, x, y + height - radius);
    this.lineTo(x, y + radius);
    this.quadraticCurveTo(x, y, x + radius, y);
    this.closePath();
  };

  const handleShare = (platform) => {
    if (!generatedImage) {
      alert('Please generate an image first!');
      return;
    }

    const shareText = `🏆 Just completed my sports assessment on SAI Talent Platform!\n\n` +
                     `Overall Score: ${results.overallScore}%\n` +
                     `Rank: ${results.rank}\n` +
                     `Sport: ${results.sport}\n\n` +
                     `#SportsAssessment #SAITalent #${results.sport}`;

    switch (platform.action) {
      case 'shareToWhatsApp':
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
        window.open(whatsappUrl, '_blank');
        break;
        
      case 'shareToInstagram':
        // Instagram doesn't support direct sharing, so we'll copy the text
        navigator.clipboard.writeText(shareText);
        alert('Caption copied to clipboard! You can now paste it when sharing on Instagram.');
        break;
        
      case 'shareToFacebook':
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(shareText)}`;
        window.open(facebookUrl, '_blank');
        break;
        
      case 'shareToTwitter':
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
        window.open(twitterUrl, '_blank');
        break;
        
      case 'shareToLinkedIn':
        const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
        window.open(linkedinUrl, '_blank');
        break;
        
      case 'downloadImage':
        const link = document.createElement('a');
        link.download = `sports-assessment-${results.athleteName.replace(' ', '-')}.png`;
        link.href = generatedImage;
        link.click();
        break;
        
      default:
        console.log('Unknown platform:', platform);
    }
  };

  return (
    <div className="share-results-overlay">
      <div className="share-results-modal">
        <div className="modal-header">
          <h2>Share Your Results</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          {/* Format Selection */}
          <div className="format-selection">
            <h3>Choose Share Format</h3>
            <div className="format-grid">
              {shareFormats.map(format => (
                <button
                  key={format.id}
                  className={`format-card ${shareFormat === format.id ? 'selected' : ''}`}
                  onClick={() => setShareFormat(format.id)}
                >
                  <span className="format-icon">{format.icon}</span>
                  <h4>{format.name}</h4>
                  <p>{format.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <div className="generate-section">
            <button
              className="generate-btn"
              onClick={() => generateShareImage(shareFormat)}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <span className="loading-spinner"></span>
                  Generating...
                </>
              ) : (
                <>
                  🎨 Generate Share Image
                </>
              )}
            </button>
          </div>

          {/* Preview */}
          {generatedImage && (
            <div className="preview-section">
              <h3>Preview</h3>
              <div className="image-preview">
                <img src={generatedImage} alt="Generated share image" />
              </div>
            </div>
          )}

          {/* Share Options */}
          {generatedImage && (
            <div className="share-options">
              <h3>Share On</h3>
              <div className="platforms-grid">
                {socialPlatforms.map(platform => (
                  <button
                    key={platform.id}
                    className="platform-btn"
                    style={{ borderColor: platform.color }}
                    onClick={() => handleShare(platform)}
                  >
                    <span className="platform-icon">{platform.icon}</span>
                    <span className="platform-name">{platform.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Stats Preview */}
          <div className="stats-preview">
            <h3>Your Performance Summary</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-value">{results.overallScore}%</span>
                <span className="stat-label">Overall Score</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{results.rank}</span>
                <span className="stat-label">Ranking</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{results.sport}</span>
                <span className="stat-label">Sport</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{results.achievements.length}</span>
                <span className="stat-label">Badges</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hidden canvas for image generation */}
        <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
      </div>
    </div>
  );
};

export default ShareResults;
