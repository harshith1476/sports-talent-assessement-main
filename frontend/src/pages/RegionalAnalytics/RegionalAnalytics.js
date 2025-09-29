import React, { useState, useEffect } from 'react';
import './RegionalAnalytics.css';

const RegionalAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedSport, setSelectedSport] = useState('all');
  const [loading, setLoading] = useState(true);

  // Mock analytics data
  useEffect(() => {
    setTimeout(() => {
      setAnalyticsData({
        nationalOverview: {
          totalAthletes: 125000,
          statesActive: 28,
          topPerformingStates: ['Punjab', 'Haryana', 'Kerala', 'Maharashtra', 'Karnataka'],
          emergingTalents: 2847
        },
        stateData: {
          'Punjab': {
            athletes: 8500,
            avgPerformance: 87,
            topSports: ['Wrestling', 'Athletics', 'Boxing'],
            talentDensity: 'Very High',
            facilities: 45,
            coaches: 120,
            demographics: {
              ageGroups: {
                '10-15': 35,
                '16-20': 40,
                '21-25': 20,
                '26+': 5
              },
              gender: { male: 65, female: 35 }
            }
          },
          'Haryana': {
            athletes: 7200,
            avgPerformance: 85,
            topSports: ['Boxing', 'Wrestling', 'Athletics'],
            talentDensity: 'Very High',
            facilities: 38,
            coaches: 95,
            demographics: {
              ageGroups: {
                '10-15': 32,
                '16-20': 42,
                '21-25': 21,
                '26+': 5
              },
              gender: { male: 68, female: 32 }
            }
          },
          'Kerala': {
            athletes: 6800,
            avgPerformance: 83,
            topSports: ['Athletics', 'Football', 'Badminton'],
            talentDensity: 'High',
            facilities: 42,
            coaches: 88,
            demographics: {
              ageGroups: {
                '10-15': 38,
                '16-20': 35,
                '21-25': 22,
                '26+': 5
              },
              gender: { male: 58, female: 42 }
            }
          },
          'Maharashtra': {
            athletes: 9200,
            avgPerformance: 82,
            topSports: ['Athletics', 'Swimming', 'Badminton'],
            talentDensity: 'High',
            facilities: 52,
            coaches: 140,
            demographics: {
              ageGroups: {
                '10-15': 33,
                '16-20': 38,
                '21-25': 24,
                '26+': 5
              },
              gender: { male: 62, female: 38 }
            }
          },
          'Karnataka': {
            athletes: 7800,
            avgPerformance: 81,
            topSports: ['Badminton', 'Athletics', 'Swimming'],
            talentDensity: 'High',
            facilities: 48,
            coaches: 115,
            demographics: {
              ageGroups: {
                '10-15': 36,
                '16-20': 37,
                '21-25': 22,
                '26+': 5
              },
              gender: { male: 60, female: 40 }
            }
          }
        },
        sportAnalytics: {
          'Athletics': {
            totalAthletes: 35000,
            topStates: ['Punjab', 'Haryana', 'Kerala'],
            avgPerformance: 78,
            growthRate: 12
          },
          'Wrestling': {
            totalAthletes: 18000,
            topStates: ['Punjab', 'Haryana', 'Uttar Pradesh'],
            avgPerformance: 82,
            growthRate: 8
          },
          'Boxing': {
            totalAthletes: 15000,
            topStates: ['Haryana', 'Punjab', 'Assam'],
            avgPerformance: 80,
            growthRate: 15
          },
          'Badminton': {
            totalAthletes: 22000,
            topStates: ['Karnataka', 'Andhra Pradesh', 'Tamil Nadu'],
            avgPerformance: 76,
            growthRate: 18
          },
          'Swimming': {
            totalAthletes: 12000,
            topStates: ['Karnataka', 'Maharashtra', 'Delhi'],
            avgPerformance: 74,
            growthRate: 22
          }
        },
        trends: {
          monthlyGrowth: [
            { month: 'Jan', athletes: 115000 },
            { month: 'Feb', athletes: 117000 },
            { month: 'Mar', athletes: 119000 },
            { month: 'Apr', athletes: 121000 },
            { month: 'May', athletes: 123000 },
            { month: 'Jun', athletes: 125000 }
          ],
          performanceImprovement: {
            'Punjab': 8.5,
            'Haryana': 7.2,
            'Kerala': 6.8,
            'Maharashtra': 5.9,
            'Karnataka': 6.1
          }
        }
      });
      setLoading(false);
    }, 1000);
  }, []);

  const sports = ['all', 'Athletics', 'Wrestling', 'Boxing', 'Badminton', 'Swimming'];

  const getTalentDensityColor = (density) => {
    switch(density) {
      case 'Very High': return '#dc2626';
      case 'High': return '#ea580c';
      case 'Medium': return '#fbbf24';
      case 'Low': return '#10b981';
      default: return '#6b7280';
    }
  };

  if (loading) {
    return (
      <div className="regional-analytics">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Analyzing regional performance data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="regional-analytics">
      {/* Header */}
      <div className="analytics-header">
        <div className="container">
          <h1>Regional & Demographic Analytics</h1>
          <p>Comprehensive analysis of sports talent distribution across India</p>
        </div>
      </div>

      {/* National Overview */}
      <div className="national-overview">
        <div className="container">
          <h2>National Overview</h2>
          <div className="overview-grid">
            <div className="overview-card">
              <div className="card-icon">👥</div>
              <div className="card-content">
                <h3>{analyticsData.nationalOverview.totalAthletes.toLocaleString()}</h3>
                <p>Total Athletes</p>
              </div>
            </div>
            <div className="overview-card">
              <div className="card-icon">🗺️</div>
              <div className="card-content">
                <h3>{analyticsData.nationalOverview.statesActive}</h3>
                <p>Active States</p>
              </div>
            </div>
            <div className="overview-card">
              <div className="card-icon">⭐</div>
              <div className="card-content">
                <h3>{analyticsData.nationalOverview.emergingTalents.toLocaleString()}</h3>
                <p>Emerging Talents</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sport Filter */}
      <div className="sport-filter">
        <div className="container">
          <h3>Filter by Sport:</h3>
          <div className="filter-buttons">
            {sports.map(sport => (
              <button
                key={sport}
                className={`filter-btn ${selectedSport === sport ? 'active' : ''}`}
                onClick={() => setSelectedSport(sport)}
              >
                {sport === 'all' ? 'All Sports' : sport}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* State Performance Map */}
      <div className="state-performance">
        <div className="container">
          <h2>State-wise Performance Analysis</h2>
          <div className="states-grid">
            {Object.entries(analyticsData.stateData).map(([state, data]) => (
              <div 
                key={state} 
                className={`state-card ${selectedState === state ? 'selected' : ''}`}
                onClick={() => setSelectedState(selectedState === state ? null : state)}
              >
                <div className="state-header">
                  <h3>{state}</h3>
                  <div 
                    className="talent-density"
                    style={{backgroundColor: getTalentDensityColor(data.talentDensity)}}
                  >
                    {data.talentDensity}
                  </div>
                </div>
                <div className="state-stats">
                  <div className="stat">
                    <span className="stat-value">{data.athletes.toLocaleString()}</span>
                    <span className="stat-label">Athletes</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{data.avgPerformance}%</span>
                    <span className="stat-label">Avg Performance</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{data.facilities}</span>
                    <span className="stat-label">Facilities</span>
                  </div>
                </div>
                <div className="top-sports">
                  <h4>Top Sports:</h4>
                  <div className="sports-tags">
                    {data.topSports.map((sport, index) => (
                      <span key={index} className="sport-tag">{sport}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed State Analysis */}
      {selectedState && (
        <div className="detailed-analysis">
          <div className="container">
            <h2>Detailed Analysis: {selectedState}</h2>
            <div className="analysis-grid">
              <div className="demographics-card">
                <h3>Demographics</h3>
                <div className="demo-section">
                  <h4>Age Distribution</h4>
                  <div className="age-bars">
                    {Object.entries(analyticsData.stateData[selectedState].demographics.ageGroups).map(([age, percentage]) => (
                      <div key={age} className="age-bar">
                        <span className="age-label">{age}</span>
                        <div className="bar-container">
                          <div 
                            className="bar-fill" 
                            style={{width: `${percentage}%`}}
                          ></div>
                        </div>
                        <span className="percentage">{percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="demo-section">
                  <h4>Gender Distribution</h4>
                  <div className="gender-chart">
                    <div className="gender-item">
                      <span className="gender-label">Male</span>
                      <div className="gender-bar">
                        <div 
                          className="gender-fill male" 
                          style={{width: `${analyticsData.stateData[selectedState].demographics.gender.male}%`}}
                        ></div>
                      </div>
                      <span>{analyticsData.stateData[selectedState].demographics.gender.male}%</span>
                    </div>
                    <div className="gender-item">
                      <span className="gender-label">Female</span>
                      <div className="gender-bar">
                        <div 
                          className="gender-fill female" 
                          style={{width: `${analyticsData.stateData[selectedState].demographics.gender.female}%`}}
                        ></div>
                      </div>
                      <span>{analyticsData.stateData[selectedState].demographics.gender.female}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="infrastructure-card">
                <h3>Infrastructure</h3>
                <div className="infra-stats">
                  <div className="infra-item">
                    <div className="infra-icon">🏟️</div>
                    <div className="infra-details">
                      <h4>{analyticsData.stateData[selectedState].facilities}</h4>
                      <p>Training Facilities</p>
                    </div>
                  </div>
                  <div className="infra-item">
                    <div className="infra-icon">👨‍🏫</div>
                    <div className="infra-details">
                      <h4>{analyticsData.stateData[selectedState].coaches}</h4>
                      <p>Certified Coaches</p>
                    </div>
                  </div>
                  <div className="infra-item">
                    <div className="infra-icon">📈</div>
                    <div className="infra-details">
                      <h4>{analyticsData.trends.performanceImprovement[selectedState]}%</h4>
                      <p>Performance Growth</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sport-wise Analytics */}
      <div className="sport-analytics">
        <div className="container">
          <h2>Sport-wise Performance</h2>
          <div className="sport-cards">
            {Object.entries(analyticsData.sportAnalytics).map(([sport, data]) => (
              <div key={sport} className="sport-analytics-card">
                <h3>{sport}</h3>
                <div className="sport-stats">
                  <div className="sport-stat">
                    <span className="stat-number">{data.totalAthletes.toLocaleString()}</span>
                    <span className="stat-desc">Athletes</span>
                  </div>
                  <div className="sport-stat">
                    <span className="stat-number">{data.avgPerformance}%</span>
                    <span className="stat-desc">Avg Performance</span>
                  </div>
                  <div className="sport-stat">
                    <span className="stat-number">+{data.growthRate}%</span>
                    <span className="stat-desc">Growth Rate</span>
                  </div>
                </div>
                <div className="top-states-list">
                  <h4>Top Performing States:</h4>
                  <ul>
                    {data.topStates.map((state, index) => (
                      <li key={index}>{state}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Growth Trends */}
      <div className="growth-trends">
        <div className="container">
          <h2>Growth Trends</h2>
          <div className="trends-chart">
            <h3>Monthly Athlete Registration</h3>
            <div className="chart-container">
              {analyticsData.trends.monthlyGrowth.map((data, index) => (
                <div key={index} className="chart-bar">
                  <div 
                    className="bar" 
                    style={{
                      height: `${(data.athletes / 125000) * 100}%`
                    }}
                  ></div>
                  <span className="month-label">{data.month}</span>
                  <span className="value-label">{(data.athletes / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Insights & Recommendations */}
      <div className="insights-section">
        <div className="container">
          <h2>Key Insights & Recommendations</h2>
          <div className="insights-grid">
            <div className="insight-card">
              <h3>🎯 Talent Hotspots</h3>
              <p>Punjab and Haryana continue to dominate in combat sports, while Southern states show strong performance in technical sports like Badminton and Swimming.</p>
            </div>
            <div className="insight-card">
              <h3>📊 Growth Opportunities</h3>
              <p>Eastern and Northeastern states show untapped potential. Increased infrastructure investment could yield significant talent discovery.</p>
            </div>
            <div className="insight-card">
              <h3>⚖️ Gender Balance</h3>
              <p>Female participation is growing but still needs improvement. Kerala and Karnataka lead in gender-balanced participation.</p>
            </div>
            <div className="insight-card">
              <h3>🏗️ Infrastructure Needs</h3>
              <p>Coach-to-athlete ratio varies significantly across states. Standardized training programs could improve overall performance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionalAnalytics;
