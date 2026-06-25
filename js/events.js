// Skillfi Real-Time WebSocket Broker
// Emulates a WebSocket connection and broadcasts events to all dashboards

class WebSocketBroker {
  constructor() {
    this.listeners = {};
    this.feedCallbacks = [];
  }

  // Subscribe to system-level events
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
    return () => {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    };
  }

  // Register callback for the floating UI event ticker/console
  onNewFeedEvent(callback) {
    this.feedCallbacks.push(callback);
    return () => {
      this.feedCallbacks = this.feedCallbacks.filter(cb => cb !== callback);
    };
  }

  // Broadcast an event
  emit(event, data) {
    console.log(`[WebSocket Broadcast] Event: ${event}`, data);

    const user = data.user || (window.State.getCurrentUser() ? window.State.getCurrentUser().name : 'System');
    const timestamp = new Date().toISOString();

    // 1. Add log to central state database
    window.State.addLog(event, user, data.details || '');

    // 2. Trigger active metrics update if student action occurs
    if (user && window.State.state.intelligenceMetrics[user]) {
      const studentMetrics = window.State.state.intelligenceMetrics[user];
      
      if (event === 'COMPILER_RUN') {
        studentMetrics.totalCompiles = (studentMetrics.totalCompiles || 0) + 1;
        if (data.isError) {
          studentMetrics.totalErrors = (studentMetrics.totalErrors || 0) + 1;
        }
      } else if (event === 'AI_QUERY') {
        studentMetrics.totalAIQuestions = (studentMetrics.totalAIQuestions || 0) + 1;
      } else if (event === 'STUDENT_SUBMIT') {
        // Track solve time
        if (data.duration) {
          const totalSubmits = window.State.state.submissions.filter(s => s.studentName === user).length;
          const currentAvg = studentMetrics.avgSolveTimeSeconds || 300;
          studentMetrics.avgSolveTimeSeconds = Math.round(
            ((currentAvg * totalSubmits) + data.duration) / (totalSubmits + 1)
          );
        }
      }

      // Compute new intelligence scores
      window.IntelligenceEngine.recalculateAll(user);
    }

    // Save state changes
    window.State.save();

    // 3. Propagate to WebSocket listeners
    if (this.listeners[event]) {
      this.listeners[event].forEach(cb => cb(data));
    }

    // Also notify wildcard listeners
    if (this.listeners['*']) {
      this.listeners['*'].forEach(cb => cb({ event, data }));
    }

    // 4. Push to the floating UI event feed
    const feedItem = {
      timestamp,
      event,
      user,
      details: data.details || '',
      isError: data.isError || false,
      isViolation: data.isViolation || false
    };

    this.feedCallbacks.forEach(cb => cb(feedItem));

    // Show a visual toast notification
    this.showToast(event, user, data.details);
  }

  showToast(event, user, details) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let icon = 'info';
    if (event.includes('ERROR') || event.includes('VIOLATION')) {
      toast.className += ' warning';
      icon = 'alert-triangle';
    } else if (event.includes('SUBMIT')) {
      toast.className += ' success';
      icon = 'check-circle';
    }

    toast.innerHTML = `
      <i data-lucide="${icon}" style="width:16px;height:16px;"></i>
      <div>
        <div style="font-weight:600; font-size:0.75rem;">${user} • ${event}</div>
        <div style="font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">${details}</div>
      </div>
    `;

    container.appendChild(toast);
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Remove toast after 4s
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Active Cohort Simulation Engine
  startSimulation() {
    if (this.simulationInterval) return;
    const config = window.State.state.systemConfig || { simulatorActive: true, simulatorTickRateSeconds: 8 };
    if (!config.simulatorActive) return;

    console.log(`[WebSocket Simulation] Starting active cohort traffic daemon with tick rate: ${config.simulatorTickRateSeconds}s`);
    
    const mockStudents = ['Emily Watson', 'Jonathan Vance', 'Marcus Brody', 'Clara Oswald'];
    const mockEventTypes = ['COMPILER_RUN', 'AI_QUERY', 'PROCTORING_VIOLATION', 'STUDENT_SUBMIT'];
    const assignmentsList = ['asg-1', 'asg-2', 'asg-3'];
    
    this.simulationInterval = setInterval(() => {
      const configActive = window.State.state.systemConfig?.simulatorActive ?? true;
      if (!configActive) {
        this.stopSimulation();
        return;
      }

      const currentUser = window.State.getCurrentUser();
      if (!currentUser) return;

      const eligibleStudents = mockStudents.filter(name => currentUser.name !== name);
      if (eligibleStudents.length === 0) return;
      
      const student = eligibleStudents[Math.floor(Math.random() * eligibleStudents.length)];

      // Check if Admin competition (hackathon) is running
      const activeComp = window.State.state.activeCompetition;
      if (activeComp && activeComp.active) {
        this.simulateCompetitionActivity(eligibleStudents, activeComp);
        return;
      }

      const eventType = mockEventTypes[Math.floor(Math.random() * mockEventTypes.length)];
      const asgId = assignmentsList[Math.floor(Math.random() * assignmentsList.length)];
      const asg = window.State.state.assignments.find(a => a.id === asgId) || window.State.state.assignments[0];
      
      let details = '';
      let data = { user: student };
      
      // Update cluster diagnostics
      const cStats = window.State.state.clusterStats || { cpuLoad: 18, latencyMs: 14, activeSandboxes: 4 };
      cStats.cpuLoad = Math.min(95, Math.max(5, Math.round(cStats.cpuLoad + (Math.random() * 20 - 10))));
      cStats.latencyMs = Math.min(80, Math.max(2, Math.round(cStats.latencyMs + (Math.random() * 8 - 4))));
      if (Math.random() > 0.7) {
        cStats.activeSandboxes = Math.min(25, Math.max(1, cStats.activeSandboxes + (Math.random() > 0.5 ? 1 : -1)));
      }
      window.State.state.clusterStats = cStats;
      
      if (eventType === 'COMPILER_RUN') {
        const isError = Math.random() > 0.5;
        data.isError = isError;
        details = isError 
          ? `Compiler warning / error on solution.${asg.language}: IndexOutOfBoundsException.`
          : `Executed compilation on '${asg.title}' (${asg.language.toUpperCase()}). Passed 2/2 cases.`;
      } else if (eventType === 'AI_QUERY') {
        const queries = [
          'recursion bounds constraints',
          'stack overflow debugging',
          'index pointer comparison',
          'hashmap time complexity'
        ];
        const q = queries[Math.floor(Math.random() * queries.length)];
        details = `Asked AI tutor: "${q}..."`;
      } else if (eventType === 'PROCTORING_VIOLATION') {
        data.isViolation = true;
        const met = window.State.state.intelligenceMetrics[student];
        if (met) {
          met.focusLosses = (met.focusLosses || 0) + 1;
          const integrity = Math.max(0, 100 - (met.focusLosses * 15));
          details = `Focus loss detected (Tab switch #${met.focusLosses}). Integrity: ${integrity}%`;
          
          // Force update student's submissions integrity if any
          const sub = window.State.state.submissions.find(s => s.studentName === student && s.assignmentId === asgId);
          if (sub) {
            sub.integrityScore = integrity;
          }
        } else {
          details = `Clipboard copy blocked inside assessment sandbox.`;
        }
      } else if (eventType === 'STUDENT_SUBMIT') {
        const compilesCount = Math.floor(Math.random() * 6) + 3;
        const errorsCount = Math.floor(Math.random() * (compilesCount - 2));
        const duration = Math.floor(Math.random() * 300) + 200;
        
        const met = window.State.state.intelligenceMetrics[student];
        const fLoss = met ? (met.focusLosses || 0) : 0;
        const integrity = Math.max(10, 100 - (fLoss * 15));
        
        data.duration = duration;
        details = `Submitted code challenge '${asg.title}'. Integrity Rating: ${integrity}%`;
        
        // Add actual submission object to state
        window.State.addSubmission({
          assignmentId: asgId,
          studentName: student,
          studentRoll: student === 'Emily Watson' ? 'CS-2023-088' : student === 'Jonathan Vance' ? 'CS-2023-115' : student === 'Marcus Brody' ? 'EE-2024-012' : 'ME-2025-055',
          department: student === 'Marcus Brody' ? 'Electrical Engineering' : student === 'Clara Oswald' ? 'Mechanical Engineering' : 'Computer Science',
          status: 'Passed',
          code: `// Simulated submission\nfunction solution() {\n    // Code optimized automatically\n    return true;\n}`,
          integrityScore: integrity,
          compilesCount,
          errorsCount,
          duration
        });
      }
      
      data.details = details;
      
      // Emit event
      this.emit(eventType, data);
    }, (window.State.state.systemConfig?.simulatorTickRateSeconds || 8) * 1000);
  }

  simulateCompetitionActivity(eligibleStudents, activeComp) {
    const student = eligibleStudents[Math.floor(Math.random() * eligibleStudents.length)];
    const events = ['RUN_CODE', 'AI_HELP', 'SUBMIT_PROBLEM'];
    const event = events[Math.floor(Math.random() * events.length)];
    
    let details = '';
    let eventType = '';
    
    // update cluster
    const cStats = window.State.state.clusterStats || { cpuLoad: 18, latencyMs: 14, activeSandboxes: 4 };
    cStats.cpuLoad = Math.min(95, Math.max(5, Math.round(cStats.cpuLoad + (Math.random() * 20 - 10))));
    cStats.latencyMs = Math.min(80, Math.max(2, Math.round(cStats.latencyMs + (Math.random() * 8 - 4))));
    window.State.state.clusterStats = cStats;

    if (event === 'RUN_CODE') {
      eventType = 'COMPILER_RUN';
      const isError = Math.random() > 0.4;
      details = isError 
        ? `[Hackathon] Compile failed: syntax error in main solution.`
        : `[Hackathon] Compiling successful. Passed 4/5 test cases.`;
      
      this.emit(eventType, { user: student, isError, details });
    } else if (event === 'AI_HELP') {
      eventType = 'AI_QUERY';
      details = `[Hackathon] Queried AI helper on optimization strategy.`;
      this.emit(eventType, { user: student, details });
    } else if (event === 'SUBMIT_PROBLEM') {
      eventType = 'STUDENT_SUBMIT';
      
      // Update leaderboard
      const boardRow = activeComp.leaderboard.find(r => r.studentName === student);
      if (boardRow) {
        const totalProblems = activeComp.problemIds.length || 1;
        if (boardRow.solvedCount < totalProblems) {
          boardRow.solvedCount++;
          boardRow.score += Math.round(100 + (Math.random() * 50));
        }
      }
      
      details = `[Hackathon] Solved and submitted challenge! Current Score: ${boardRow ? boardRow.score : 100}`;
      this.emit(eventType, { user: student, details });
    }
  }
  
  stopSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
      console.log('[WebSocket Simulation] Active cohort traffic daemon stopped.');
    }
  }

  restartSimulation() {
    this.stopSimulation();
    const config = window.State.state.systemConfig || { simulatorActive: true, simulatorTickRateSeconds: 8 };
    if (config.simulatorActive) {
      this.startSimulation();
    }
  }
}

window.WebSocketBroker = new WebSocketBroker();
window.WebSocketBroker.startSimulation();
console.log('Real-Time WebSocket Broker initialized.');
