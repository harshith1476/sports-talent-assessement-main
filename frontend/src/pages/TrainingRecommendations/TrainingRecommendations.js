import React, { useState, useEffect } from 'react';
import './TrainingRecommendations.css';
import Translate from '../../components/Translate/Translate';

const TrainingRecommendations = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('workouts');
  const [loading, setLoading] = useState(true);

  // Mock user data - in real app, this would come from API
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUserProfile({
        name: "Athlete Name",
        sport: "Athletics",
        level: "Intermediate",
        testResults: {
          speed: 85,
          strength: 78,
          endurance: 82,
          agility: 88,
          coordination: 75
        },
        weaknesses: ["strength", "coordination"],
        strengths: ["agility", "speed"]
      });

      setRecommendations({
        workouts: [
          {
            id: 1,
            title: "Speed Enhancement Training",
            duration: "45 mins",
            difficulty: "Intermediate",
            focus: "Speed & Agility",
            exercises: ["Sprint Intervals", "Ladder Drills", "Cone Weaving"],
            description: "Improve your sprint speed and reaction time with targeted drills."
          },
          {
            id: 2,
            title: "Strength Building Program",
            duration: "60 mins",
            difficulty: "Beginner",
            focus: "Core Strength",
            exercises: ["Squats", "Deadlifts", "Push-ups", "Planks"],
            description: "Build foundational strength to support your athletic performance."
          },
          {
            id: 3,
            title: "Coordination & Balance",
            duration: "30 mins",
            difficulty: "Intermediate",
            focus: "Motor Skills",
            exercises: ["Balance Board", "Reaction Drills", "Hand-Eye Coordination"],
            description: "Enhance your coordination and balance for better athletic control."
          }
        ],
        drills: [
          {
            id: 1,
            title: "Sprint Start Technique",
            type: "Speed",
            equipment: "Starting blocks",
            steps: ["Set position", "Ready stance", "Explosive start", "Acceleration phase"],
            videoUrl: "#",
            description: "Perfect your sprint start for maximum acceleration."
          },
          {
            id: 2,
            title: "Agility Ladder Patterns",
            type: "Agility",
            equipment: "Agility ladder",
            steps: ["In-in-out-out", "Lateral shuffle", "Icky shuffle", "Two-in-one-out"],
            videoUrl: "#",
            description: "Improve foot speed and coordination with ladder drills."
          },
          {
            id: 3,
            title: "Plyometric Box Jumps",
            type: "Power",
            equipment: "Plyometric box",
            steps: ["Approach box", "Jump explosively", "Land softly", "Step down safely"],
            videoUrl: "#",
            description: "Develop explosive power for jumping and sprinting."
          }
        ],
        nutrition: [
          {
            id: 1,
            title: "Pre-Training Meal",
            timing: "2-3 hours before",
            foods: ["Oatmeal with banana", "Whole grain toast", "Greek yogurt"],
            benefits: "Sustained energy release",
            calories: "300-400 kcal"
          },
          {
            id: 2,
            title: "Post-Training Recovery",
            timing: "Within 30 minutes",
            foods: ["Protein shake", "Chocolate milk", "Banana with peanut butter"],
            benefits: "Muscle recovery and glycogen replenishment",
            calories: "200-300 kcal"
          },
          {
            id: 3,
            title: "Daily Hydration Plan",
            timing: "Throughout day",
            foods: ["Water", "Coconut water", "Electrolyte drinks"],
            benefits: "Optimal hydration and performance",
            calories: "0-50 kcal"
          }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  const categories = [
    { id: 'workouts', label: 'Workouts', icon: '💪' },
    { id: 'drills', label: 'Drills', icon: '🏃' },
    { id: 'nutrition', label: 'Nutrition', icon: '🥗' }
  ];

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return '#28a745';
      case 'Intermediate': return '#ffc107';
      case 'Advanced': return '#dc3545';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return (
      <div className="training-recommendations">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Analyzing your performance data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="training-recommendations">
      {/* Header Section */}
      <div className="recommendations-header">
        <div className="container">
          <h1>Personalized Training Recommendations</h1>
          <p>AI-powered suggestions based on your performance analysis</p>
          
          {userProfile && (
            <div className="profile-summary">
              <div className="profile-info">
                <h3>Welcome back, {userProfile.name}!</h3>
                <div className="profile-stats">
                  <span className="sport-badge">{userProfile.sport}</span>
                  <span className="level-badge">{userProfile.level}</span>
                </div>
              </div>
              
              <div className="performance-overview">
                <h4>Your Performance Snapshot</h4>
                <div className="stats-grid">
                  {Object.entries(userProfile.testResults).map(([key, value]) => (
                    <div key={key} className="stat-item">
                      <div className="stat-value" style={{color: value >= 80 ? '#28a745' : value >= 60 ? '#ffc107' : '#dc3545'}}>
                        {value}%
                      </div>
                      <div className="stat-label">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Category Navigation */}
      <div className="category-nav">
        <div className="container">
          <div className="nav-buttons">
            {categories.map(category => (
              <button
                key={category.id}
                className={`nav-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="nav-icon">{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations Content */}
      <div className="recommendations-content">
        <div className="container">
          {selectedCategory === 'workouts' && (
            <div className="workouts-section">
              <h2>Recommended Workouts</h2>
              <div className="recommendations-grid">
                {recommendations.workouts.map(workout => (
                  <div key={workout.id} className="recommendation-card">
                    <div className="card-header">
                      <h3>{workout.title}</h3>
                      <span 
                        className="difficulty-badge"
                        style={{backgroundColor: getDifficultyColor(workout.difficulty)}}
                      >
                        {workout.difficulty}
                      </span>
                    </div>
                    <div className="card-meta">
                      <span className="duration">⏱️ {workout.duration}</span>
                      <span className="focus">🎯 {workout.focus}</span>
                    </div>
                    <p className="description">{workout.description}</p>
                    <div className="exercises-list">
                      <h4>Key Exercises:</h4>
                      <ul>
                        {workout.exercises.map((exercise, index) => (
                          <li key={index}>{exercise}</li>
                        ))}
                      </ul>
                    </div>
                    <button className="start-workout-btn">Start Workout</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedCategory === 'drills' && (
            <div className="drills-section">
              <h2>Skill Development Drills</h2>
              <div className="recommendations-grid">
                {recommendations.drills.map(drill => (
                  <div key={drill.id} className="recommendation-card">
                    <div className="card-header">
                      <h3>{drill.title}</h3>
                      <span className="type-badge">{drill.type}</span>
                    </div>
                    <div className="equipment-info">
                      <strong>Equipment:</strong> {drill.equipment}
                    </div>
                    <p className="description">{drill.description}</p>
                    <div className="steps-list">
                      <h4>Steps:</h4>
                      <ol>
                        {drill.steps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div className="drill-actions">
                      <button className="watch-video-btn">📹 Watch Demo</button>
                      <button className="add-to-routine-btn">➕ Add to Routine</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedCategory === 'nutrition' && (
            <div className="nutrition-section">
              <h2>Nutrition Guidelines</h2>
              <div className="recommendations-grid">
                {recommendations.nutrition.map(plan => (
                  <div key={plan.id} className="recommendation-card">
                    <div className="card-header">
                      <h3>{plan.title}</h3>
                      <span className="timing-badge">{plan.timing}</span>
                    </div>
                    <div className="nutrition-info">
                      <div className="calories">
                        <strong>Calories:</strong> {plan.calories}
                      </div>
                      <div className="benefits">
                        <strong>Benefits:</strong> {plan.benefits}
                      </div>
                    </div>
                    <div className="foods-list">
                      <h4>Recommended Foods:</h4>
                      <ul>
                        {plan.foods.map((food, index) => (
                          <li key={index}>{food}</li>
                        ))}
                      </ul>
                    </div>
                    <button className="save-plan-btn">💾 Save to Meal Plan</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="ai-insights">
        <div className="container">
          <h2>🤖 AI Performance Insights</h2>
          <div className="insights-grid">
            <div className="insight-card strength">
              <h3>Your Strengths</h3>
              <ul>
                {userProfile?.strengths.map((strength, index) => (
                  <li key={index}>✅ {strength.charAt(0).toUpperCase() + strength.slice(1)}</li>
                ))}
              </ul>
            </div>
            <div className="insight-card weakness">
              <h3>Areas for Improvement</h3>
              <ul>
                {userProfile?.weaknesses.map((weakness, index) => (
                  <li key={index}>🎯 {weakness.charAt(0).toUpperCase() + weakness.slice(1)}</li>
                ))}
              </ul>
            </div>
            <div className="insight-card recommendation">
              <h3>This Week's Focus</h3>
              <p>Based on your recent performance, we recommend focusing on <strong>strength training</strong> and <strong>coordination drills</strong> to maximize your athletic potential.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingRecommendations;
