import React, { useState, useEffect } from 'react';
import './ProfileBadges.css';

const ProfileBadges = ({ userId, userStats }) => {
  const [badges, setBadges] = useState([]);
  const [unlockedBadges, setUnlockedBadges] = useState([]);
  const [recentlyUnlocked, setRecentlyUnlocked] = useState(null);

  // Define all available badges
  const allBadges = [
    {
      id: 'first_test',
      name: 'First Steps',
      description: 'Complete your first assessment test',
      icon: '🎯',
      category: 'milestone',
      rarity: 'common',
      condition: (stats) => stats.testsCompleted >= 1
    },
    {
      id: 'speed_demon',
      name: 'Speed Demon',
      description: 'Achieve 90+ in speed assessment',
      icon: '⚡',
      category: 'performance',
      rarity: 'rare',
      condition: (stats) => stats.speedScore >= 90
    },
    {
      id: 'strength_warrior',
      name: 'Strength Warrior',
      description: 'Achieve 85+ in strength assessment',
      icon: '💪',
      category: 'performance',
      rarity: 'rare',
      condition: (stats) => stats.strengthScore >= 85
    },
    {
      id: 'endurance_master',
      name: 'Endurance Master',
      description: 'Achieve 88+ in endurance assessment',
      icon: '🏃',
      category: 'performance',
      rarity: 'rare',
      condition: (stats) => stats.enduranceScore >= 88
    },
    {
      id: 'top_performer',
      name: 'Top 10% Performer',
      description: 'Rank in the top 10% of all athletes',
      icon: '🏆',
      category: 'achievement',
      rarity: 'epic',
      condition: (stats) => stats.overallRanking <= 10
    },
    {
      id: 'consistent_athlete',
      name: 'Consistent Athlete',
      description: 'Complete 5 assessments',
      icon: '📈',
      category: 'milestone',
      rarity: 'uncommon',
      condition: (stats) => stats.testsCompleted >= 5
    },
    {
      id: 'improvement_star',
      name: 'Improvement Star',
      description: 'Improve your score by 15+ points',
      icon: '⭐',
      category: 'progress',
      rarity: 'uncommon',
      condition: (stats) => stats.improvementPoints >= 15
    },
    {
      id: 'all_rounder',
      name: 'All-Rounder',
      description: 'Score 80+ in all categories',
      icon: '🎖️',
      category: 'achievement',
      rarity: 'epic',
      condition: (stats) => 
        stats.speedScore >= 80 && 
        stats.strengthScore >= 80 && 
        stats.enduranceScore >= 80 && 
        stats.agilityScore >= 80
    },
    {
      id: 'early_bird',
      name: 'Early Bird',
      description: 'Complete assessment before 8 AM',
      icon: '🌅',
      category: 'special',
      rarity: 'uncommon',
      condition: (stats) => stats.earlyMorningTests >= 1
    },
    {
      id: 'weekend_warrior',
      name: 'Weekend Warrior',
      description: 'Complete 3 weekend assessments',
      icon: '🏋️',
      category: 'special',
      rarity: 'uncommon',
      condition: (stats) => stats.weekendTests >= 3
    },
    {
      id: 'perfect_score',
      name: 'Perfect Score',
      description: 'Achieve 100% in any category',
      icon: '💯',
      category: 'achievement',
      rarity: 'legendary',
      condition: (stats) => 
        stats.speedScore === 100 || 
        stats.strengthScore === 100 || 
        stats.enduranceScore === 100 || 
        stats.agilityScore === 100
    },
    {
      id: 'social_sharer',
      name: 'Social Sharer',
      description: 'Share your results on social media',
      icon: '📱',
      category: 'social',
      rarity: 'common',
      condition: (stats) => stats.socialShares >= 1
    },
    {
      id: 'mentor',
      name: 'Mentor',
      description: 'Help 5 other athletes',
      icon: '🤝',
      category: 'social',
      rarity: 'rare',
      condition: (stats) => stats.helpedAthletes >= 5
    },
    {
      id: 'dedication',
      name: 'Dedication',
      description: 'Complete assessments for 30 consecutive days',
      icon: '🔥',
      category: 'milestone',
      rarity: 'epic',
      condition: (stats) => stats.consecutiveDays >= 30
    },
    {
      id: 'regional_champion',
      name: 'Regional Champion',
      description: 'Top performer in your state',
      icon: '👑',
      category: 'achievement',
      rarity: 'legendary',
      condition: (stats) => stats.stateRanking === 1
    }
  ];

  // Mock user stats - in real app, this would come from props or API
  const mockUserStats = {
    testsCompleted: 3,
    speedScore: 92,
    strengthScore: 78,
    enduranceScore: 85,
    agilityScore: 88,
    overallRanking: 8,
    improvementPoints: 18,
    earlyMorningTests: 1,
    weekendTests: 2,
    socialShares: 1,
    helpedAthletes: 2,
    consecutiveDays: 12,
    stateRanking: 15
  };

  useEffect(() => {
    const stats = userStats || mockUserStats;
    
    // Check which badges are unlocked
    const unlocked = allBadges.filter(badge => badge.condition(stats));
    const newlyUnlocked = unlocked.filter(badge => 
      !unlockedBadges.some(existing => existing.id === badge.id)
    );

    setUnlockedBadges(unlocked);
    setBadges(allBadges);

    // Show notification for newly unlocked badges
    if (newlyUnlocked.length > 0) {
      setRecentlyUnlocked(newlyUnlocked[0]);
      setTimeout(() => setRecentlyUnlocked(null), 5000);
    }
  }, [userStats]);

  const getRarityColor = (rarity) => {
    switch(rarity) {
      case 'common': return '#10b981';
      case 'uncommon': return '#3b82f6';
      case 'rare': return '#8b5cf6';
      case 'epic': return '#f59e0b';
      case 'legendary': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getRarityGlow = (rarity) => {
    switch(rarity) {
      case 'common': return '0 0 20px rgba(16, 185, 129, 0.3)';
      case 'uncommon': return '0 0 20px rgba(59, 130, 246, 0.3)';
      case 'rare': return '0 0 20px rgba(139, 92, 246, 0.3)';
      case 'epic': return '0 0 20px rgba(245, 158, 11, 0.3)';
      case 'legendary': return '0 0 20px rgba(239, 68, 68, 0.3)';
      default: return 'none';
    }
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'milestone': return '🎯';
      case 'performance': return '🏃';
      case 'achievement': return '🏆';
      case 'progress': return '📈';
      case 'special': return '✨';
      case 'social': return '👥';
      default: return '🏅';
    }
  };

  const groupedBadges = badges.reduce((groups, badge) => {
    if (!groups[badge.category]) {
      groups[badge.category] = [];
    }
    groups[badge.category].push(badge);
    return groups;
  }, {});

  return (
    <div className="profile-badges">
      {/* Recently Unlocked Notification */}
      {recentlyUnlocked && (
        <div className="badge-notification">
          <div className="notification-content">
            <div className="notification-icon">🎉</div>
            <div className="notification-text">
              <h3>Badge Unlocked!</h3>
              <p>{recentlyUnlocked.name}</p>
            </div>
            <div 
              className="notification-badge"
              style={{
                backgroundColor: getRarityColor(recentlyUnlocked.rarity),
                boxShadow: getRarityGlow(recentlyUnlocked.rarity)
              }}
            >
              <span className="badge-icon">{recentlyUnlocked.icon}</span>
            </div>
          </div>
        </div>
      )}

      {/* Badges Header */}
      <div className="badges-header">
        <h2>Your Achievements</h2>
        <div className="badges-summary">
          <div className="summary-stat">
            <span className="stat-number">{unlockedBadges.length}</span>
            <span className="stat-label">Badges Earned</span>
          </div>
          <div className="summary-stat">
            <span className="stat-number">{badges.length - unlockedBadges.length}</span>
            <span className="stat-label">To Unlock</span>
          </div>
          <div className="summary-stat">
            <span className="stat-number">
              {Math.round((unlockedBadges.length / badges.length) * 100)}%
            </span>
            <span className="stat-label">Complete</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{
              width: `${(unlockedBadges.length / badges.length) * 100}%`
            }}
          ></div>
        </div>
        <p className="progress-text">
          {unlockedBadges.length} of {badges.length} badges unlocked
        </p>
      </div>

      {/* Badge Categories */}
      <div className="badge-categories">
        {Object.entries(groupedBadges).map(([category, categoryBadges]) => (
          <div key={category} className="badge-category">
            <div className="category-header">
              <span className="category-icon">{getCategoryIcon(category)}</span>
              <h3 className="category-title">
                {category.charAt(0).toUpperCase() + category.slice(1)} Badges
              </h3>
              <span className="category-count">
                {categoryBadges.filter(badge => 
                  unlockedBadges.some(unlocked => unlocked.id === badge.id)
                ).length} / {categoryBadges.length}
              </span>
            </div>
            
            <div className="badges-grid">
              {categoryBadges.map(badge => {
                const isUnlocked = unlockedBadges.some(unlocked => unlocked.id === badge.id);
                
                return (
                  <div 
                    key={badge.id} 
                    className={`badge-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                  >
                    <div 
                      className="badge-icon-container"
                      style={{
                        backgroundColor: isUnlocked ? getRarityColor(badge.rarity) : '#e5e7eb',
                        boxShadow: isUnlocked ? getRarityGlow(badge.rarity) : 'none'
                      }}
                    >
                      <span className="badge-icon">
                        {isUnlocked ? badge.icon : '🔒'}
                      </span>
                    </div>
                    
                    <div className="badge-info">
                      <h4 className="badge-name">
                        {isUnlocked ? badge.name : '???'}
                      </h4>
                      <p className="badge-description">
                        {isUnlocked ? badge.description : 'Complete requirements to unlock'}
                      </p>
                      <div className="badge-meta">
                        <span 
                          className="badge-rarity"
                          style={{
                            color: isUnlocked ? getRarityColor(badge.rarity) : '#9ca3af'
                          }}
                        >
                          {badge.rarity.charAt(0).toUpperCase() + badge.rarity.slice(1)}
                        </span>
                        {isUnlocked && (
                          <span className="unlock-date">
                            Unlocked recently
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {isUnlocked && (
                      <div className="badge-actions">
                        <button className="share-badge-btn">
                          📱 Share
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Rarity Legend */}
      <div className="rarity-legend">
        <h3>Badge Rarity</h3>
        <div className="rarity-items">
          {['common', 'uncommon', 'rare', 'epic', 'legendary'].map(rarity => (
            <div key={rarity} className="rarity-item">
              <div 
                className="rarity-color"
                style={{backgroundColor: getRarityColor(rarity)}}
              ></div>
              <span className="rarity-name">
                {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Next Badge Preview */}
      <div className="next-badge-preview">
        <h3>🎯 Next Badge to Unlock</h3>
        {(() => {
          const nextBadge = badges.find(badge => 
            !unlockedBadges.some(unlocked => unlocked.id === badge.id)
          );
          
          if (!nextBadge) {
            return (
              <div className="all-badges-unlocked">
                <span className="celebration-icon">🎉</span>
                <p>Congratulations! You've unlocked all available badges!</p>
              </div>
            );
          }
          
          return (
            <div className="next-badge-card">
              <div className="next-badge-icon">
                {nextBadge.icon}
              </div>
              <div className="next-badge-info">
                <h4>{nextBadge.name}</h4>
                <p>{nextBadge.description}</p>
                <div className="progress-hint">
                  <span>Keep training to unlock this badge!</span>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default ProfileBadges;
