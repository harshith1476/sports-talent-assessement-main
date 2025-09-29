import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './SportsCategory.css';

const SportsCategory = () => {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedSport, setSelectedSport] = useState(null);

  const sportsCategories = [
    {
      id: 'athletics',
      name: 'Athletics',
      icon: 'fas fa-running',
      description: 'Track and field events including sprints, distance running, jumping, and throwing',
      tests: ['100m Sprint', '800m Run', '1500m Run', 'Long Jump', 'High Jump', 'Shot Put'],
      color: '#e74c3c',
      overview: 'Athletics is the foundation of all sports, encompassing track and field events that test speed, endurance, strength, and technique. It\'s often called the "mother of all sports" as it develops fundamental movement patterns essential for athletic performance.',
      keySkills: ['Speed & Acceleration', 'Endurance', 'Power & Strength', 'Coordination', 'Mental Toughness', 'Technique Mastery'],
      trainingTips: [
        'Start with proper warm-up and cool-down routines to prevent injuries',
        'Focus on running form and technique before increasing speed or distance',
        'Incorporate strength training to improve power and prevent injuries',
        'Practice event-specific drills regularly to master technique',
        'Maintain a balanced diet rich in carbohydrates and proteins',
        'Get adequate rest and recovery between training sessions'
      ],
      careerPaths: [
        { title: 'Professional Athlete', description: 'Compete at national and international levels in track and field events' },
        { title: 'Athletics Coach', description: 'Train and mentor upcoming athletes in various track and field disciplines' },
        { title: 'Sports Scientist', description: 'Research and develop training methodologies for athletic performance' },
        { title: 'Physical Education Teacher', description: 'Teach athletics and fitness in schools and educational institutions' }
      ],
      requirements: {
        physical: ['Cardiovascular endurance', 'Muscular strength', 'Speed and agility', 'Flexibility'],
        mental: ['Focus and concentration', 'Goal-oriented mindset', 'Resilience', 'Competitive spirit'],
        technical: ['Proper running form', 'Event-specific techniques', 'Starting techniques', 'Pacing strategies']
      },
      gettingStarted: [
        'Join a local athletics club or track team to get proper guidance',
        'Start with basic running and gradually increase distance and intensity',
        'Learn proper techniques for your chosen events from qualified coaches',
        'Participate in local competitions to gain experience and confidence',
        'Focus on overall fitness and gradually specialize in specific events'
      ]
    },
    {
      id: 'swimming',
      name: 'Swimming',
      icon: 'fas fa-swimmer',
      description: 'Aquatic sports focusing on speed, endurance, and technique in water',
      tests: ['50m Freestyle', '100m Freestyle', '200m Individual Medley', 'Endurance Test'],
      color: '#3498db',
      overview: 'Swimming is a full-body, low-impact sport that develops cardiovascular fitness, muscular strength, and technical precision. It\'s one of the most complete forms of exercise, engaging multiple muscle groups while being gentle on joints.',
      keySkills: ['Stroke Technique', 'Breathing Control', 'Body Position', 'Endurance', 'Speed', 'Race Strategy'],
      trainingTips: [
        'Master proper breathing techniques for each stroke',
        'Focus on body position and streamlining to reduce drag',
        'Practice stroke technique with slow, controlled movements',
        'Build endurance gradually with longer swimming sessions',
        'Use pool equipment like kickboards and pull buoys for specific training',
        'Work on starts and turns to improve race times'
      ],
      careerPaths: [
        { title: 'Competitive Swimmer', description: 'Compete in national and international swimming competitions' },
        { title: 'Swimming Coach', description: 'Train swimmers and teach proper techniques and strategies' },
        { title: 'Aquatic Therapist', description: 'Use swimming for rehabilitation and therapeutic purposes' },
        { title: 'Lifeguard/Water Safety', description: 'Ensure safety at pools, beaches, and aquatic facilities' }
      ],
      requirements: {
        physical: ['Cardiovascular fitness', 'Upper body strength', 'Core stability', 'Flexibility'],
        mental: ['Rhythm and timing', 'Focus underwater', 'Race strategy', 'Perseverance'],
        technical: ['Stroke mechanics', 'Breathing patterns', 'Starts and turns', 'Pacing']
      },
      gettingStarted: [
        'Learn basic water safety and floating techniques first',
        'Master one stroke at a time, starting with freestyle',
        'Join a swimming club or take lessons from certified instructors',
        'Practice regularly to build water confidence and endurance',
        'Gradually learn all four competitive strokes and individual medley'
      ]
    },
    {
      id: 'gymnastics',
      name: 'Gymnastics',
      icon: 'fas fa-child',
      description: 'Artistic and rhythmic gymnastics emphasizing flexibility, strength, and coordination',
      tests: ['Flexibility Test', 'Balance Beam', 'Floor Exercise', 'Strength Assessment'],
      color: '#9b59b6',
      overview: 'Gymnastics is an artistic sport that combines strength, flexibility, agility, coordination, and grace. It develops exceptional body awareness and control while building character through discipline and perseverance.',
      keySkills: ['Flexibility', 'Strength', 'Balance', 'Coordination', 'Spatial Awareness', 'Artistic Expression'],
      trainingTips: [
        'Develop flexibility through daily stretching routines',
        'Build core and upper body strength for apparatus work',
        'Practice basic skills repeatedly to build muscle memory',
        'Work on balance and coordination with simple exercises',
        'Learn to fall safely and overcome fear of new skills',
        'Focus on proper form and technique over difficulty'
      ],
      careerPaths: [
        { title: 'Competitive Gymnast', description: 'Compete in artistic or rhythmic gymnastics at various levels' },
        { title: 'Gymnastics Coach', description: 'Teach and train gymnasts in proper techniques and routines' },
        { title: 'Choreographer', description: 'Create artistic routines for gymnastics and other sports' },
        { title: 'Physical Therapist', description: 'Use gymnastics knowledge for rehabilitation and injury prevention' }
      ],
      requirements: {
        physical: ['Exceptional flexibility', 'Strength-to-weight ratio', 'Balance and coordination', 'Agility'],
        mental: ['Fearlessness', 'Attention to detail', 'Artistic sense', 'Mental toughness'],
        technical: ['Apparatus-specific skills', 'Body positioning', 'Landing techniques', 'Routine composition']
      },
      gettingStarted: [
        'Start with basic flexibility and strength exercises at home',
        'Enroll in beginner gymnastics classes at a certified gym',
        'Learn fundamental skills like rolls, cartwheels, and handstands',
        'Focus on developing strength and flexibility before advanced skills',
        'Practice regularly and be patient with skill progression'
      ]
    },
    {
      id: 'weightlifting',
      name: 'Weightlifting',
      icon: 'fas fa-dumbbell',
      description: 'Olympic weightlifting and powerlifting focusing on maximum strength',
      tests: ['Deadlift', 'Squat', 'Bench Press', 'Clean & Jerk', 'Snatch'],
      color: '#e67e22',
      overview: 'Weightlifting is the ultimate test of human strength and power, combining technical precision with explosive force. It builds not only physical strength but also mental fortitude and discipline.',
      keySkills: ['Maximum Strength', 'Power Development', 'Technical Precision', 'Mental Focus', 'Body Mechanics', 'Progressive Overload'],
      trainingTips: [
        'Master proper form before adding weight to prevent injuries',
        'Follow a structured progressive overload program',
        'Focus on compound movements that work multiple muscle groups',
        'Ensure adequate rest and recovery between heavy training sessions',
        'Maintain proper nutrition to support strength gains',
        'Work with experienced coaches to learn Olympic lift techniques'
      ],
      careerPaths: [
        { title: 'Competitive Weightlifter', description: 'Compete in Olympic weightlifting or powerlifting competitions' },
        { title: 'Strength Coach', description: 'Train athletes and individuals in strength and conditioning' },
        { title: 'Personal Trainer', description: 'Help clients achieve fitness goals through resistance training' },
        { title: 'Sports Performance Specialist', description: 'Develop strength programs for athletes in various sports' }
      ],
      requirements: {
        physical: ['Muscular strength', 'Power output', 'Mobility and flexibility', 'Core stability'],
        mental: ['Focus and concentration', 'Goal-oriented mindset', 'Pain tolerance', 'Patience'],
        technical: ['Lifting mechanics', 'Breathing techniques', 'Progressive programming', 'Recovery methods']
      },
      gettingStarted: [
        'Learn basic movement patterns with bodyweight exercises',
        'Start with light weights and focus on proper form',
        'Join a gym with qualified trainers and proper equipment',
        'Follow a beginner-friendly strength training program',
        'Gradually progress in weight while maintaining perfect technique'
      ]
    },
    {
      id: 'boxing',
      name: 'Boxing',
      icon: 'fas fa-fist-raised',
      description: 'Combat sport emphasizing speed, power, and defensive techniques',
      tests: ['Punch Power', 'Speed Test', 'Endurance Round', 'Footwork Assessment'],
      color: '#34495e',
      overview: 'Boxing is the "sweet science" that combines physical conditioning with mental strategy. It develops hand-eye coordination, cardiovascular fitness, and mental toughness while teaching discipline and respect.',
      keySkills: ['Punching Technique', 'Footwork', 'Defense', 'Hand-Eye Coordination', 'Cardiovascular Endurance', 'Ring Strategy'],
      trainingTips: [
        'Master basic stance and footwork before learning punches',
        'Practice shadow boxing to improve form and combinations',
        'Use heavy bags, speed bags, and double-end bags for different skills',
        'Develop cardiovascular endurance through running and interval training',
        'Learn proper defensive techniques to avoid injuries',
        'Spar only under supervision with proper protective gear'
      ],
      careerPaths: [
        { title: 'Professional Boxer', description: 'Compete professionally in amateur or professional boxing' },
        { title: 'Boxing Coach/Trainer', description: 'Train boxers and teach boxing techniques and strategy' },
        { title: 'Fitness Boxing Instructor', description: 'Teach boxing for fitness and self-defense purposes' },
        { title: 'Combat Sports Referee', description: 'Officiate boxing matches and ensure fair competition' }
      ],
      requirements: {
        physical: ['Hand speed', 'Punching power', 'Cardiovascular endurance', 'Agility and footwork'],
        mental: ['Mental toughness', 'Strategic thinking', 'Focus under pressure', 'Confidence'],
        technical: ['Punch combinations', 'Defensive movements', 'Ring positioning', 'Timing and distance']
      },
      gettingStarted: [
        'Find a reputable boxing gym with experienced trainers',
        'Start with basic fitness and conditioning exercises',
        'Learn fundamental stance, footwork, and basic punches',
        'Practice on heavy bags and focus mitts with proper form',
        'Build up conditioning gradually before considering sparring'
      ]
    },
    {
      id: 'wrestling',
      name: 'Wrestling',
      icon: 'fas fa-hand-rock',
      description: 'Grappling sport focusing on technique, strength, and mental toughness',
      tests: ['Grip Strength', 'Takedown Test', 'Endurance Match', 'Flexibility'],
      color: '#27ae60',
      overview: 'Wrestling is one of the oldest combat sports, emphasizing technique, leverage, and mental toughness over brute strength. It develops exceptional body awareness, problem-solving skills, and character.',
      keySkills: ['Grappling Technique', 'Balance', 'Leverage', 'Mental Toughness', 'Flexibility', 'Explosive Power'],
      trainingTips: [
        'Focus on mastering basic takedowns and escapes first',
        'Develop grip strength and hand fighting skills',
        'Practice drilling techniques repeatedly to build muscle memory',
        'Build cardiovascular endurance through intense training',
        'Work on flexibility and mobility to prevent injuries',
        'Study match footage to understand strategy and positioning'
      ],
      careerPaths: [
        { title: 'Competitive Wrestler', description: 'Compete in freestyle, Greco-Roman, or folkstyle wrestling' },
        { title: 'Wrestling Coach', description: 'Train wrestlers and develop their technical and mental skills' },
        { title: 'MMA Fighter', description: 'Use wrestling as a base for mixed martial arts competition' },
        { title: 'Law Enforcement', description: 'Apply grappling skills in police or security work' }
      ],
      requirements: {
        physical: ['Functional strength', 'Cardiovascular endurance', 'Flexibility', 'Balance and coordination'],
        mental: ['Mental toughness', 'Problem-solving', 'Competitive drive', 'Discipline'],
        technical: ['Takedown techniques', 'Ground control', 'Escape methods', 'Match strategy']
      },
      gettingStarted: [
        'Join a wrestling club or team with qualified coaches',
        'Start with basic conditioning and flexibility training',
        'Learn fundamental positions and basic takedowns',
        'Practice with partners of similar skill level',
        'Compete in local tournaments to gain experience'
      ]
    },
    {
      id: 'badminton',
      name: 'Badminton',
      icon: 'fas fa-table-tennis',
      description: 'Racquet sport requiring speed, agility, and precision',
      tests: ['Shuttle Run', 'Reaction Time', 'Smash Power', 'Court Coverage'],
      color: '#f39c12',
      overview: 'Badminton is the fastest racquet sport in the world, demanding exceptional hand-eye coordination, agility, and strategic thinking. It combines power, precision, and finesse in a fast-paced, exciting game.',
      keySkills: ['Hand-Eye Coordination', 'Agility', 'Reaction Time', 'Shot Precision', 'Court Movement', 'Strategic Thinking'],
      trainingTips: [
        'Master basic strokes: clear, drop, smash, and drive shots',
        'Develop quick footwork and court movement patterns',
        'Practice shuttle control and placement accuracy',
        'Build wrist strength and flexibility for powerful shots',
        'Work on reaction time with rapid-fire drills',
        'Study game tactics and shot selection strategies'
      ],
      careerPaths: [
        { title: 'Professional Player', description: 'Compete in international badminton tournaments and leagues' },
        { title: 'Badminton Coach', description: 'Train players in techniques, tactics, and physical conditioning' },
        { title: 'Sports Equipment Designer', description: 'Develop and test badminton racquets and equipment' },
        { title: 'Tournament Official', description: 'Referee and organize badminton competitions' }
      ],
      requirements: {
        physical: ['Agility and speed', 'Hand-eye coordination', 'Cardiovascular endurance', 'Wrist and forearm strength'],
        mental: ['Quick decision making', 'Strategic thinking', 'Focus and concentration', 'Adaptability'],
        technical: ['Stroke techniques', 'Footwork patterns', 'Shot placement', 'Game tactics']
      },
      gettingStarted: [
        'Learn proper grip and basic stroke techniques',
        'Practice wall rallies to improve hand-eye coordination',
        'Join a badminton club or take lessons from certified coaches',
        'Start with simple rallies and gradually increase pace',
        'Play regularly to develop court sense and game experience'
      ]
    },
    {
      id: 'football',
      name: 'Football',
      icon: 'fas fa-futbol',
      description: 'Team sport emphasizing endurance, skill, and tactical awareness',
      tests: ['Sprint Test', 'Ball Control', 'Passing Accuracy', 'Endurance Run'],
      color: '#2ecc71',
      overview: 'Football (soccer) is the world\'s most popular sport, combining individual skill with team strategy. It develops cardiovascular fitness, technical ability, and tactical understanding while promoting teamwork and sportsmanship.',
      keySkills: ['Ball Control', 'Passing & Shooting', 'Tactical Awareness', 'Endurance', 'Teamwork', 'Game Intelligence'],
      trainingTips: [
        'Practice ball control and first touch with both feet',
        'Develop passing accuracy through repetitive drills',
        'Work on shooting technique from various angles and distances',
        'Build cardiovascular endurance through running and interval training',
        'Study the game to understand positioning and tactics',
        'Practice with both feet to become a complete player'
      ],
      careerPaths: [
        { title: 'Professional Player', description: 'Play for clubs and national teams at various levels' },
        { title: 'Football Coach', description: 'Train teams and develop players\' technical and tactical skills' },
        { title: 'Sports Analyst', description: 'Analyze games and provide tactical insights for teams or media' },
        { title: 'Youth Development', description: 'Work in academies to develop young football talent' }
      ],
      requirements: {
        physical: ['Cardiovascular endurance', 'Agility and speed', 'Leg strength', 'Balance and coordination'],
        mental: ['Tactical awareness', 'Decision making', 'Team communication', 'Pressure handling'],
        technical: ['Ball control', 'Passing accuracy', 'Shooting technique', 'Defensive skills']
      },
      gettingStarted: [
        'Start with basic ball control exercises using both feet',
        'Join a local football club or team for regular practice',
        'Practice juggling and wall passes to improve touch',
        'Play small-sided games to develop skills and understanding',
        'Watch professional games to learn tactics and techniques'
      ]
    }
  ];

  const fitnessTests = [
    {
      id: 'vertical_jump',
      name: 'Vertical Jump',
      icon: 'fas fa-arrow-up',
      description: 'Measures explosive leg power and jumping ability',
      duration: '2-3 minutes',
      equipment: 'Measuring tape, wall'
    },
    {
      id: 'shuttle_run',
      name: 'Shuttle Run',
      icon: 'fas fa-exchange-alt',
      description: 'Tests agility, speed, and change of direction',
      duration: '3-5 minutes',
      equipment: 'Cones, stopwatch'
    },
    {
      id: 'sit_ups',
      name: 'Sit-ups Test',
      icon: 'fas fa-user',
      description: 'Evaluates core strength and muscular endurance',
      duration: '1 minute',
      equipment: 'Mat, timer'
    },
    {
      id: 'endurance_run',
      name: 'Endurance Run',
      icon: 'fas fa-heartbeat',
      description: 'Measures cardiovascular fitness and stamina',
      duration: '5-15 minutes',
      equipment: 'Track, stopwatch'
    },
    {
      id: 'height_weight',
      name: 'Height & Weight',
      icon: 'fas fa-weight',
      description: 'Basic anthropometric measurements',
      duration: '2 minutes',
      equipment: 'Scale, measuring tape'
    },
    {
      id: 'flexibility',
      name: 'Flexibility Test',
      icon: 'fas fa-expand-arrows-alt',
      description: 'Assesses joint mobility and muscle flexibility',
      duration: '5 minutes',
      equipment: 'Sit-and-reach box'
    }
  ];

  const filteredSports = selectedCategory === 'all' 
    ? sportsCategories 
    : sportsCategories.filter(sport => sport.id === selectedCategory);

  const handleLearnMore = (sport) => {
    setSelectedSport(sport);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSport(null);
  };

  const SportModal = ({ sport, onClose }) => {
    if (!sport) return null;

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="sport-modal" style={{'--sport-color': sport.color}} onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="modal-sport-icon">
              <i className={sport.icon}></i>
            </div>
            <div className="modal-title">
              <h2>{sport.name}</h2>
              <p>{sport.description}</p>
            </div>
            <button className="modal-close" onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="modal-content">
            {/* Overview Section */}
            <div className="modal-section">
              <h3><i className="fas fa-info-circle"></i>{t('overview')}</h3>
              <p>{sport.overview}</p>
            </div>

            {/* Key Skills Section */}
            <div className="modal-section">
              <h3><i className="fas fa-star"></i>{t('keySkillsRequired')}</h3>
              <div className="skills-grid">
                {sport.keySkills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            {/* Training Tips Section */}
            <div className="modal-section">
              <h3><i className="fas fa-dumbbell"></i>{t('trainingTips')}</h3>
              <ul className="training-tips">
                {sport.trainingTips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* Career Paths Section */}
            <div className="modal-section">
              <h3><i className="fas fa-briefcase"></i>{t('careerOpportunities')}</h3>
              <div className="career-paths">
                {sport.careerPaths.map((career, index) => (
                  <div key={index} className="career-card">
                    <h4>{career.title}</h4>
                    <p>{career.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements Section */}
            <div className="modal-section">
              <h3><i className="fas fa-clipboard-check"></i>{t('requirements')}</h3>
              <div className="requirements-grid">
                <div className="requirement-category">
                  <h4><i className="fas fa-heart"></i>{t('physical')}</h4>
                  <ul>
                    {sport.requirements.physical.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
                <div className="requirement-category">
                  <h4><i className="fas fa-brain"></i>{t('mental')}</h4>
                  <ul>
                    {sport.requirements.mental.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
                <div className="requirement-category">
                  <h4><i className="fas fa-cogs"></i>{t('technical')}</h4>
                  <ul>
                    {sport.requirements.technical.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Getting Started Section */}
            <div className="modal-section">
              <h3><i className="fas fa-play-circle"></i>{t('gettingStarted')}</h3>
              <div className="suggestions-list">
                {sport.gettingStarted.map((suggestion, index) => (
                  <div key={index} className="suggestion-item">
                    <div className="suggestion-number">{index + 1}</div>
                    <p>{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-actions">
            {isAuthenticated ? (
              <Link to={`/video-assessment?sport=${sport.id}`} className="btn btn-primary">
                <i className="fas fa-video"></i>
                {t('startAssessment')}
              </Link>
            ) : (
              <Link to="/register" className="btn btn-primary">
                <i className="fas fa-user-plus"></i>
                {t('registerToStart')}
              </Link>
            )}
            <button className="btn btn-outline" onClick={onClose}>
              <i className="fas fa-arrow-left"></i>
              {t('backToSports')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="sports-category-page">
      <div className="container">
        {/* Header Section */}
        <section className="page-header">
          <h1>{t('sportsCategories')}</h1>
          <p>{t('exploreDescription')}</p>
        </section>

        {/* Category Filter */}
        <section className="category-filter">
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              {t('allSports')}
            </button>
            {sportsCategories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <i className={category.icon}></i>
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* Sports Grid */}
        <section className="sports-grid">
          {filteredSports.map(sport => (
            <div key={sport.id} className="sport-card" style={{'--sport-color': sport.color}}>
              <div className="sport-header">
                <div className="sport-icon">
                  <i className={sport.icon}></i>
                </div>
                <h3>{sport.name}</h3>
              </div>
              <p className="sport-description">{sport.description}</p>
              <div className="sport-tests">
                <h4>Assessment Tests:</h4>
                <ul>
                  {sport.tests.map((test, index) => (
                    <li key={index}>{test}</li>
                  ))}
                </ul>
              </div>
              <div className="sport-actions">
                {isAuthenticated ? (
                  <Link to={`/video-assessment?sport=${sport.id}`} className="btn btn-primary">
                    {t('startAssessment')}
                  </Link>
                ) : (
                  <Link to="/register" className="btn btn-secondary">
                    {t('registerToStart')}
                  </Link>
                )}
                <button className="btn btn-outline" onClick={() => handleLearnMore(sport)}>{t('learnMore')}</button>
              </div>
            </div>
          ))}
        </section>

        {/* Fitness Tests Section */}
        <section className="fitness-tests-section">
          <h2>Standard Fitness Assessment Tests</h2>
          <p>These standardized tests are used across all sports to evaluate fundamental fitness parameters</p>
          
          <div className="fitness-tests-grid">
            {fitnessTests.map(test => (
              <div key={test.id} className="fitness-test-card">
                <div className="test-icon">
                  <i className={test.icon}></i>
                </div>
                <div className="test-info">
                  <h4>{test.name}</h4>
                  <p>{test.description}</p>
                  <div className="test-details">
                    <span className="test-duration">
                      <i className="fas fa-clock"></i>
                      {test.duration}
                    </span>
                    <span className="test-equipment">
                      <i className="fas fa-tools"></i>
                      {test.equipment}
                    </span>
                  </div>
                </div>
                <div className="test-action">
                  {isAuthenticated ? (
                    <Link to={`/video-assessment?test=${test.id}`} className="btn btn-sm btn-primary">
                      Start Test
                    </Link>
                  ) : (
                    <Link to="/register" className="btn btn-sm btn-secondary">
                      Register
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Assessment Process */}
        <section className="assessment-process">
          <h2>{t('howItWorks')}</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>{t('howItWorks_step1_title')}</h4>
                <p>{t('howItWorks_step1_desc')}</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>{t('howItWorks_step2_title')}</h4>
                <p>{t('howItWorks_step2_desc')}</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>{t('howItWorks_step3_title')}</h4>
                <p>{t('howItWorks_step3_desc')}</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>{t('howItWorks_step4_title')}</h4>
                <p>{t('howItWorks_step4_desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {!isAuthenticated && (
          <section className="cta-section">
            <div className="cta-content">
              <h2>{t('readyToShowcase')}</h2>
              <p>{t('joinThousands')}</p>
              <Link to="/register" className="btn btn-primary btn-large">
                {t('registerNow')}
              </Link>
            </div>
          </section>
        )}
      </div>
      
      {/* Sport Information Modal */}
      {showModal && selectedSport && (
        <SportModal sport={selectedSport} onClose={closeModal} />
      )}
    </div>
  );
};

export default SportsCategory;
