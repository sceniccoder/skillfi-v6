// Skillfi Learning Intelligence Engines
// Calculate real-time scores for the 4 core pillars

const IntelligenceEngine = {
  
  // 1. Consistency Engine
  // Inputs: Active days, coding streaks, assignment participation
  calculateConsistency(studentMetrics, completedCount) {
    const activeDays = studentMetrics.activeDaysCount || 1;
    const streak = studentMetrics.streakDays || 1;
    const participation = completedCount || 0;
    
    // Weighted formula: 40% active days, 30% streak, 30% participation
    const activeDaysTerm = Math.min(100, activeDays * 12);
    const streakTerm = Math.min(100, streak * 15);
    const participationTerm = Math.min(100, participation * 25);
    
    const score = Math.round((activeDaysTerm * 0.4) + (streakTerm * 0.3) + (participationTerm * 0.3));
    return Math.max(10, Math.min(100, score));
  },

  // 2. Improvement Engine
  // Inputs: Error reduction, assignment trend, performance improvement
  calculateImprovement(studentMetrics, submissions) {
    const compiles = studentMetrics.totalCompiles || 1;
    const errors = studentMetrics.totalErrors || 0;
    
    // Base error rate: fewer errors relative to compilations means higher coding stability
    const errorRate = errors / compiles;
    let baseScore = 100 - (errorRate * 60);
    
    // Evaluate submission trends: look at last 3 submissions' compile error counts
    let trendBonus = 0;
    if (submissions && submissions.length >= 2) {
      // If error count on recent is less than previous, apply bonus
      const recent = submissions[0];
      const previous = submissions[1];
      if (recent.errorsCount < previous.errorsCount) {
        trendBonus += 15;
      } else if (recent.errorsCount > previous.errorsCount) {
        trendBonus -= 10;
      }
      
      // If integrity score is improving or high
      if (recent.integrityScore > 90) trendBonus += 5;
    }
    
    const score = Math.round(baseScore + trendBonus);
    return Math.max(15, Math.min(100, score));
  },

  // 3. Engagement Engine
  // Inputs: Coding sessions, AI usage, platform activity
  calculateEngagement(studentMetrics) {
    const compiles = studentMetrics.totalCompiles || 0;
    const aiQueries = studentMetrics.totalAIQuestions || 0;
    const activeDays = studentMetrics.activeDaysCount || 1;
    
    // Engagement is high with frequent executions, AI interactions, and logins
    const compileTerm = Math.min(100, compiles * 5);
    const aiTerm = Math.min(100, aiQueries * 10);
    const activityTerm = Math.min(100, activeDays * 12);
    
    const score = Math.round((compileTerm * 0.4) + (aiTerm * 0.3) + (activityTerm * 0.3));
    return Math.max(10, Math.min(100, score));
  },

  // 4. Learning Velocity Engine
  // Inputs: Concept mastery speed, assignment completion speed, error correction speed
  calculateLearningVelocity(studentMetrics, sessionTimeSeconds) {
    const avgSolveTime = studentMetrics.avgSolveTimeSeconds || 300;
    const compiles = studentMetrics.totalCompiles || 1;
    const errors = studentMetrics.totalErrors || 0;
    
    // Faster average solve times (lower time is better) and swift error correction
    // Speed term: baseline 600s max speed, score decreases as duration exceeds
    const speedScore = Math.max(20, Math.min(100, 100 - (avgSolveTime / 15)));
    
    // Error correction ratio: compiles relative to errors
    const correctionScore = Math.max(30, Math.min(100, 100 - ((errors / compiles) * 30)));
    
    const score = Math.round((speedScore * 0.6) + (correctionScore * 0.4));
    return Math.max(10, Math.min(100, score));
  },

  // Recalculates all engine metrics for a student and updates the central state
  recalculateAll(studentName) {
    const state = window.State.state;
    const studentMetrics = state.intelligenceMetrics[studentName];
    if (!studentMetrics) return;

    // Filter submissions for this student
    const studentSubmissions = state.submissions.filter(s => s.studentName === studentName);
    const completedCount = studentSubmissions.filter(s => s.status === 'Passed').length;

    // Compute metrics
    studentMetrics.consistencyScore = this.calculateConsistency(studentMetrics, completedCount);
    studentMetrics.improvementScore = this.calculateImprovement(studentMetrics, studentSubmissions);
    studentMetrics.engagementScore = this.calculateEngagement(studentMetrics);
    studentMetrics.learningVelocity = this.calculateLearningVelocity(studentMetrics);

    // Dynamic adaptation of specific sub-skills on compilation/submissions
    if (studentMetrics.skillsProfile) {
      const sp = studentMetrics.skillsProfile;
      // Slight adjustments based on metrics to simulate skill evolution
      sp['Data Structures'] = Math.min(100, Math.max(30, Math.round(studentMetrics.consistencyScore * 0.8 + 15)));
      sp['Algorithms'] = Math.min(100, Math.max(30, Math.round(studentMetrics.learningVelocity * 0.9 + 5)));
      sp['Time Complexity'] = Math.min(100, Math.max(30, Math.round(studentMetrics.improvementScore * 0.75 + 20)));
      sp['Recursion'] = Math.min(100, Math.max(30, Math.round((studentMetrics.learningVelocity + studentMetrics.consistencyScore) / 2)));
    }

    console.log(`[IntelligenceEngine] Recalculated metrics for ${studentName}:`, studentMetrics);
  }
};

window.IntelligenceEngine = IntelligenceEngine;
