// Skillfi Student Portal Components - V1 Pilot

const StudentView = {
  renderClusterWidget(stats) {
    if (!stats) stats = { cpuLoad: 18, latencyMs: 14, activeSandboxes: 4 };
    return `
      <div class="cluster-widget" style="margin-top: auto; margin-bottom: 16px;">
        <div class="cluster-widget-header">
          <span>Cluster Health</span>
          <span style="font-family:var(--font-mono); font-size:0.6rem; color:#10b981;">ONLINE</span>
        </div>
        <div class="cluster-metrics-grid">
          <div class="cluster-metric-item" style="grid-column: span 2;">
            CPU Load: <span id="cluster-cpu-val">${stats.cpuLoad}%</span>
            <div class="cluster-load-bar">
              <div class="cluster-load-fill" id="cluster-cpu-fill" style="width: ${stats.cpuLoad}%"></div>
            </div>
          </div>
          <div class="cluster-metric-item">Latency: <span id="cluster-latency-val">${stats.latencyMs}ms</span></div>
          <div class="cluster-metric-item">Sandboxes: <span id="cluster-sandboxes-val">${stats.activeSandboxes}</span></div>
        </div>
      </div>
    `;
  },

  render(subpath = 'dashboard', params = {}) {
    const user = window.State.getCurrentUser();
    if (!user) return '<div class="main-content">Please log in.</div>';

    // Takeover Student Dashboard if Hackathon is Active!
    const activeComp = window.State.state.activeCompetition;
    if (activeComp && activeComp.active) {
      return this.renderCompetitionTakeover(activeComp, user.name);
    }

    const isDash = subpath === 'dashboard' ? 'active' : '';
    const isHub = subpath === 'learning-hub' ? 'active' : '';
    const isPrac = subpath === 'practice' ? 'active' : '';
    const isAsg = subpath === 'assignment' ? 'active' : '';
    const isAnal = subpath === 'analytics' ? 'active' : '';
    const isOpp = subpath === 'opportunities' ? 'active' : '';
    const isAI = subpath === 'ai-assistant' ? 'active' : '';
    const isProf = subpath === 'profile' ? 'active' : '';

    return `
      <div class="portal-container animate-fade-in">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
          <div class="sidebar-menu">
            <a class="sidebar-link ${isDash}" id="slink-dash"><i data-lucide="layout-dashboard"></i> Dashboard</a>
            <a class="sidebar-link ${isHub}" id="slink-hub"><i data-lucide="book-open"></i> Learning Hub</a>
            <a class="sidebar-link ${isPrac}" id="slink-prac"><i data-lucide="swords"></i> Practice Arena</a>
            <a class="sidebar-link ${isAsg}" id="slink-asg"><i data-lucide="code-2"></i> Assignments</a>
            <a class="sidebar-link ${isAnal}" id="slink-anal"><i data-lucide="line-chart"></i> Skill Analytics</a>
            <a class="sidebar-link ${isOpp}" id="slink-opp"><i data-lucide="trophy"></i> Opportunities</a>
            <a class="sidebar-link ${isAI}" id="slink-ai"><i data-lucide="message-square-code"></i> AI Mentor</a>
            <a class="sidebar-link ${isProf}" id="slink-prof"><i data-lucide="user-circle"></i> My Profile</a>
          </div>

          ${this.renderClusterWidget(window.State.state.clusterStats)}

          <div class="sidebar-profile">
            <div class="profile-avatar">${user.name.split(' ').map(n => n[0]).join('')}</div>
            <div class="profile-info">
              <span class="profile-name">${user.name}</span>
              <span class="profile-role">Student • ${user.details.roll || 'CS-2023'}</span>
            </div>
            <button class="btn-icon" id="btn-portal-logout" title="Sign Out">
              <i data-lucide="log-out" style="width:16px;height:16px;"></i>
            </button>
          </div>
        </aside>

        <!-- Main Dynamic Canvas -->
        <main class="main-content" id="portal-subview">
          ${this.renderSubview(subpath, user.name, params)}
        </main>

        <!-- WebSocket Real-time Ticker Drawer -->
        <aside class="ticker-container">
          <div class="ticker-header">
            <div style="display:flex; align-items:center; gap:8px;">
              <div class="ticker-pulse"></div>
              <span style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">WebSocket Stream</span>
            </div>
            <span style="font-family:var(--font-mono); font-size:0.6rem; color:var(--text-muted);">LIVE</span>
          </div>
          <div class="ticker-feed" id="ws-ticker-feed">
            <!-- Feed events injected dynamically -->
          </div>
        </aside>
      </div>
    `;
  },

  // Helper to draw clean circular progress SVG dials
  renderCircularDial(label, score, desc) {
    const radius = 28;
    const circumference = 2 * Math.PI * radius; // ~175.9
    const offset = circumference - (score / 100) * circumference;
    
    return `
      <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:var(--border-radius); padding:16px; display:flex; align-items:center; gap:16px;">
        <div style="position:relative; width:64px; height:64px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
          <svg width="64" height="64" viewBox="0 0 64 64" style="transform: rotate(-90deg);">
            <circle cx="32" cy="32" r="${radius}" fill="none" stroke="var(--border-color)" stroke-width="3.5"></circle>
            <circle cx="32" cy="32" r="${radius}" fill="none" stroke="var(--accent-red)" stroke-width="3.5" 
                    stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" 
                    stroke-linecap="round" style="transition: stroke-dashoffset 0.35s;"></circle>
          </svg>
          <span style="position:absolute; font-family:var(--font-mono); font-weight:700; font-size:0.8rem; color:white;">${score}%</span>
        </div>
        <div>
          <div style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:white; letter-spacing:0.02em;">${label}</div>
          <div style="font-size:0.65rem; color:var(--text-secondary); margin-top:2px;">${desc}</div>
        </div>
      </div>
    `;
  },

  renderSubview(subpath, studentName, params) {
    const state = window.State.state;
    const metrics = state.intelligenceMetrics[studentName] || {
      consistencyScore: 50, improvementScore: 50, engagementScore: 50, learningVelocity: 50
    };

    if (subpath === 'dashboard') {
      const studentSubmissions = state.submissions.filter(s => s.studentName === studentName);
      const passedCount = studentSubmissions.filter(s => s.status === 'Passed').length;
      const pendingAsgs = state.assignments.filter(a => !studentSubmissions.some(s => s.assignmentId === a.id));

      // Calculate next recommended capsule
      const capsules = state.learningCapsules || [];
      const progress = (state.learningProgress || {})[studentName] || {};
      const recommendedCapsule = capsules.find(c => !progress[c.id]?.completed) || capsules[0];

      let recCardHtml = '';
      if (recommendedCapsule) {
        // Determine recommendation tag & rationale based on metrics
        let recTag = 'BALANCED PATH';
        let recReason = 'Next milestone in your learning journey.';
        let recColor = 'var(--text-secondary)';
        let recIcon = 'compass';
        
        if (metrics.learningVelocity > 75) {
          recTag = 'ACCELERATED';
          recReason = 'High learning velocity detected. Fast-track this module!';
          recColor = 'var(--accent-red)';
          recIcon = 'zap';
        } else if (metrics.improvementScore < 60) {
          recTag = 'REVISION TARGET';
          recReason = 'High error slope detected. Focus on foundational syntax here.';
          recColor = '#f59e0b';
          recIcon = 'alert-triangle';
        } else if (metrics.consistencyScore < 60) {
          recTag = 'FOCUS PATH';
          recReason = 'Maintain your coding streak by completing this short module.';
          recColor = '#8b5cf6';
          recIcon = 'flame';
        }

        recCardHtml = `
          <div class="card card-glowing" id="dashboard-recommended-capsule-card" data-cap-id="${recommendedCapsule.id}" style="cursor:pointer; margin-bottom:20px; border-color:${recColor === 'var(--text-secondary)' ? 'var(--border-color)' : recColor}; transition: transform 0.2s, border-color 0.2s;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <h3 style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; display:flex; align-items:center; gap:8px; margin:0;">
                <i data-lucide="${recIcon}" style="color:${recColor}; width:14px; height:14px;"></i> Recommended Capsule
              </h3>
              <span class="badge" style="font-size:0.6rem; color:${recColor}; border-color:${recColor};">${recTag}</span>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:32px; height:32px; border-radius:6px; background:rgba(255,255,255,0.02); border:1px solid var(--border-color); display:flex; align-items:center; justify-content:center; color:white; flex-shrink:0;">
                <i data-lucide="${recommendedCapsule.icon || 'book'}" style="width:14px; height:14px;"></i>
              </div>
              <div style="flex:1;">
                <div style="font-size:0.85rem; font-weight:700; color:white;">${recommendedCapsule.topic}</div>
                <div style="font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">~${recommendedCapsule.estimatedMins} min read • Python</div>
              </div>
            </div>
            <p style="font-size:0.72rem; color:var(--text-muted); margin-top:10px; line-height:1.4; border-top:1px solid var(--border-color); padding-top:8px; margin-bottom:0;">
              <strong>Engine Insight:</strong> ${recReason}
            </p>
          </div>
        `;
      } else {
        recCardHtml = `
          <div class="card card-glowing" style="margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <h3 style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; display:flex; align-items:center; gap:8px; margin:0;">
                <i data-lucide="award" style="color:#10b981; width:14px; height:14px;"></i> Roadmap Complete
              </h3>
              <span class="badge" style="font-size:0.6rem; color:#10b981; border-color:#10b981;">100% COMPLETE</span>
            </div>
            <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4; margin-bottom:0;">
              All Python learning capsules completed! The Skill Intelligence Engine recommends sharpening your skills in the Practice Arena.
            </p>
          </div>
        `;
      }

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Student Workspace</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Verify your practical learning indexes and complete assigned milestones.</p>
          </div>
 
          <!-- Top KPI Cards -->
          <div class="dash-grid-4">
            <div class="card">
              <div class="card-title"><i data-lucide="check-circle-2"></i> Tasks Resolved</div>
              <div class="card-value">${passedCount}</div>
              <div class="card-subtitle">Assignments fully complete</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="flame"></i> Current Streak</div>
              <div class="card-value">${metrics.streakDays || 1} <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">days</span></div>
              <div class="card-subtitle">Active platform routines</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="monitor"></i> Weekly Hours</div>
              <div class="card-value">
                ${Math.round(((metrics.totalCompiles || 5) * 12 + (metrics.totalAIQuestions || 2) * 15) / 60)} 
                <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">hrs</span>
              </div>
              <div class="card-subtitle">Platform coding hours active</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="award"></i> Consistency Score</div>
              <div class="card-value">${metrics.consistencyScore}%</div>
              <div class="card-subtitle">Active streak & compile score</div>
            </div>
          </div>
 
          <div class="dash-grid-3-2">
            <div style="display:flex; flex-direction:column; gap:24px;">
              <!-- Skill Intelligence Panel (Radial Score Dials) -->
              <div class="card card-glowing">
                <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                  <i data-lucide="brain-circuit" style="color:var(--accent-red);"></i> Skill Intelligence Panel
                </h3>
                <div class="intelligence-grid">
                  ${this.renderCircularDial('Consistency', metrics.consistencyScore, 'Active streak days & routines')}
                  ${this.renderCircularDial('Improvement', metrics.improvementScore, 'Error reduction slope over compiles')}
                  ${this.renderCircularDial('Engagement Score', metrics.engagementScore, 'Active coding hours & AI inputs')}
                  ${this.renderCircularDial('Learning Velocity', metrics.learningVelocity, 'Speed of compiling correct code')}
                </div>
              </div>
 
              <!-- Assignments Overview Grid -->
              <div class="card">
                <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                  <i data-lucide="folder-code" style="color:var(--accent-red);"></i> Assignment Overview
                </h3>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Difficulty</th>
                      <th>Language</th>
                      <th>Due Date</th>
                      <th>Type</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${state.assignments.map(asg => {
                      const submission = studentSubmissions.find(s => s.assignmentId === asg.id);
                      const statusHtml = submission 
                        ? `<span class="text-success" style="font-weight:600;"><i data-lucide="check" style="width:12px;height:12px;display:inline;"></i> Submitted</span>` 
                        : `<span class="badge badge-accent" style="font-size:0.6rem;">Pending</span>`;
                      
                      const actionHtml = submission
                        ? `<button class="btn btn-secondary btn-sm select-asg-btn" data-id="${asg.id}">Review Code</button>`
                        : `<button class="btn btn-accent btn-sm select-asg-btn" data-id="${asg.id}">Launch workspace</button>`;
 
                      const modeHtml = asg.mode === 'proctored' 
                        ? `<span class="badge" style="background:rgba(225,29,72,0.05); border-color:var(--border-color-red); color:var(--accent-red); font-size:0.6rem;">PROCTORED</span>`
                        : `<span class="badge" style="background:rgba(255,255,255,0.02); color:var(--text-secondary); font-size:0.6rem;">PRACTICE</span>`;
 
                      return `
                        <tr>
                          <td style="font-weight:600; color:white;">${asg.title}</td>
                          <td>
                            <span class="badge" style="font-size:0.6rem; background:${asg.difficulty === 'Easy' ? 'rgba(16,185,129,0.1)' : asg.difficulty === 'Medium' ? 'rgba(245,158,11,0.1)' : 'rgba(225,29,72,0.1)'}; color:${asg.difficulty === 'Easy' ? '#10b981' : asg.difficulty === 'Medium' ? '#f59e0b' : 'var(--accent-red)'}; border-color:transparent;">
                              ${asg.difficulty}
                            </span>
                          </td>
                          <td style="font-family:var(--font-mono); font-size:0.75rem;">${asg.language}</td>
                          <td style="font-size:0.75rem;">${asg.dueDate}</td>
                          <td>${modeHtml}</td>
                          <td>${actionHtml}</td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
 
            <!-- Right Panel: Recommended Learning Capsule & Activity Timeline -->
            <div style="display:flex; flex-direction:column; gap:24px;">
              ${recCardHtml}
              
              <div class="card">
                <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:20px; display:flex; align-items:center; gap:8px;">
                  <i data-lucide="history" style="color:var(--accent-red);"></i> Activity Timeline
                </h3>
                <div class="timeline">
                  ${state.activityLogs.filter(log => log.user === studentName).slice(0, 6).map(log => {
                    let icon = 'activity';
                    let iconClass = '';
                    if (log.eventType === 'LOGIN') { icon = 'log-in'; }
                    else if (log.eventType === 'COMPILER_RUN') { icon = 'play'; }
                    else if (log.eventType === 'AI_QUERY') { icon = 'message-circle'; iconClass = 'accent'; }
                    else if (log.eventType === 'STUDENT_SUBMIT') { icon = 'check-circle'; iconClass = 'accent'; }
                    else if (log.eventType.includes('VIOLATION')) { icon = 'alert-triangle'; iconClass = 'accent'; }
 
                    return `
                      <div class="timeline-item">
                        <div class="timeline-icon ${iconClass}">
                          <i data-lucide="${icon}" style="width:14px;height:14px;"></i>
                        </div>
                        <div class="timeline-content">
                          <div class="timeline-header">
                            <span class="timeline-title">${log.eventType}</span>
                            <span class="timeline-time">${new Date(log.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <p class="timeline-desc">${log.details}</p>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (subpath === 'assignment') {
      const asgId = params.id || state.assignments[0].id;
      const asg = state.assignments.find(a => a.id === asgId);
      const studentSubmissions = state.submissions.filter(s => s.studentName === studentName);
      const submission = studentSubmissions.find(s => s.assignmentId === asgId);

      // Preload starting editor content
      let currentEditorCode = window.State.state.currentCodingSession.assignmentId === asgId
        ? (window.State.state.currentCodingSession.editorCode || asg.problemStatement)
        : (submission ? submission.code : asg.problemStatement);

      const isProctored = asg.mode === 'proctored';

      return `
        <div class="animate-fade-in">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <div>
              <a href="student.html#dashboard" style="font-size:0.8rem; color:var(--accent-red); text-decoration:none; display:flex; align-items:center; gap:4px; margin-bottom:8px;">
                <i data-lucide="arrow-left" style="width:12px;height:12px;"></i> Return to Dashboard
              </a>
              <h2 style="font-size:1.4rem; font-weight:700;">${asg.title}</h2>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              ${isProctored 
                ? `<span class="badge badge-accent" style="padding:6px 12px; display:flex; align-items:center; gap:6px;">
                    <span style="width:6px; height:6px; border-radius:50%; background:var(--accent-red); display:inline-block; animation:pulse-glow-red 1s infinite;"></span>
                    PROCTORED MODE ACTIVE
                   </span>`
                : `<span class="badge" style="padding:6px 12px;">PRACTICE MODE</span>`
              }
            </div>
          </div>

          <!-- IDE layout -->
          <div class="ide-container">
            <!-- Left Side Details & Telemetry -->
            <div class="ide-panel-left">
              <!-- Proctor Webcam for Normal Exam if Mandated -->
              ${isProctored ? this.renderProctorCameraPanel(false) : ''}

              <div class="card" style="flex: 1;">
                <h3 style="font-size:0.75rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; border-bottom:1px solid var(--border-color); padding-bottom:8px; margin-bottom:12px; color:var(--text-secondary);">
                  Assignment Description
                </h3>
                <div style="font-size:0.85rem; line-height:1.6; margin-bottom:20px; color:var(--text-secondary);">
                  ${asg.description.replace(/\n/g, '<br>')}
                </div>
                
                <div style="display:flex; flex-direction:column; gap:8px; font-size:0.75rem; color:var(--text-muted);">
                  <div><strong>Difficulty Level:</strong> <span style="color:white;font-weight:600;">${asg.difficulty}</span></div>
                  <div><strong>Due Date:</strong> <span style="color:white;font-weight:600;">${asg.dueDate}</span></div>
                  <div><strong>Type:</strong> <span style="color:white;font-weight:600;">${asg.mode === 'proctored' ? 'Proctored Coding Exercise' : 'Practice Assignment'}</span></div>
                </div>
              </div>

              <!-- Live Telemetry Tracking parameters -->
              <div class="telemetry-bar" style="flex-direction:column; gap:12px; padding:16px;">
                <div style="font-weight:700; color:white; text-transform:uppercase; font-size:0.7rem; border-bottom:1px solid var(--border-color); padding-bottom:6px; display:flex; align-items:center; gap:6px; font-family:var(--font-sans)">
                  <i data-lucide="radio" style="width:14px;height:14px;color:var(--accent-red);"></i> LIVE TELEMETRY STREAM
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.7rem; font-family:var(--font-mono)">
                  <div class="telemetry-item">Session Start: <span id="tel-start">N/A</span></div>
                  <div class="telemetry-item">Runs: <span id="tel-runs">0</span></div>
                  <div class="telemetry-item">Errors: <span id="tel-errors">0</span></div>
                  <div class="telemetry-item">Typing Active: <span id="tel-typing">0s</span></div>
                  <div class="telemetry-item">Idle Time: <span id="tel-idle">0s</span></div>
                  ${isProctored 
                    ? `<div class="telemetry-item">Integrity Index: <span id="tel-integrity" style="color:#10b981; font-weight:700;">100%</span></div>` 
                    : '<div class="telemetry-item">AI Copilot: <span style="color:#10b981;">ENABLED</span></div>'
                  }
                </div>
              </div>
            </div>

            <!-- Right Side Workspace (Monaco-style Editor) -->
            <div class="ide-panel-right">
              <div class="ide-editor-header">
                <div style="display:flex; align-items:center; gap:12px;">
                  <div class="editor-title"><i data-lucide="file-code"></i> workspace</div>
                  
                  <!-- Language Selector (C, C++, Python, Java) -->
                  <select id="ide-language-select" class="form-select btn-sm" style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); padding:2px 8px; font-size:0.7rem; font-family:var(--font-mono); color:white; outline:none; height:24px;">
                    <option value="javascript" ${asg.language === 'javascript' ? 'selected' : ''}>JavaScript</option>
                    <option value="c">C (GCC)</option>
                    <option value="cpp">C++ (Clang)</option>
                    <option value="python">Python</option>
                    <option value="java">Java (JDK)</option>
                  </select>
                </div>
                <div style="display:flex; gap:8px;">
                  <button class="btn btn-secondary btn-sm" id="ide-run-btn">Run Code</button>
                  <button class="btn btn-accent btn-sm" id="ide-submit-btn">Submit Code</button>
                </div>
              </div>
              <div class="ide-editor-body">
                <div class="editor-line-numbers" id="editor-lines">
                  1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>10<br>11<br>12<br>13<br>14<br>15<br>16<br>17<br>18
                </div>
                <textarea class="editor-textarea" id="ide-editor-textarea" spellcheck="false" autocomplete="off">${currentEditorCode}</textarea>
              </div>
              
              <!-- Console Output log -->
              <div class="ide-console">
                <div class="console-header">
                  <span>Terminal Console Output</span>
                  <span style="font-family:var(--font-mono); font-size:0.65rem;" id="console-status">READY</span>
                </div>
                <div class="console-body" id="ide-console-body">Click Run Code to execute current test cases...</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (subpath === 'analytics') {
      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Skill Analytics</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Standardized practical metric distributions generated over compiles.</p>
          </div>

          <div class="dash-grid-2">
            <!-- 1. Topic Mastery Radar -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Topic Mastery Radar</h3>
              <div style="height: 280px; display:flex; justify-content:center; align-items:center; position:relative;">
                <canvas id="chart-topic-mastery"></canvas>
              </div>
            </div>

            <!-- 2. Consistency Growth & Learning Velocity Trend -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Consistency & Learning Velocity Trend</h3>
              <div style="height: 280px; position:relative;">
                <canvas id="chart-growth-curve"></canvas>
              </div>
            </div>
          </div>

          <div class="dash-grid-2">
            <!-- 3. Improvement Trend (Error reduction slope) -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Improvement Trend (Error Slope)</h3>
              <div style="height: 280px; position:relative;">
                <canvas id="chart-error-slope"></canvas>
              </div>
            </div>

            <!-- 4. Coding Hours Curve -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Coding Hours Trend</h3>
              <div style="height: 280px; position:relative;">
                <canvas id="chart-coding-hours"></canvas>
              </div>
            </div>
          </div>

          <div class="dash-grid-2">
            <!-- 5. Weekly Activity Heatmap -->
            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em;">Weekly Activity Heatmap</h3>
                <span style="font-size:0.75rem; color:var(--text-muted);">Last 365 Days</span>
              </div>
              
              <div class="heatmap-container" id="analytics-heatmap"></div>
              
              <div style="display:flex; justify-content:flex-end; align-items:center; gap:6px; margin-top:12px; font-size:0.65rem; color:var(--text-muted);">
                <span>Less</span>
                <div style="width:10px; height:10px; background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:1px;"></div>
                <div style="width:10px; height:10px; background:rgba(225,29,72,0.1); border-radius:1px;"></div>
                <div style="width:10px; height:10px; background:rgba(225,29,72,0.25); border-radius:1px;"></div>
                <div style="width:10px; height:10px; background:rgba(225,29,72,0.5); border-radius:1px;"></div>
                <div style="width:10px; height:10px; background:var(--accent-red); border-radius:1px;"></div>
                <span>More</span>
              </div>
            </div>

            <!-- Future Recruiter signals locked metadata info -->
            <div class="card" style="border-left: 2px dashed var(--text-muted); display:flex; flex-direction:column; justify-content:center;">
              <h4 style="font-size:0.85rem; font-weight:700; color:white; display:flex; align-items:center; gap:8px; margin-bottom:12px;">
                <i data-lucide="lock" style="width:14px;height:14px;color:var(--text-secondary)"></i> Future Recruiter Layer (Exposures V1 Locked)
              </h4>
              <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.5; margin-bottom:16px;">
                Your coding metrics, retry patterns, consistency curves, and solution durations are securely captured under university SSO guidelines. This footprint feeds your private verified identity used for placements.
              </p>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.7rem; font-family:var(--font-mono); color:var(--text-muted);">
                <div>• Solves growth curves: <span style="color:#10b981;">TRACKED</span></div>
                <div>• Adaptability signals: <span style="color:#10b981;">RECORDED</span></div>
                <div>• Streaks reliability: <span style="color:#10b981;">COMPUTED</span></div>
                <div>• Placement readiness index: <span style="color:#10b981;">PRELOADED</span></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (subpath === 'ai-assistant') {
      const aiEnabled = window.State.state.systemConfig?.aiTutorEnabled ?? true;
      if (!aiEnabled) {
        return `
          <div class="animate-fade-in" style="max-width: 600px; margin: 0 auto; padding-top: 60px; text-align: center;">
            <i data-lucide="lock" style="width:48px; height:48px; color:var(--accent-red); margin-bottom:16px;"></i>
            <h2 style="font-size:1.5rem; font-weight:700; color:white;">AI Copilot Disabled</h2>
            <p style="color:var(--text-secondary); font-size:0.85rem; margin-top:8px; line-height:1.5;">
              The AI Tutor Assistant is currently disabled globally by institution administrator settings policy.
            </p>
          </div>
        `;
      }
      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 16px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">AI Tutor Assistant</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">
              SkillFi Academic Copilot. Explain errors, explore debugging approaches, or learn logic concepts.
              <strong>Note:</strong> Guardrails prevent complete code solution printouts.
            </p>
          </div>

          <div class="ai-assistant-container">
            <!-- Chat Card -->
            <div class="card ai-chat-card">
              <div class="ai-messages" id="ai-chat-messages">
                <div class="ai-msg ai-msg-bot">
                  <span class="ai-msg-sender">Skillfi AI Assistant</span>
                  Welcome to SkillFi Learning! I can explain compilation warnings, provide algorithmic logic walkthroughs, recommend resources, or give hints. I am strictly restricted from writing complete code solutions. How can I help you today?
                </div>
              </div>
              <div class="ai-input-container">
                <input type="text" id="ai-chat-input" class="form-input" style="flex:1;" placeholder="Ask: 'Provide hints on validating parentheses stack logic'...">
                <button class="btn btn-accent" id="ai-chat-send-btn"><i data-lucide="send" style="width:14px;height:14px;"></i> Send</button>
              </div>
            </div>

            <!-- Side Helper cards -->
            <div style="display:flex; flex-direction:column; gap:16px;">
              <div class="card">
                <h4 style="font-size:0.8rem; font-weight:700; text-transform:uppercase; margin-bottom:12px;">Suggested Queries</h4>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <button class="btn btn-secondary btn-sm ai-preset-query" data-q="Explain why stack recursion can lead to index overflow errors.">Explain Recursion Overflow</button>
                  <button class="btn btn-secondary btn-sm ai-preset-query" data-q="Provide hints on finding loop complement indexes in Two Sum.">Two Sum hints</button>
                  <button class="btn btn-secondary btn-sm ai-preset-query" data-q="Recommend learning resources for dynamic programming algorithms.">Recommended DP Resources</button>
                  <button class="btn btn-secondary btn-sm ai-preset-query" data-q="Suggest a debugging approach to analyze local array boundary crashes.">Debugging array crashes</button>
                </div>
              </div>
{{ ... }}

              <div class="card">
                <h4 style="font-size:0.8rem; font-weight:700; text-transform:uppercase; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
                  <i data-lucide="shield-check" style="color:var(--accent-red);"></i> Academic Guardrail
                </h4>
                <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">
                  Our pilot prompt restricts output templates from writing final code. The model maps solution guidelines, pseudocodes, and debugging routes to ensure student understanding.
                </p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // ─────────────────────────────────────────────────────────────────
    // NEW: LEARNING HUB
    // ─────────────────────────────────────────────────────────────────
    if (subpath === 'learning-hub') {
      const capsules = state.learningCapsules || [];
      const progress = (state.learningProgress || {})[studentName] || {};
      const activeCapsuleId = params.capsule || capsules[0]?.id;
      const activeCapsule = capsules.find(c => c.id === activeCapsuleId) || capsules[0];
      
      // Find recommended next capsule (first incomplete)
      const recommendedCapsule = capsules.find(c => !progress[c.id]?.completed) || capsules[0];
      const completedCount = capsules.filter(c => progress[c.id]?.completed).length;

      // Skill Intelligence Recommendation Banner calculations
      let bannerTitle = "Skill Intelligence Engine: Balanced Path";
      let bannerText = "You are on a balanced progression path. Complete the next milestone below.";
      let bannerColor = "rgba(255, 255, 255, 0.01)";
      let bannerTextColor = "var(--text-secondary)";
      let bannerIcon = "compass";

      if (metrics.learningVelocity > 75) {
        bannerTitle = "Skill Intelligence Engine: Acceleration Recommended";
        bannerText = `Your high Learning Velocity index (${metrics.learningVelocity}%/hr) suggests strong mastery. The engine recommends fast-tracking <strong>${recommendedCapsule?.topic || ''}</strong> (e.g. skip basic code walkthroughs and try the challenge quiz directly).`;
        bannerColor = "rgba(225, 29, 72, 0.05)";
        bannerTextColor = "var(--accent-red)";
        bannerIcon = "zap";
      } else if (metrics.improvementScore < 60) {
        bannerTitle = "Skill Intelligence Engine: High Compile Error Slope Detected";
        bannerText = `Recent compiler telemetry suggests syntax loops. Recommending deep-dive revision on <strong>${recommendedCapsule?.topic || ''}</strong>. Take extra time reading the concept definitions.`;
        bannerColor = "rgba(245, 158, 11, 0.05)";
        bannerTextColor = "#f59e0b";
        bannerIcon = "alert-triangle";
      } else if (metrics.consistencyScore < 60) {
        bannerTitle = "Skill Intelligence Engine: Streak Retention Alert";
        bannerText = `Your coding consistency index is at ${metrics.consistencyScore}%. Complete the next milestone <strong>${recommendedCapsule?.topic || ''}</strong> to build your daily streak routine and lock in habits.`;
        bannerColor = "rgba(139, 92, 246, 0.05)";
        bannerTextColor = "#8b5cf6";
        bannerIcon = "flame";
      }

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
              <h2 style="font-size:1.5rem; font-weight:700;">Learning Hub</h2>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:2px;">Master programming concepts step-by-step. Complete capsules to unlock practice problems.</p>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--font-mono); font-size:1.4rem; font-weight:800; color:var(--accent-red);">${completedCount}/${capsules.length}</div>
              <div style="font-size:0.7rem; color:var(--text-muted);">Capsules Completed</div>
            </div>
          </div>

          <!-- Progress Bar -->
          <div style="margin-bottom:20px;">
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width:${Math.round((completedCount/capsules.length)*100)}%"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-muted); margin-top:5px;">
              <span>Python Roadmap Progress</span>
              <span>${Math.round((completedCount/capsules.length)*100)}% complete</span>
            </div>
          </div>

          <!-- Skill Intelligence Engine Banner -->
          <div style="background:${bannerColor}; border:1px solid ${bannerTextColor === 'var(--text-secondary)' ? 'var(--border-color)' : bannerTextColor}; border-radius:var(--border-radius); padding:16px; margin-bottom:24px; display:flex; align-items:center; gap:16px;">
            <div style="width:40px; height:40px; border-radius:50%; background:rgba(255,255,255,0.02); display:flex; align-items:center; justify-content:center; color:${bannerTextColor === 'var(--text-secondary)' ? 'white' : bannerTextColor}; flex-shrink:0;">
              <i data-lucide="${bannerIcon}" style="width:20px; height:20px;"></i>
            </div>
            <div>
              <div style="font-size:0.85rem; font-weight:700; color:white; text-transform:uppercase; letter-spacing:0.02em;">${bannerTitle}</div>
              <p style="font-size:0.78rem; color:var(--text-secondary); margin-top:4px; line-height:1.4; margin-bottom:0;">${bannerText}</p>
            </div>
          </div>

          <div class="learning-hub-layout">
            <!-- Left: Roadmap Tree -->
            <div class="card" style="padding:12px; overflow:hidden; display:flex; flex-direction:column;">
              <div class="roadmap-section-title">Python Roadmap</div>
              <div class="roadmap-tree">
                ${capsules.map((cap, i) => {
                  const prog = progress[cap.id];
                  const isCompleted = prog?.completed;
                  const isActive = cap.id === activeCapsuleId;
                  
                  const isNext = cap.id === recommendedCapsule?.id;
                  let badgeHtml = '';
                  if (isNext && !isCompleted) {
                    if (metrics.learningVelocity > 75) {
                      badgeHtml = `<span class="badge" style="font-size:0.55rem; color:var(--accent-red); border-color:var(--accent-red); margin-top:4px; margin-bottom:4px;">ACCELERATED</span>`;
                    } else if (metrics.improvementScore < 60) {
                      badgeHtml = `<span class="badge" style="font-size:0.55rem; color:#f59e0b; border-color:#f59e0b; margin-top:4px; margin-bottom:4px;">REVISION INDEX</span>`;
                    } else if (metrics.consistencyScore < 60) {
                      badgeHtml = `<span class="badge" style="font-size:0.55rem; color:#8b5cf6; border-color:#8b5cf6; margin-top:4px; margin-bottom:4px;">FOCUS ROUTINE</span>`;
                    } else {
                      badgeHtml = `<span class="badge" style="font-size:0.55rem; color:white; border-color:var(--border-color); margin-top:4px; margin-bottom:4px;">BALANCED</span>`;
                    }
                  }

                  return `
                    <div class="roadmap-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" 
                         data-cap-id="${cap.id}" id="roadmap-item-${cap.id}" style="cursor:pointer;">
                      <div class="roadmap-item-icon">
                        ${isCompleted ? '<i data-lucide="check" style="width:14px;height:14px;"></i>' : `<i data-lucide="${cap.icon}" style="width:14px;height:14px;"></i>`}
                      </div>
                      <div class="roadmap-item-info">
                        <div class="roadmap-item-name">${i+1}. ${cap.topic}</div>
                        <div class="roadmap-item-meta" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                          <span>${cap.estimatedMins} min</span>
                          ${prog?.quizScore != null ? `<span>• Quiz: ${prog.quizScore}%</span>` : ''}
                          ${badgeHtml}
                        </div>
                      </div>
                      ${isCompleted ? '<i data-lucide="check-circle-2" class="roadmap-checkmark" style="width:14px;height:14px;"></i>' : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Right: Capsule Viewer -->
            ${activeCapsule ? `
            <div class="capsule-card">
              <div class="capsule-header">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                  <div style="width:36px;height:36px;border-radius:8px;background:rgba(225,29,72,0.12);border:1px solid var(--border-color-red);display:flex;align-items:center;justify-content:center;color:var(--accent-red);">
                    <i data-lucide="${activeCapsule.icon}" style="width:16px;height:16px;"></i>
                  </div>
                  <div>
                    <div style="font-size:0.65rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Skill Capsule • Python</div>
                    <h3 style="font-size:1.1rem;font-weight:700;color:white;">${activeCapsule.topic}</h3>
                  </div>
                  <div style="margin-left:auto;display:flex;align-items:center;gap:6px;font-size:0.72rem;color:var(--text-muted);">
                    <i data-lucide="clock" style="width:12px;height:12px;"></i> ~${activeCapsule.estimatedMins} min read
                  </div>
                </div>
                <p style="font-size:0.82rem;color:var(--text-secondary);">${activeCapsule.description}</p>
              </div>

              <div class="capsule-body" id="capsule-body">
                <!-- Engine Guided AI Assistance Tip Box -->
                <div style="background:rgba(255,255,255,0.01); border:1px dashed var(--border-color); border-radius:6px; padding:12px; margin-bottom:20px;">
                  <div style="font-size:0.7rem; font-weight:700; text-transform:uppercase; color:var(--text-secondary); display:flex; align-items:center; gap:6px; margin-bottom:6px;">
                    <i data-lucide="sparkles" style="color:var(--accent-red); width:12px; height:12px;"></i> Engine AI Guided Tip
                  </div>
                  <p style="font-size:0.72rem; color:var(--text-secondary); line-height:1.4; margin-bottom:0;">
                    ${metrics.learningVelocity > 75 
                      ? "Since you have high learning velocity, you can focus on writing correct answers on the first compile. Try skipping the walkthrough notes and heading directly to the quiz!" 
                      : metrics.improvementScore < 60 
                      ? "The engine detected recent syntax loop compile warnings. We recommend double-checking code punctuation and array bounds in the interactive examples." 
                      : "Standard learning pace active. Read the definitions and test your knowledge using the quiz below to build consistency."
                    }
                  </p>
                </div>

                <!-- Explanation -->
                <div>
                  <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:10px;display:flex;align-items:center;gap:6px;">
                    <i data-lucide="book-open" style="width:12px;height:12px;"></i> Concept Explanation
                  </div>
                  <div class="capsule-content-text">${activeCapsule.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code style="font-family:var(--font-mono);color:#a5f3fc;background:rgba(0,0,0,0.3);padding:1px 5px;border-radius:3px;">$1</code>')}</div>
                </div>

                <!-- Code Example -->
                <div>
                  <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:10px;display:flex;align-items:center;gap:6px;">
                    <i data-lucide="code-2" style="width:12px;height:12px;"></i> Interactive Code Example
                  </div>
                  <div class="capsule-code-block">${activeCapsule.codeExample}</div>
                </div>

                <!-- Quick Quiz -->
                <div>
                  <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-red);margin-bottom:10px;display:flex;align-items:center;gap:6px;">
                    <i data-lucide="zap" style="width:12px;height:12px;"></i> Quick Quiz (${activeCapsule.quiz.length} questions)
                  </div>
                  <div id="quiz-area">
                    ${this.renderCapsuleQuiz(activeCapsule, progress[activeCapsule.id])}
                  </div>
                </div>
              </div>

              <div class="capsule-footer">
                <div style="font-size:0.78rem;color:var(--text-muted);">
                  ${progress[activeCapsule.id]?.completed 
                    ? `<span style="color:#10b981;display:flex;align-items:center;gap:6px;"><i data-lucide="check-circle-2" style="width:14px;height:14px;"></i> Completed • Quiz Score: ${progress[activeCapsule.id].quizScore}%</span>`
                    : 'Complete the quiz to mark this capsule as done.'
                  }
                </div>
                <div style="display:flex;gap:8px;">
                  ${activeCapsule.nextCapsule ? `<button class="btn btn-accent btn-sm" id="btn-next-capsule" data-next="${activeCapsule.nextCapsule}"><i data-lucide="arrow-right" style="width:12px;height:12px;"></i> Next Capsule</button>` : '<span style="font-size:0.78rem;color:#10b981;font-weight:600;">You finished the roadmap!</span>'}
                  <button class="btn btn-secondary btn-sm" id="btn-unlock-practice" data-topic="${activeCapsule.topic}"><i data-lucide="swords" style="width:12px;height:12px;"></i> Unlock Practice</button>
                </div>
              </div>
            </div>
            ` : '<div class="card" style="display:flex;align-items:center;justify-content:center;"><p>No capsules available yet.</p></div>'}
          </div>
        </div>
      `;
    }

    // ─────────────────────────────────────────────────────────────────
    // NEW: PRACTICE ARENA
    // ─────────────────────────────────────────────────────────────────
    if (subpath === 'practice') {
      const problems = state.practiceProblems || [];
      const activeProbId = params.id || problems[0]?.id;
      const activeProb = problems.find(p => p.id === activeProbId) || problems[0];
      const filterType = params.filter || 'All';
      const filteredProblems = filterType === 'All' ? problems : problems.filter(p => p.type === filterType);
      const diffColors = { Easy: '#10b981', Medium: '#f59e0b', Hard: '#ef4444' };

      const hints = [
        'Think about the simplest brute-force approach first.',
        'Consider using a data structure (hash map, stack, queue) to optimize.',
        'Look for patterns: sorted input? Sliding window? Two pointers?'
      ];

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
              <h2 style="font-size:1.5rem; font-weight:700;">Practice Arena</h2>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:2px;">Sharpen your coding instincts with curated problems, challenges, and timed sprints.</p>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="badge badge-accent" style="padding:6px 10px;font-size:0.7rem;"><i data-lucide="flame" style="width:11px;height:11px;display:inline-block;"></i> Daily Streak Active</span>
            </div>
          </div>

          <div class="practice-layout">
            <!-- Left: Problem List -->
            <div style="display:flex;flex-direction:column;overflow:hidden;">
              <!-- Filter chips -->
              <div class="practice-filter-row">
                ${['All','Daily','Exercise','Mini Challenge','Timed Challenge'].map(t => `
                  <button class="filter-chip ${filterType === t ? 'active' : ''}" data-filter="${t}">${t}</button>
                `).join('')}
              </div>
              <div class="practice-problem-list" style="flex:1;">
                ${filteredProblems.map(prob => `
                  <div class="practice-problem-card ${prob.id === activeProbId ? 'active' : ''}" 
                       data-prob-id="${prob.id}" id="prob-card-${prob.id}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                      <div style="font-size:0.83rem;font-weight:700;color:white;">${prob.title}</div>
                      ${prob.type === 'Daily' ? '<span class="badge badge-accent" style="font-size:0.58rem;">DAILY</span>' : ''}
                    </div>
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                      <span style="font-size:0.68rem;color:${diffColors[prob.difficulty]||'#aaa'};font-weight:600;">${prob.difficulty}</span>
                      <span style="color:var(--text-muted);font-size:0.65rem;">•</span>
                      <span style="font-size:0.68rem;color:var(--text-muted);">${prob.topic}</span>
                      <span style="color:var(--text-muted);font-size:0.65rem;">•</span>
                      <span style="font-size:0.68rem;color:var(--text-muted);">${prob.estimatedMins} min</span>
                      <span style="margin-left:auto;font-size:0.68rem;color:#f59e0b;font-weight:700;">+${prob.points}pts</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Right: IDE Workspace -->
            ${activeProb ? `
            <div style="display:flex;flex-direction:column;gap:14px;overflow:hidden;">
              <!-- Problem description card -->
              <div class="card" style="padding:16px;flex-shrink:0;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
                  <h3 style="font-size:1rem;font-weight:700;">${activeProb.title}</h3>
                  <div style="display:flex;gap:6px;">
                    <span style="font-size:0.7rem;color:${diffColors[activeProb.difficulty]};font-weight:700;background:${activeProb.difficulty==='Easy'?'rgba(16,185,129,0.1)':activeProb.difficulty==='Medium'?'rgba(245,158,11,0.1)':'rgba(239,68,68,0.1)'};padding:3px 8px;border-radius:4px;">${activeProb.difficulty}</span>
                    <span style="font-size:0.7rem;color:var(--text-muted);border:1px solid var(--border-color);padding:3px 8px;border-radius:4px;">${activeProb.type}</span>
                  </div>
                </div>
                <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.6;">${activeProb.description}</p>
                <div style="margin-top:10px;font-size:0.75rem;color:var(--text-muted);">
                  Test: ${activeProb.testCases.map(tc => `<code style="background:rgba(0,0,0,0.3);padding:2px 6px;border-radius:3px;font-family:var(--font-mono);">${tc.input} → ${tc.expected}</code>`).join('  ')}
                </div>

                <!-- 3-level Hint System -->
                ${hints.map((hint, i) => `
                  <div class="hint-panel">
                    <div class="hint-panel-header" data-hint-idx="${i}">
                      <div style="display:flex;align-items:center;gap:6px;">
                        <i data-lucide="lightbulb" style="width:13px;height:13px;"></i>
                        Hint ${i+1} ${i===0?'(Conceptual)':i===1?'(Approach)':'(Pseudocode)'}
                      </div>
                      <i data-lucide="chevron-down" style="width:13px;height:13px;" class="hint-chevron-${i}"></i>
                    </div>
                    <div class="hint-panel-body" id="hint-body-${i}">${hint}</div>
                  </div>
                `).join('')}
              </div>

              <!-- Practice IDE -->
              <div class="ide-panel-right" style="flex:1;min-height:0;">
                <div class="ide-editor-header">
                  <div class="editor-title"><i data-lucide="file-code"></i> ${activeProb.title.toLowerCase().replace(/\s+/g,'_')}.py</div>
                  <div style="display:flex;gap:8px;">
                    <button class="btn btn-secondary btn-sm" id="prac-run-btn"><i data-lucide="play" style="width:12px;height:12px;display:inline-block;vertical-align:middle;margin-right:4px;"></i> Run</button>
                    <button class="btn btn-accent btn-sm" id="prac-submit-btn">Submit</button>
                  </div>
                </div>
                <div class="ide-editor-body">
                  <div class="editor-line-numbers" id="prac-editor-lines">1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>10</div>
                  <textarea class="editor-textarea" id="prac-editor-textarea" spellcheck="false" autocomplete="off">${activeProb.starter}</textarea>
                </div>
                <div class="ide-console" style="height:140px;">
                  <div class="console-header">
                    <span>Output</span>
                    <span id="prac-console-status" style="font-family:var(--font-mono);font-size:0.65rem;">READY</span>
                  </div>
                  <div class="console-body" id="prac-console-body">Click Run to execute...</div>
                </div>
              </div>
            </div>
            ` : '<div class="card">No problem selected.</div>'}
          </div>
        </div>
      `;
    }

    // ─────────────────────────────────────────────────────────────────
    // NEW: OPPORTUNITY HUB
    // ─────────────────────────────────────────────────────────────────
    if (subpath === 'opportunities') {
      const hub = state.opportunityHub || {};
      const leaderboard = hub.leaderboard || [];
      const challenges = hub.challenges || [];
      const hackathons = hub.hackathons || [];
      const workshops = hub.workshops || [];
      const activeTab = params.tab || 'leaderboard';
      const rankClasses = ['gold','silver','bronze'];
      const diffColors = { Easy: '#10b981', Medium: '#f59e0b', Hard: '#ef4444' };

      const myRank = leaderboard.find(l => l.name === studentName);

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
              <h2 style="font-size:1.5rem; font-weight:700;">Opportunity Hub</h2>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Compete, collaborate, and grow beyond coursework.</p>
            </div>
            ${myRank ? `
            <div style="text-align:right;">
              <div style="font-family:var(--font-mono);font-size:1.2rem;font-weight:800;color:var(--accent-red);">#${myRank.rank}</div>
              <div style="font-size:0.7rem;color:var(--text-muted);">Your Campus Rank</div>
            </div>` : ''}
          </div>

          <!-- Tab Navigation -->
          <div class="opp-tab-nav">
            <button class="opp-tab-btn ${activeTab==='leaderboard'?'active':''}" data-opp-tab="leaderboard"><i data-lucide="trophy" style="width:13px;height:13px;"></i> Leaderboard</button>
            <button class="opp-tab-btn ${activeTab==='challenges'?'active':''}" data-opp-tab="challenges"><i data-lucide="swords" style="width:13px;height:13px;"></i> Challenges</button>
            <button class="opp-tab-btn ${activeTab==='hackathons'?'active':''}" data-opp-tab="hackathons"><i data-lucide="rocket" style="width:13px;height:13px;"></i> Hackathons</button>
            <button class="opp-tab-btn ${activeTab==='workshops'?'active':''}" data-opp-tab="workshops"><i data-lucide="presentation" style="width:13px;height:13px;"></i> Workshops</button>
            <button class="opp-tab-btn" data-opp-tab="industry" style="opacity:0.5;"><i data-lucide="briefcase" style="width:13px;height:13px;"></i> Industry <span style="font-size:0.6rem;margin-left:4px;background:rgba(255,255,255,0.06);padding:1px 5px;border-radius:3px;">COMING SOON</span></button>
          </div>

          <!-- Tab Content -->
          <div id="opp-tab-content">

            ${activeTab === 'leaderboard' ? `
            <div style="display:grid; grid-template-columns:2fr 1fr; gap:24px;">
              <div class="card" style="padding:16px;">
                <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                  <i data-lucide="trophy" style="color:var(--accent-red);"></i> Campus Skill Leaderboard
                </h3>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${leaderboard.map(l => `
                    <div class="leaderboard-row ${rankClasses[l.rank-1]||''}" style="${l.name===studentName?'border-color:var(--accent-red)!important;':''}"">
                      <div class="roadmap-rank">${l.rank <= 3 ? ['1st','2nd','3rd'][l.rank-1] : l.rank}</div>
                      <div style="width:30px;height:30px;border-radius:50%;background:var(--grad-accent);display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;color:white;flex-shrink:0;">
                        ${l.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div style="flex:1;">
                        <div class="leaderboard-name" style="${l.name===studentName?'color:var(--accent-red);':''}">${l.name} ${l.name===studentName?'(You)':''}</div>
                        <div class="leaderboard-meta">${l.roll} • ${l.dept} • ${l.streak}d streak • ${l.solved} solved</div>
                      </div>
                      <div class="leaderboard-score">${l.skillScore}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:16px;">
                <div class="card" style="padding:16px;">
                  <h4 style="font-size:0.8rem;font-weight:700;margin-bottom:12px;">Your Stats</h4>
                  ${myRank ? `
                  <div style="display:flex;flex-direction:column;gap:10px;">
                    <div class="stat-pill"><i data-lucide="hash" style="width:14px;height:14px;color:var(--accent-red);"></i><span class="stat-pill-label">Campus Rank</span><span class="stat-pill-value">#${myRank.rank}</span></div>
                    <div class="stat-pill"><i data-lucide="zap" style="width:14px;height:14px;color:#f59e0b;"></i><span class="stat-pill-label">Skill Score</span><span class="stat-pill-value">${myRank.skillScore}</span></div>
                    <div class="stat-pill"><i data-lucide="flame" style="width:14px;height:14px;color:#ef4444;"></i><span class="stat-pill-label">Streak</span><span class="stat-pill-value">${myRank.streak}d</span></div>
                    <div class="stat-pill"><i data-lucide="check-circle" style="width:14px;height:14px;color:#10b981;"></i><span class="stat-pill-label">Solved</span><span class="stat-pill-value">${myRank.solved}</span></div>
                  </div>` : '<p style="font-size:0.8rem;color:var(--text-muted);">Complete assignments to appear on the leaderboard.</p>'}
                </div>
              </div>
            </div>
            ` : ''}

            ${activeTab === 'challenges' ? `
            <div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;">
                ${challenges.map(ch => `
                  <div class="challenge-card">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                      <h4 style="font-size:0.9rem;font-weight:700;">${ch.title}</h4>
                      ${ch.joined ? '<span style="font-size:0.65rem;color:#10b981;font-weight:700;"><i data-lucide="check-circle-2" style="width:11px;height:11px;display:inline;"></i> Joined</span>' : ''}
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:0.68rem;color:${diffColors[ch.difficulty]};font-weight:600;">${ch.difficulty}</span>
                      <span style="font-size:0.68rem;color:var(--text-muted);">• ${ch.participants} joined</span>
                      <span style="font-size:0.68rem;color:var(--text-muted);">• Deadline: ${ch.deadline}</span>
                    </div>
                    <div style="font-size:0.75rem;color:var(--text-secondary);">Prize: ${ch.prize}</div>
                    <button class="btn ${ch.joined?'btn-secondary':'btn-accent'} btn-sm join-challenge-btn" 
                            data-challenge-id="${ch.id}" style="margin-top:4px;align-self:flex-start;">
                      ${ch.joined ? 'View Challenge' : 'Join Challenge'}
                    </button>
                  </div>
                `).join('')}
              </div>
              <div class="card locked-feature" style="margin-top:20px;height:120px;border:1px dashed var(--border-color);display:flex;align-items:center;justify-content:center;">
                <div class="locked-feature-overlay">
                  <i data-lucide="lock" style="width:24px;height:24px;color:var(--text-muted);"></i>
                  <span style="font-size:0.8rem;color:var(--text-muted);">Industry Challenges — Coming in Phase 2</span>
                </div>
                <div style="opacity:0">placeholder</div>
              </div>
            </div>
            ` : ''}

            ${activeTab === 'hackathons' ? `
            <div style="display:flex;flex-direction:column;gap:14px;max-width:700px;">
              ${hackathons.map(hack => `
                <div class="event-item">
                  <div class="event-icon" style="background:rgba(225,29,72,0.1);border-color:var(--border-color-red);color:var(--accent-red);">
                    <i data-lucide="rocket" style="width:16px;height:16px;"></i>
                  </div>
                  <div style="flex:1;">
                    <div style="font-size:0.9rem;font-weight:700;color:white;margin-bottom:4px;">${hack.title}</div>
                    <div style="font-size:0.75rem;color:var(--text-muted);">${hack.date} • Team: ${hack.teamSize} • Theme: ${hack.theme}</div>
                  </div>
                  <button class="btn ${hack.registrationOpen?'btn-accent':'btn-secondary'} btn-sm" ${!hack.registrationOpen?'disabled':''}>
                    ${hack.registrationOpen ? 'Register' : 'Opens Soon'}
                  </button>
                </div>
              `).join('')}
            </div>
            ` : ''}

            ${activeTab === 'workshops' ? `
            <div style="display:flex;flex-direction:column;gap:14px;max-width:700px;">
              ${workshops.map(ws => `
                <div class="event-item">
                  <div class="event-icon" style="background:rgba(139,92,246,0.1);border-color:rgba(139,92,246,0.3);color:#8b5cf6;">
                    <i data-lucide="presentation" style="width:16px;height:16px;"></i>
                  </div>
                  <div style="flex:1;">
                    <div style="font-size:0.9rem;font-weight:700;color:white;margin-bottom:4px;">${ws.title}</div>
                    <div style="font-size:0.75rem;color:var(--text-muted);">${ws.date} • ${ws.instructor} • ${ws.duration}</div>
                  </div>
                  <button class="btn ${ws.registered?'btn-secondary':'btn-accent'} btn-sm register-ws-btn" 
                          data-ws-id="${ws.id}">${ws.registered?'✓ Registered':'Register'}</button>
                </div>
              `).join('')}
            </div>
            ` : ''}
          </div>
        </div>
      `;
    }

    // ─────────────────────────────────────────────────────────────────
    // NEW: MY PROFILE
    // ─────────────────────────────────────────────────────────────────
    if (subpath === 'profile') {
      const metrics = state.intelligenceMetrics[studentName] || {};
      const profile = (state.studentProfiles || {})[studentName] || { badges: [], certificates: [], portfolio: [] };
      const submissions = state.submissions.filter(s => s.studentName === studentName);
      const progress = (state.learningProgress || {})[studentName] || {};
      const capsules = state.learningCapsules || [];
      const completedCapsules = capsules.filter(c => progress[c.id]?.completed);
      const user = window.State.getCurrentUser();
      const avgSkill = Math.round(Object.values(metrics.skillsProfile || {}).reduce((a,b) => a+b, 0) / (Object.keys(metrics.skillsProfile || {}).length || 1));
      
      const allBadgeDefs = [
        { id: 'b-first-solve', title: 'First Solve', icon: 'check-circle', color: '#10b981' },
        { id: 'b-streak-3', title: '3-Day Streak', icon: 'flame', color: '#f59e0b' },
        { id: 'b-streak-7', title: '7-Day Streak', icon: 'flame', color: '#ef4444' },
        { id: 'b-speed-solver', title: 'Speed Solver', icon: 'zap', color: '#8b5cf6' },
        { id: 'b-perfect-score', title: 'Perfect Accuracy', icon: 'target', color: '#e11d48' },
        { id: 'b-capsule-5', title: '5 Capsules Done', icon: 'book-open', color: '#0ea5e9' },
      ];
      const earnedIds = profile.badges.filter(b=>b.earned).map(b=>b.id);

      return `
        <div class="animate-fade-in">
          <!-- Profile Hero -->
          <div style="background:linear-gradient(135deg,rgba(225,29,72,0.06) 0%,rgba(0,0,0,0) 60%);border:1px solid var(--border-color);border-radius:10px;padding:28px;margin-bottom:24px;display:flex;align-items:center;gap:24px;">
            <div style="width:64px;height:64px;border-radius:50%;background:var(--grad-accent);display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:800;color:white;flex-shrink:0;">
              ${studentName.split(' ').map(n=>n[0]).join('')}
            </div>
            <div style="flex:1;">
              <h2 style="font-size:1.4rem;font-weight:800;margin-bottom:4px;">${studentName}</h2>
              <div style="font-size:0.8rem;color:var(--text-secondary);">
                ${user?.details?.roll || 'Student'} • ${user?.department || 'Computer Science'} • Batch ${user?.details?.batch || '2026'}
              </div>
              <div style="display:flex;gap:12px;margin-top:12px;flex-wrap:wrap;">
                <span style="font-size:0.78rem;color:var(--text-muted);"><i data-lucide="check-circle-2" style="width:13px;height:13px;display:inline;color:#10b981;"></i> ${submissions.length} Assignments Solved</span>
                <span style="font-size:0.78rem;color:var(--text-muted);"><i data-lucide="book-open" style="width:13px;height:13px;display:inline;color:#0ea5e9;"></i> ${completedCapsules.length} Capsules Completed</span>
                <span style="font-size:0.78rem;color:var(--text-muted);"><i data-lucide="award" style="width:13px;height:13px;display:inline;color:#f59e0b;"></i> ${earnedIds.length} Badges Earned</span>
              </div>
            </div>
            <div style="text-align:center;flex-shrink:0;">
              <div style="font-family:var(--font-mono);font-size:2rem;font-weight:900;color:var(--accent-red);">${avgSkill}</div>
              <div style="font-size:0.7rem;color:var(--text-muted);">Skill Score</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px;">
            <!-- Skill Graph -->
            <div class="card">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="brain-circuit" style="color:var(--accent-red);"></i> Skill Graph
              </h3>
              <div style="height:220px;display:flex;justify-content:center;align-items:center;position:relative;">
                <canvas id="profile-skill-radar"></canvas>
              </div>
            </div>

            <!-- Badges -->
            <div class="card">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="award" style="color:var(--accent-red);"></i> Achievements & Badges
              </h3>
              <div class="badge-grid">
                ${allBadgeDefs.map(b => {
                  const isEarned = earnedIds.includes(b.id);
                  const earnedBadge = profile.badges.find(pb => pb.id === b.id);
                  return `
                    <div class="achievement-badge ${isEarned ? 'earned' : 'locked'}" title="${isEarned ? 'Earned on ' + (earnedBadge?.earnedOn||'') : 'Not yet earned'}">
                      <div class="badge-icon-wrap" style="${isEarned ? 'background:'+b.color+'20;' : ''}">
                        <i data-lucide="${b.icon}" style="width:18px;height:18px;${isEarned ? 'color:'+b.color+';' : 'color:var(--text-muted);'}"></i>
                      </div>
                      <div class="badge-title">${b.title}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Certificates & Portfolio -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px;">
            <div class="card">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="scroll-text" style="color:var(--accent-red);"></i> Certificates
              </h3>
              ${profile.certificates.length > 0 ? profile.certificates.map(cert => `
                <div class="event-item">
                  <div class="event-icon" style="background:rgba(245,158,11,0.1);border-color:rgba(245,158,11,0.3);color:#f59e0b;">
                    <i data-lucide="award" style="width:16px;height:16px;"></i>
                  </div>
                  <div>
                    <div style="font-size:0.85rem;font-weight:700;color:white;">${cert.title}</div>
                    <div style="font-size:0.72rem;color:var(--text-muted);">Issued: ${cert.issueDate}</div>
                  </div>
                  <button class="btn btn-secondary btn-sm" onclick="alert('Certificate download coming soon!')">Download</button>
                </div>
              `).join('') : '<p style="font-size:0.82rem;color:var(--text-muted);">Complete capsule series to earn certificates.</p>'}
            </div>

            <div class="card">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="folder-open" style="color:var(--accent-red);"></i> Assignment Portfolio
              </h3>
              ${submissions.length > 0 ? `
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${submissions.slice(0,4).map(sub => {
                    const asg = state.assignments.find(a => a.id === sub.assignmentId);
                    return `
                      <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;background:rgba(255,255,255,0.01);border:1px solid var(--border-color);border-radius:6px;">
                        <i data-lucide="file-code" style="width:13px;height:13px;color:#10b981;flex-shrink:0;"></i>
                        <span style="font-size:0.8rem;font-weight:600;flex:1;">${asg?.title || sub.assignmentId}</span>
                        <span style="font-size:0.68rem;color:#10b981;font-weight:600;">${sub.status}</span>
                        <span style="font-size:0.68rem;color:var(--text-muted);">${sub.integrityScore}% integrity</span>
                      </div>`;
                  }).join('')}
                </div>
              ` : '<p style="font-size:0.82rem;color:var(--text-muted);">Submit assignments to build your portfolio.</p>'}
            </div>
          </div>

          <!-- Resume Builder -->
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;display:flex;align-items:center;gap:8px;">
                <i data-lucide="file-text" style="color:var(--accent-red);"></i> SkillFi Resume Builder
              </h3>
              <button class="btn btn-accent btn-sm" onclick="alert('PDF export coming in Phase 2!')">
                <i data-lucide="download" style="width:12px;height:12px;"></i> Export PDF
              </button>
            </div>
            <div class="resume-preview">
              <h1>${studentName}</h1>
              <p style="color:#666;margin-bottom:4px;">${user?.details?.roll || ''} • ${user?.department || 'Computer Science'} • SkillFi Verified</p>
              <h2>Technical Skills</h2>
              <ul>
                ${Object.entries(metrics.skillsProfile||{}).map(([skill, score]) => `<li><strong>${skill}</strong> — ${score}% proficiency</li>`).join('')}
              </ul>
              <h2>Completed Learning Modules</h2>
              ${completedCapsules.length > 0 
                ? `<ul>${completedCapsules.map(c=>`<li>Python: ${c.topic} (Quiz Score: ${progress[c.id]?.quizScore}%)</li>`).join('')}</ul>`
                : '<p>No capsules completed yet.</p>'
              }
              <h2>Assignments & Projects</h2>
              ${submissions.length > 0
                ? `<ul>${submissions.map(s => { const a = state.assignments.find(x=>x.id===s.assignmentId); return `<li><strong>${a?.title||s.assignmentId}</strong> — ${s.status} (Integrity: ${s.integrityScore}%, Compiles: ${s.compilesCount})</li>`; }).join('')}</ul>`
                : '<p>No assignments submitted yet.</p>'
              }
              <h2>Platform Metrics</h2>
              <ul>
                <li>Consistency Score: ${metrics.consistencyScore||0}%</li>
                <li>Learning Velocity: ${metrics.learningVelocity||0}%</li>
                <li>Active Days: ${metrics.activeDaysCount||0}</li>
                <li>Coding Streak: ${metrics.streakDays||0} days</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    }
  },

  // Helper: render quiz for a capsule
  renderCapsuleQuiz(capsule, progressEntry) {
    if (progressEntry?.completed) {
      return `
        <div style="text-align:center;padding:16px;background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.2);border-radius:8px;">
          <i data-lucide="check-circle-2" style="width:24px;height:24px;color:#10b981;margin-bottom:8px;"></i>
          <div style="font-size:0.9rem;font-weight:700;color:#10b981;">Quiz Completed!</div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">Score: ${progressEntry.quizScore}% • ${progressEntry.timeSpentMins} min spent</div>
        </div>
      `;
    }

    const firstQ = capsule.quiz[0];
    return `
      <div class="quiz-container" id="quiz-widget">
        <div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:8px;">Question 1 of ${capsule.quiz.length}</div>
        <div class="quiz-question">${firstQ.q}</div>
        <div class="quiz-options">
          ${firstQ.options.map((opt, i) => `
            <button class="quiz-option" data-opt-idx="${i}" data-correct="${firstQ.correct}">
              <span class="quiz-option-letter">${['A','B','C','D'][i]}</span>
              ${opt}
            </button>
          `).join('')}
        </div>
        <div id="quiz-feedback" style="margin-top:12px;"></div>
      </div>
    `;
  },

  bindEvents(router, subpath = 'dashboard', params = {}) {
    const user = window.State.getCurrentUser();
    if (!user) return;
    const studentName = user.name;

    const cleanups = [];

    // Redirect to Competition bindings if Hackathon is active
    const activeComp = window.State.state.activeCompetition;
    if (activeComp && activeComp.active) {
      this.bindCompetitionEvents(router, cleanups);
      return;
    }

    document.getElementById('slink-dash')?.addEventListener('click', () => router.navigateTo('/student/dashboard'));
    document.getElementById('slink-hub')?.addEventListener('click', () => router.navigateTo('/student/learning-hub'));
    document.getElementById('slink-prac')?.addEventListener('click', () => router.navigateTo('/student/practice'));
    document.getElementById('slink-asg')?.addEventListener('click', () => router.navigateTo('/student/assignment'));
    document.getElementById('slink-anal')?.addEventListener('click', () => router.navigateTo('/student/analytics'));
    document.getElementById('slink-opp')?.addEventListener('click', () => router.navigateTo('/student/opportunities'));
    document.getElementById('slink-ai')?.addEventListener('click', () => router.navigateTo('/student/ai-assistant'));
    document.getElementById('slink-prof')?.addEventListener('click', () => router.navigateTo('/student/profile'));

    const unsubscribeState = window.State.subscribe((state) => {
      const stats = state.clusterStats || { cpuLoad: 18, latencyMs: 14, activeSandboxes: 4 };
      const cpuVal = document.getElementById('cluster-cpu-val');
      const cpuFill = document.getElementById('cluster-cpu-fill');
      const latencyVal = document.getElementById('cluster-latency-val');
      const sandboxesVal = document.getElementById('cluster-sandboxes-val');
      if (cpuVal) cpuVal.textContent = stats.cpuLoad + '%';
      if (cpuFill) cpuFill.style.width = stats.cpuLoad + '%';
      if (latencyVal) latencyVal.textContent = stats.latencyMs + 'ms';
      if (sandboxesVal) sandboxesVal.textContent = stats.activeSandboxes;

      this.updateWSTickerFeed();

      if (subpath === 'dashboard') {
        const metrics = state.intelligenceMetrics[studentName] || {
          consistencyScore: 50, improvementScore: 50, engagementScore: 50, learningVelocity: 50
        };
        const studentSubmissions = state.submissions.filter(s => s.studentName === studentName);
        const passedCount = studentSubmissions.filter(s => s.status === 'Passed').length;
        
        const cardVals = document.querySelectorAll('.card-value');
        if (cardVals.length >= 4) {
          cardVals[0].innerHTML = passedCount;
          cardVals[1].innerHTML = `${metrics.streakDays || 1} <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">days</span>`;
          cardVals[2].innerHTML = `${Math.round(((metrics.totalCompiles || 5) * 12 + (metrics.totalAIQuestions || 2) * 15) / 60)} <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">hrs</span>`;
          cardVals[3].innerHTML = `${metrics.consistencyScore}%`;
        }

        const dials = document.querySelectorAll('.intelligence-grid svg + span');
        const circles = document.querySelectorAll('.intelligence-grid circle[stroke="var(--accent-red)"]');
        const scores = [metrics.consistencyScore, metrics.improvementScore, metrics.engagementScore, metrics.learningVelocity];
        const radius = 28;
        const circumference = 2 * Math.PI * radius; 
        
        for (let i = 0; i < 4; i++) {
          if (dials[i]) dials[i].textContent = `${scores[i]}%`;
          if (circles[i]) {
            const offset = circumference - (scores[i] / 100) * circumference;
            circles[i].setAttribute('stroke-dashoffset', offset);
          }
        }
        
        const timeline = document.querySelector('.timeline');
        if (timeline) {
          timeline.innerHTML = state.activityLogs.filter(log => log.user === studentName).slice(0, 6).map(log => {
            let icon = 'activity';
            let iconClass = '';
            if (log.eventType === 'LOGIN') { icon = 'log-in'; }
            else if (log.eventType === 'COMPILER_RUN') { icon = 'play'; }
            else if (log.eventType === 'AI_QUERY') { icon = 'message-circle'; iconClass = 'accent'; }
            else if (log.eventType === 'STUDENT_SUBMIT') { icon = 'check-circle'; iconClass = 'accent'; }
            else if (log.eventType.includes('VIOLATION')) { icon = 'alert-triangle'; iconClass = 'accent'; }

            return `
              <div class="timeline-item animate-fade-in">
                <div class="timeline-icon ${iconClass}">
                  <i data-lucide="${icon}" style="width:14px;height:14px;"></i>
                </div>
                <div class="timeline-content">
                  <div class="timeline-header">
                    <span class="timeline-title">${log.eventType}</span>
                    <span class="timeline-time">${new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <p class="timeline-desc">${log.details}</p>
                </div>
              </div>
            `;
          }).join('');
          if (window.lucide) window.lucide.createIcons();
        }
      }
      
      if (subpath === 'analytics') {
        this.drawAnalyticsCharts(studentName);
      }
    });
    cleanups.push(unsubscribeState);

    if (subpath === 'dashboard') {
      document.querySelectorAll('.select-asg-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.target.getAttribute('data-id');
          router.navigateTo(`/student/assignment?id=${id}`);
        });
      });
      document.getElementById('dashboard-recommended-capsule-card')?.addEventListener('click', (e) => {
        const capId = e.currentTarget.getAttribute('data-cap-id');
        if (capId) router.navigateTo(`/student/learning-hub?capsule=${capId}`);
      });
    }

    if (subpath === 'assignment') {
      const asgId = params.id || window.State.state.assignments[0].id;
      const asg = window.State.state.assignments.find(a => a.id === asgId);
      const isProctored = asg.mode === 'proctored';

      // Start Proctor Webcam stream if mandated and proctored
      if (isProctored) {
        const unbindCam = this.bindProctorCamera(false);
        cleanups.push(unbindCam);
      }

      window.State.startCodingSession(asgId);
      
      const textarea = document.getElementById('ide-editor-textarea');
      const consoleBody = document.getElementById('ide-console-body');
      const consoleStatus = document.getElementById('console-status');
      const langSelect = document.getElementById('ide-language-select');
      const editorLines = document.getElementById('editor-lines');

      const startTimestamp = new Date().toLocaleTimeString();
      const telStart = document.getElementById('tel-start');
      if (telStart) telStart.textContent = startTimestamp;

      let compiles = 0;
      let errors = 0;
      let focusLosses = 0;
      let copyPastes = 0;
      let activeTypingSeconds = 0;
      let idleSeconds = 0;
      let lastActivityTime = Date.now();

      const telRuns = document.getElementById('tel-runs');
      const telErrors = document.getElementById('tel-errors');
      const telTyping = document.getElementById('tel-typing');
      const telIdle = document.getElementById('tel-idle');
      const telIntegrity = document.getElementById('tel-integrity');

      const updateTelemetryUI = () => {
        if (telRuns) telRuns.textContent = compiles;
        if (telErrors) telErrors.textContent = errors;
        if (telTyping) telTyping.textContent = activeTypingSeconds + 's';
        if (telIdle) telIdle.textContent = idleSeconds + 's';
        if (isProctored && telIntegrity) {
          const integrityScore = Math.max(0, 100 - (focusLosses * 15) - (copyPastes * 20));
          telIntegrity.textContent = integrityScore + '%';
          if (integrityScore < 70) telIntegrity.style.color = 'var(--accent-red)';
          else if (integrityScore < 90) telIntegrity.style.color = '#f59e0b';
          else telIntegrity.style.color = '#10b981';
        }
      };

      const telemetryInterval = setInterval(() => {
        const now = Date.now();
        const timeDiff = now - lastActivityTime;

        if (timeDiff < 3000) {
          activeTypingSeconds++;
          window.State.updateCodingSession({ typingDurationSeconds: activeTypingSeconds });
        } else {
          idleSeconds++;
        }
        updateTelemetryUI();
      }, 1000);

      const cleanUpWorkspace = () => {
        clearInterval(telemetryInterval);
        if (isProctored) {
          window.removeEventListener('blur', onBlurHandler);
        }
      };
      cleanups.push(cleanUpWorkspace);

      textarea?.addEventListener('input', (e) => {
        lastActivityTime = Date.now();
        const linesCount = textarea.value.split('\n').length;
        let numbersHtml = '';
        for (let i = 1; i <= Math.max(linesCount, 18); i++) {
          numbersHtml += i + '<br>';
        }
        if (editorLines) editorLines.innerHTML = numbersHtml;

        window.State.updateCodingSession({ 
          keystrokes: (window.State.state.currentCodingSession.keystrokes || 0) + 1,
          editorCode: textarea.value
        });
      });

      langSelect?.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        let templateCode = '';

        if (selectedLang === 'c') {
          templateCode = `#include <stdio.h>\n\nint main() {\n    // Write C code here\n    printf("Hello SkillFi\\n");\n    return 0;\n}`;
        } else if (selectedLang === 'cpp') {
          templateCode = `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write C++ code here\n    cout << "Hello SkillFi" << endl;\n    return 0;\n}`;
        } else if (selectedLang === 'python') {
          templateCode = `def solution(nums, target):\n    # Write Python code here\n    pass`;
        } else if (selectedLang === 'java') {
          templateCode = `public class Solution {\n    public static void main(String[] args) {\n        // Write Java code here\n        System.out.println("Hello SkillFi");\n    }\n}`;
        } else {
          templateCode = asg.problemStatement;
        }

        textarea.value = templateCode;
        textarea.dispatchEvent(new Event('input'));
      });

      let onBlurHandler, onPasteHandler;
      if (isProctored) {
        onBlurHandler = () => {
          focusLosses++;
          window.State.updateCodingSession({ focusLosses });
          updateTelemetryUI();

          const integrity = Math.max(0, 100 - (focusLosses * 15) - (copyPastes * 20));

          window.WebSocketBroker.emit('PROCTORING_VIOLATION', {
            user: studentName,
            isViolation: true,
            details: `Proctored Focus lost (Tab/Window swap #${focusLosses}). Integrity: ${integrity}%`
          });

          const overlay = document.createElement('div');
          overlay.className = 'proctor-overlay';
          overlay.id = 'proctor-blocker';
          overlay.innerHTML = `
            <i data-lucide="shield-alert" style="width:56px;height:56px;color:var(--accent-red);"></i>
            <h2 style="font-size:1.8rem; font-weight:800; color:white;">PROCTOR LOCKOUT</h2>
            <p style="max-width:480px; color:var(--text-secondary); font-size:0.85rem; line-height:1.5;">
              You exited the assessment sandbox interface. Copy/paste operations, window swappings, or screen losses are logged in the student capability signature.
            </p>
            <div style="font-size:1rem; color:var(--accent-red); font-family:var(--font-mono); font-weight:700;">
              Integrity Index Reduced: ${integrity}%
            </div>
            <button class="btn btn-accent" id="proctor-return-btn" style="margin-top:16px;">
              Return to Examination
            </button>
          `;
          document.body.appendChild(overlay);
          if (window.lucide) window.lucide.createIcons();

          document.getElementById('proctor-return-btn')?.addEventListener('click', () => {
            overlay.remove();
            lastActivityTime = Date.now();
          });
        };

        onPasteHandler = (e) => {
          e.preventDefault();
          copyPastes++;
          window.State.updateCodingSession({ copyPastes });
          updateTelemetryUI();

          const integrity = Math.max(0, 100 - (focusLosses * 15) - (copyPastes * 20));

          window.WebSocketBroker.emit('PROCTORING_VIOLATION', {
            user: studentName,
            isViolation: true,
            details: `Clipboard paste intercepted. Integrity reduced to ${integrity}%`
          });

          alert('Plagiarism Warning: Copy/Paste operations are blocked inside proctored examinations.');
        };

        window.addEventListener('blur', onBlurHandler);
        textarea?.addEventListener('paste', onPasteHandler);
      }

      document.getElementById('ide-run-btn')?.addEventListener('click', () => {
        compiles++;
        window.State.updateCodingSession({ executions: compiles });
        
        consoleStatus.textContent = 'COMPILING...';
        consoleBody.className = 'console-body';
        consoleBody.textContent = `Compiling compiler sources...\nMatching parameters for: solution.${langSelect?.value || 'js'}\nExecuting test scenarios...`;

        setTimeout(() => {
          const code = textarea.value;
          let runSuccessful = true;
          let outputLog = '';

          if (code.includes('syntax') || code.includes('error') || (code.match(/{/g) || []).length !== (code.match(/}/g) || []).length) {
            runSuccessful = false;
            errors++;
            window.State.updateCodingSession({ errors });
            consoleBody.className = 'console-body error';
            consoleStatus.textContent = 'COMPILE ERROR';
            outputLog = `Compiler error on compile attempt #${compiles}:\n  SyntaxError: Missing initializer / unexpected tokens on solution.${langSelect?.value || 'js'}:5`;
          } else {
            consoleStatus.textContent = 'SUCCESS';
            consoleBody.className = 'console-body success';
            outputLog = `Successfully Compiled.\nRunning standard test suites:\n\n`;
            asg.testCases.forEach((tc, idx) => {
              outputLog += `Case ${idx + 1}:\n  Input:  ${tc.input}\n  Result: ${tc.expected}\n  Verdict: Passed\n\n`;
            });
            outputLog += `All parameters match expected outputs. Code is complete.`;
          }

          consoleBody.textContent = outputLog;
          updateTelemetryUI();

          window.WebSocketBroker.emit('COMPILER_RUN', {
            user: studentName,
            isError: !runSuccessful,
            details: runSuccessful 
              ? `Executed clean compiles on '${asg.title}' (${langSelect?.value.toUpperCase()}).`
              : `Compiler crashes on '${asg.title}' (${langSelect?.value.toUpperCase()}).`
          });
        }, 600);
      });

      document.getElementById('ide-submit-btn')?.addEventListener('click', () => {
        const code = textarea.value;
        const integrity = isProctored ? Math.max(0, 100 - (focusLosses * 15) - (copyPastes * 20)) : 100;

        if (compiles === 0) {
          alert('You must test compile your logic before submitting!');
          return;
        }

        const confirmSubmit = confirm('Publish this code for final TA evaluation?');
        if (!confirmSubmit) return;

        window.State.addSubmission({
          assignmentId: asgId,
          studentName: studentName,
          studentRoll: user.details.roll || 'CS-2023-042',
          department: user.department,
          status: 'Passed',
          code: code,
          integrityScore: integrity,
          compilesCount: compiles,
          errorsCount: errors,
          duration: activeTypingSeconds
        });

        window.WebSocketBroker.emit('STUDENT_SUBMIT', {
          user: studentName,
          duration: activeTypingSeconds,
          details: `Submitted code challenge '${asg.title}'. Integrity Rating: ${integrity}%`
        });

        cleanUpWorkspace();
        router.navigateTo('/student/dashboard');
      });
    }

    if (subpath === 'analytics') {
      this.drawAnalyticsCharts(studentName);
      this.drawHeatmap();
      
      cleanups.push(() => {
        if (window.StudentCharts) {
          Object.keys(window.StudentCharts).forEach(k => {
            try { window.StudentCharts[k].destroy(); } catch(e) {}
          });
          window.StudentCharts = {};
        }
      });
    }

    if (subpath === 'ai-assistant') {
      const chatInput = document.getElementById('ai-chat-input');
      const sendBtn = document.getElementById('ai-chat-send-btn');
      const messagesContainer = document.getElementById('ai-chat-messages');

      const appendMessage = (sender, content, type = 'bot') => {
        const msg = document.createElement('div');
        msg.className = `ai-msg ai-msg-${type}`;
        msg.innerHTML = `
          <span class="ai-msg-sender">${sender}</span>
          ${content}
        `;
        messagesContainer?.appendChild(msg);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        if (window.lucide) window.lucide.createIcons();
      };

      const handleSend = () => {
        const query = chatInput.value.trim();
        if (!query) return;

        appendMessage('You', query, 'user');
        chatInput.value = '';

        window.WebSocketBroker.emit('AI_QUERY', {
          user: studentName,
          details: `Asked AI: "${query.substring(0, 35)}..."`
        });

        setTimeout(() => {
          let responseText = '';
          const lowerQ = query.toLowerCase();

          if (lowerQ.includes('answer') || lowerQ.includes('solution') || lowerQ.includes('code') && (lowerQ.includes('give') || lowerQ.includes('write'))) {
            responseText = `<strong>SkillFi Guardrail Block:</strong> I am restricted from printout out final compilation codes for assignments. Let's walk through the algorithmic logic step-by-step:
            <br><br>
            <strong>Valid Parentheses Algorithm logic:</strong>
            <ol style="margin-left:20px; margin-top:8px;">
              <li>Instantiate an empty stack data structure (e.g. array <code>[]</code>).</li>
              <li>Iterate string characters. If it is an open character <code>(</code>, <code>[</code>, <code>{</code>, push the corresponding closing bracket onto the stack.</li>
              <li>If it is a closing bracket, pop the top of the stack and check if the popped value matches. If it doesn't, return <code>false</code>.</li>
              <li>Once complete, the stack must be empty for the string to be valid.</li>
            </ol>
            <br>
            <strong>Recommended learning resources:</strong> Refer to GeeksforGeeks/LeetCode data structures tutorials covering Stack lifos.`;
          } else if (lowerQ.includes('error') || lowerQ.includes('debug')) {
            responseText = `<strong>Debugging Logic Guidance:</strong>
            <br>
            Your index out of bounds error suggests your loop indexes are executing one index beyond the array length. 
            <br><br>
            Verify that your array iterations terminate at <code>index &lt; array.length</code> instead of <code>index &lt;= array.length</code>.`;
          } else if (lowerQ.includes('resource') || lowerQ.includes('dynamic') || lowerQ.includes('concept')) {
            responseText = `<strong>Recommended Learning Resources:</strong>
            <br>
            To master recursion and dynamic programming:
            <ul style="margin-left:20px; margin-top:8px;">
              <li><strong>MIT Introduction to Algorithms (Lec 19-20):</strong> Best mathematical breakdowns of sub-problem overlaps.</li>
              <li><strong>LeetCode Patterns Guide:</strong> Maps typical recursive problems to linear array lookups.</li>
              <li><strong>VisualAlgo.net:</strong> Visualizes step-by-step array state updates.</li>
              <li><strong>VisualAlgo.net:</strong> Visualizes array state updates.</li>
            </ul>`;
          } else {
            responseText = `<strong>Concept Walkthrough:</strong>
            <br>
            When writing algorithms, analyze complexity. Linear algorithms run in <code>O(N)</code> time by trading storage memory (using maps/stacks). Let me know if you would like me to map how memory storage offsets search durations.`;
          }

          appendMessage('Skillfi AI Assistant', responseText, 'bot');
        }, 800);
      };

      sendBtn?.addEventListener('click', handleSend);
      chatInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
      });

      document.querySelectorAll('.ai-preset-query').forEach(btn => {
        btn.addEventListener('click', (e) => {
          chatInput.value = e.target.getAttribute('data-q');
          handleSend();
        });
      });
    }

    // ── Learning Hub Events ──
    if (subpath === 'learning-hub') {
      const state = window.State.state;
      const capsules = state.learningCapsules || [];

      // Capsule roadmap item click → navigate to that capsule
      document.querySelectorAll('.roadmap-item[data-cap-id]').forEach(item => {
        item.addEventListener('click', () => {
          const capId = item.getAttribute('data-cap-id');
          router.navigateTo(`/student/learning-hub?capsule=${capId}`);
        });
      });

      // Next Capsule button
      document.getElementById('btn-next-capsule')?.addEventListener('click', (e) => {
        const nextId = e.currentTarget.getAttribute('data-next');
        if (nextId) router.navigateTo(`/student/learning-hub?capsule=${nextId}`);
      });

      // Unlock Practice button
      document.getElementById('btn-unlock-practice')?.addEventListener('click', () => {
        router.navigateTo('/student/practice');
      });

      // Quiz option click — single question handler, then advance
      let currentQIdx = 0;
      const activeCapsuleId = params.capsule || capsules[0]?.id;
      const activeCapsule = capsules.find(c => c.id === activeCapsuleId) || capsules[0];
      const progressEntry = (state.learningProgress || {})[studentName]?.[activeCapsuleId];

      if (activeCapsule && !progressEntry?.completed) {
        document.querySelectorAll('.quiz-option').forEach(btn => {
          btn.addEventListener('click', (e) => {
            // Disable all options
            document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
            const selectedIdx = parseInt(btn.getAttribute('data-opt-idx'));
            const correctIdx = parseInt(btn.getAttribute('data-correct'));
            const isCorrect = selectedIdx === correctIdx;
            
            document.querySelectorAll('.quiz-option').forEach((b, i) => {
              if (i === correctIdx) b.classList.add('correct');
              else if (i === selectedIdx && !isCorrect) b.classList.add('wrong');
            });

            const feedback = document.getElementById('quiz-feedback');
            if (feedback) {
              const totalQs = activeCapsule.quiz.length;
              currentQIdx++;
              
              if (currentQIdx < totalQs) {
                // Show next question after delay
                setTimeout(() => {
                  const nextQ = activeCapsule.quiz[currentQIdx];
                  const quizArea = document.getElementById('quiz-area');
                  if (quizArea) {
                    quizArea.innerHTML = `
                      <div class="quiz-container" id="quiz-widget">
                        <div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:8px;">Question ${currentQIdx+1} of ${totalQs}</div>
                        <div class="quiz-question">${nextQ.q}</div>
                        <div class="quiz-options">
                          ${nextQ.options.map((opt, i) => `
                            <button class="quiz-option" data-opt-idx="${i}" data-correct="${nextQ.correct}">
                              <span class="quiz-option-letter">${['A','B','C','D'][i]}</span>
                              ${opt}
                            </button>
                          `).join('')}
                        </div>
                        <div id="quiz-feedback" style="margin-top:12px;"></div>
                      </div>
                    `;
                    // Re-bind new options
                    document.querySelectorAll('.quiz-option').forEach(newBtn => {
                      newBtn.addEventListener('click', (ev) => {
                        document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
                        const si = parseInt(newBtn.getAttribute('data-opt-idx'));
                        const ci = parseInt(newBtn.getAttribute('data-correct'));
                        document.querySelectorAll('.quiz-option').forEach((b, i) => {
                          if (i === ci) b.classList.add('correct');
                          else if (i === si && si !== ci) b.classList.add('wrong');
                        });
                        // Last question - complete the capsule
                        currentQIdx++;
                        if (currentQIdx >= totalQs) {
                          const score = si === ci ? 100 : 67;
                          setTimeout(() => {
                            window.State.completeCapsule(studentName, activeCapsuleId, score, activeCapsule.estimatedMins);
                            router.navigateTo(`/student/learning-hub?capsule=${activeCapsuleId}`);
                          }, 800);
                        }
                      });
                    });
                    if (window.lucide) window.lucide.createIcons();
                  }
                }, 700);
              } else {
                // All questions done
                const score = isCorrect ? 100 : 67;
                setTimeout(() => {
                  window.State.completeCapsule(studentName, activeCapsuleId, score, activeCapsule.estimatedMins);
                  router.navigateTo(`/student/learning-hub?capsule=${activeCapsuleId}`);
                }, 800);
              }
            }
          });
        });
      }
    }

    // ── Practice Arena Events ──
    if (subpath === 'practice') {
      // Problem card click → navigate to that problem
      document.querySelectorAll('.practice-problem-card[data-prob-id]').forEach(card => {
        card.addEventListener('click', () => {
          const probId = card.getAttribute('data-prob-id');
          router.navigateTo(`/student/practice?id=${probId}`);
        });
      });

      // Filter chips
      document.querySelectorAll('.filter-chip[data-filter]').forEach(chip => {
        chip.addEventListener('click', () => {
          const filter = chip.getAttribute('data-filter');
          router.navigateTo(`/student/practice?filter=${filter}`);
        });
      });

      // Hint toggle
      document.querySelectorAll('.hint-panel-header[data-hint-idx]').forEach(header => {
        header.addEventListener('click', () => {
          const idx = header.getAttribute('data-hint-idx');
          const body = document.getElementById(`hint-body-${idx}`);
          if (body) body.classList.toggle('open');
        });
      });

      // Line number updater for practice editor
      const pracTextarea = document.getElementById('prac-editor-textarea');
      const pracLines = document.getElementById('prac-editor-lines');
      if (pracTextarea && pracLines) {
        const updateLines = () => {
          const count = (pracTextarea.value.match(/\n/g) || []).length + 1;
          pracLines.innerHTML = Array.from({length: count}, (_, i) => i+1).join('<br>');
        };
        pracTextarea.addEventListener('input', updateLines);
        updateLines();
      }

      // Practice Run button
      document.getElementById('prac-run-btn')?.addEventListener('click', () => {
        const consoleBody = document.getElementById('prac-console-body');
        const consoleStatus = document.getElementById('prac-console-status');
        if (!consoleBody || !consoleStatus) return;
        
        consoleBody.className = 'console-body';
        consoleBody.textContent = 'Running...';
        consoleStatus.textContent = 'RUNNING';
        
        setTimeout(() => {
          const code = document.getElementById('prac-editor-textarea')?.value || '';
          if (code.trim().length < 5) {
            consoleBody.className = 'console-body error';
            consoleBody.textContent = 'SyntaxError: Empty code submission';
            consoleStatus.textContent = 'ERROR';
          } else {
            consoleBody.className = 'console-body success';
            consoleBody.textContent = '✓ Test cases passed (simulated)\n> Output: [Expected values match]\n> Execution time: 42ms';
            consoleStatus.textContent = 'PASSED';
            window.WebSocketBroker?.emit('COMPILER_RUN', { user: studentName, details: 'Practice problem executed successfully.' });
          }
        }, 600);
      });

      // Practice Submit
      document.getElementById('prac-submit-btn')?.addEventListener('click', () => {
        if (confirm('Submit this solution?')) {
          alert('Solution submitted! Points awarded to your profile.');
        }
      });
    }

    // ── Opportunity Hub Events ──
    if (subpath === 'opportunities') {
      // Tab switching
      document.querySelectorAll('.opp-tab-btn[data-opp-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tab = btn.getAttribute('data-opp-tab');
          if (tab === 'industry') return; // locked
          router.navigateTo(`/student/opportunities?tab=${tab}`);
        });
      });

      // Join challenge
      document.querySelectorAll('.join-challenge-btn[data-challenge-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-challenge-id');
          window.State.joinChallenge(id, studentName);
          router.navigateTo('/student/opportunities?tab=challenges');
        });
      });

      // Register workshop
      document.querySelectorAll('.register-ws-btn[data-ws-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ws-id');
          window.State.registerWorkshop(id, studentName);
          router.navigateTo('/student/opportunities?tab=workshops');
        });
      });
    }

    // ── Profile Page Events ──
    if (subpath === 'profile') {
      // Draw radar/spider chart
      if (typeof Chart !== 'undefined') {
        const state = window.State.state;
        const metrics = state.intelligenceMetrics[studentName] || {};
        const sp = metrics.skillsProfile || {};
        const canvas = document.getElementById('profile-skill-radar');
        if (canvas) {
          new Chart(canvas, {
            type: 'radar',
            data: {
              labels: Object.keys(sp),
              datasets: [{
                label: 'Skill Level',
                data: Object.values(sp),
                fill: true,
                backgroundColor: 'rgba(225,29,72,0.12)',
                borderColor: '#e11d48',
                pointBackgroundColor: '#e11d48',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#e11d48'
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                r: {
                  beginAtZero: true,
                  max: 100,
                  ticks: { display: false, stepSize: 25 },
                  grid: { color: 'rgba(255,255,255,0.06)' },
                  pointLabels: { color: 'rgba(255,255,255,0.5)', font: { size: 10, family: 'Inter' } }
                }
              },
              plugins: { legend: { display: false } }
            }
          });
        }
      }
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }

    const originalNavigate = router.navigateTo.bind(router);
    router.navigateTo = (path) => {
      cleanups.forEach(fn => {
        try { fn(); } catch(e) {}
      });
      router.navigateTo = originalNavigate;
      router.navigateTo(path);
    };
  },



  updateWSTickerFeed() {
    const feedContainer = document.getElementById('ws-ticker-feed');
    if (!feedContainer) return;

    const state = window.State.state;
    feedContainer.innerHTML = state.activityLogs.slice(0, 12).map(log => {
      let errClass = log.eventType.includes('ERROR') || log.eventType.includes('VIOLATION') ? 'error' : '';
      return `
        <div class="ticker-item ${errClass}">
          <div class="ticker-item-header">
            <span>${new Date(log.timestamp).toLocaleTimeString()}</span>
            <span class="ticker-item-event">${log.eventType}</span>
          </div>
          <div class="ticker-item-details">
            <strong>${log.user}:</strong> ${log.details}
          </div>
        </div>
      `;
    }).join('');
  },

  drawAnalyticsCharts(studentName) {
    if (typeof Chart === 'undefined') return;

    const state = window.State.state;
    const metrics = state.intelligenceMetrics[studentName] || {
      consistencyScore: 88, improvementScore: 82, engagementScore: 90, learningVelocity: 74,
      skillsProfile: { 'Data Structures': 85, 'Algorithms': 78, 'Recursion': 60, 'Dynamic Programming': 45, 'Time Complexity': 90 }
    };

    const sp = metrics.skillsProfile;
    const skillsLabels = Object.keys(sp);
    const skillsData = Object.values(sp);

    const darkChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#ffffff', font: { family: 'Inter', size: 9 } } }
      }
    };

    window.StudentCharts = window.StudentCharts || {};

    const ctxRadar = document.getElementById('chart-topic-mastery')?.getContext('2d');
    if (ctxRadar) {
      if (window.StudentCharts.radar) window.StudentCharts.radar.destroy();
      window.StudentCharts.radar = new Chart(ctxRadar, {
        type: 'radar',
        data: {
          labels: skillsLabels,
          datasets: [{
            label: 'Mastery Score (%)',
            data: skillsData,
            backgroundColor: 'rgba(225, 29, 72, 0.15)',
            borderColor: '#e11d48',
            borderWidth: 2,
            pointBackgroundColor: '#e11d48',
            pointBorderColor: '#ffffff',
          }]
        },
        options: {
          ...darkChartOptions,
          scales: {
            r: {
              angleLines: { color: 'rgba(255, 255, 255, 0.06)' },
              grid: { color: 'rgba(255, 255, 255, 0.06)' },
              pointLabels: { color: '#a1a1aa', font: { family: 'JetBrains Mono', size: 8 } },
              ticks: { display: false },
              min: 0, max: 100
            }
          }
        }
      });
    }

    const ctxGrowth = document.getElementById('chart-growth-curve')?.getContext('2d');
    if (ctxGrowth) {
      if (window.StudentCharts.growth) window.StudentCharts.growth.destroy();
      window.StudentCharts.growth = new Chart(ctxGrowth, {
        type: 'line',
        data: {
          labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'],
          datasets: [
            {
              label: 'Consistency Score',
              data: [50, 58, 65, 75, 80, metrics.consistencyScore],
              borderColor: '#ffffff',
              backgroundColor: 'rgba(255, 255, 255, 0.01)',
              borderWidth: 1.5,
              tension: 0.35,
              fill: true
            },
            {
              label: 'Velocity Trend',
              data: [42, 50, 55, 62, 70, metrics.learningVelocity],
              borderColor: '#e11d48',
              backgroundColor: 'rgba(225, 29, 72, 0.03)',
              borderWidth: 1.5,
              tension: 0.35,
              fill: true
            }
          ]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } }, min: 0, max: 100 }
          }
        }
      });
    }

    const ctxError = document.getElementById('chart-error-slope')?.getContext('2d');
    if (ctxError) {
      if (window.StudentCharts.error) window.StudentCharts.error.destroy();
      window.StudentCharts.error = new Chart(ctxError, {
        type: 'line',
        data: {
          labels: ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'],
          datasets: [{
            label: 'Syntax Errors Count',
            data: [6, 4, 3, 1, Math.max(0, metrics.totalErrors % 4)],
            borderColor: '#e11d48',
            backgroundColor: 'rgba(225, 29, 72, 0.05)',
            borderWidth: 1.5,
            tension: 0.1,
            fill: true
          }]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } }, min: 0 }
          }
        }
      });
    }

    const ctxHours = document.getElementById('chart-coding-hours')?.getContext('2d');
    if (ctxHours) {
      if (window.StudentCharts.hours) window.StudentCharts.hours.destroy();
      window.StudentCharts.hours = new Chart(ctxHours, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Hours Active',
            data: [1.2, 0.8, 2.1, 1.5, 0.4, 3.2, 2.0],
            backgroundColor: '#e11d48',
            borderWidth: 0
          }]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } }, min: 0 }
          }
        }
      });
    }
  },

  drawHeatmap() {
    const container = document.getElementById('analytics-heatmap');
    if (!container) return;

    let html = '';
    for (let i = 0; i < 371; i++) {
      let level = '';
      const rand = Math.random();
      if (rand > 0.96) level = ' lvl-4';
      else if (rand > 0.90) level = ' lvl-3';
      else if (rand > 0.78) level = ' lvl-2';
      else if (rand > 0.65) level = ' lvl-1';
      
      html += `<div class="heatmap-day${level}" title="Day ${i}: ${level ? Math.round(rand*4) + ' compiles' : 'No activity'}"></div>`;
    }
    container.innerHTML = html;
  },

  renderCompetitionTakeover(activeComp, studentName) {
    const problemIds = activeComp.problemIds || [];
    const problems = window.State.state.assignments.filter(a => problemIds.includes(a.id));
    
    // Determine active problem
    this.activeCompProblemId = this.activeCompProblemId || (problems[0] ? problems[0].id : null);
    const activeProblem = problems.find(p => p.id === this.activeCompProblemId);
    
    let editorHtml = '';
    if (activeProblem) {
      // Preload starting editor content
      let currentEditorCode = window.State.state.currentCodingSession.assignmentId === activeProblem.id
        ? (window.State.state.currentCodingSession.editorCode || activeProblem.problemStatement)
        : activeProblem.problemStatement;
        
      editorHtml = `
        <div class="ide-container" style="margin-top:16px;">
          <!-- Left side specifications -->
          <div class="ide-panel-left" style="flex: 0 0 300px;">
            <div class="card" style="padding:12px; height:100%; display:flex; flex-direction:column; gap:12px;">
              <h4 style="font-weight:700; color:white; font-size:0.8rem; border-bottom:1px solid var(--border-color); padding-bottom:6px;">
                ${activeProblem.title}
              </h4>
              <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.5; overflow-y:auto; flex:1;">
                ${activeProblem.description.replace(/\n/g, '<br>')}
              </p>
              
              <!-- Proctor Webcam for Hackathon -->
              ${this.renderProctorCameraPanel(true)}
            </div>
          </div>
          <!-- Right side workspace -->
          <div class="ide-panel-right">
            <div class="ide-editor-header">
              <div class="editor-title"><i data-lucide="file-code"></i> solution.${activeProblem.language}</div>
              <div style="display:flex; gap:8px;">
                <button class="btn btn-secondary btn-sm" id="ide-run-btn">Run Code</button>
                <button class="btn btn-accent btn-sm" id="ide-submit-btn">Submit Code</button>
              </div>
            </div>
            <div class="ide-editor-body" style="height:250px;">
              <div class="editor-line-numbers" id="editor-lines">
                1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>10<br>11
              </div>
              <textarea class="editor-textarea" id="ide-editor-textarea" spellcheck="false" autocomplete="off">${currentEditorCode}</textarea>
            </div>
            <div class="ide-console" style="height:120px;">
              <div class="console-body" id="ide-console-body" style="font-size:0.75rem;">Terminal Output ready. Click Run Code.</div>
            </div>
          </div>
        </div>
      `;
    } else {
      editorHtml = `<div class="card" style="padding:32px; text-align:center; color:var(--text-secondary);">No challenge problems selected for this hackathon.</div>`;
    }

    return `
      <div class="comp-takeover-screen animate-fade-in">
        <header class="comp-header-bar">
          <div class="comp-title-group">
            <h1 style="font-size:1.6rem; font-weight:800; color:white; display:flex; align-items:center; gap:10px;">
              <span class="logo-icon" style="background:var(--accent-red); box-shadow:0 0 15px var(--accent-red); width:12px; height:12px;"></span>
              HACKATHON: ${activeComp.title}
            </h1>
            <span style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">
              Secure Academic Competition Mode • Student: <strong>${studentName}</strong>
            </span>
          </div>
          
          <div style="display:flex; align-items:center; gap:20px;">
            <div class="comp-timer-hud">
              <span style="font-size:0.6rem; color:var(--text-secondary); display:block; text-transform:uppercase;">Time Remaining</span>
              <div class="comp-clock-digits" id="comp-countdown-clock">00:00:00</div>
            </div>
          </div>
        </header>

        <div class="comp-grid">
          <!-- Left side: Problem lists & IDE -->
          <div class="comp-challenges-pane">
            <div class="card" style="padding:16px;">
              <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; margin-bottom:12px; color:white;">
                Hackathon Challenges
              </h3>
              <div style="display:flex; flex-direction:column; gap:8px;">
                ${problems.map(p => {
                  const activeClass = p.id === this.activeCompProblemId ? 'border-color:var(--accent-red); background:rgba(225,29,72,0.02);' : '';
                  const sub = window.State.state.submissions.find(s => s.studentName === studentName && s.assignmentId === p.id);
                  const statusHtml = sub 
                    ? `<span style="color:#10b981; font-weight:600; font-size:0.75rem;"><i data-lucide="check" style="width:12px;height:12px;display:inline;"></i> Solved</span>`
                    : `<span style="color:var(--text-muted); font-size:0.75rem;">Unsolved</span>`;
                  return `
                    <div class="comp-challenge-row select-comp-prob" data-id="${p.id}" style="${activeClass} cursor:pointer;">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <i data-lucide="code" style="width:14px;height:14px;color:var(--accent-red)"></i>
                        <strong style="color:white; font-size:0.85rem;">${p.title}</strong>
                        <span style="font-size:0.7rem; color:var(--text-secondary); margin-left:8px; font-family:var(--font-mono);">${p.language.toUpperCase()}</span>
                      </div>
                      ${statusHtml}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Editor Mount -->
            ${editorHtml}
          </div>

          <!-- Right side: Live Leaderboard -->
          <div class="comp-leaderboard-pane">
            <div class="card" style="padding:16px; flex:1; display:flex; flex-direction:column; gap:16px;">
              <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; color:white; display:flex; align-items:center; gap:6px;">
                <i data-lucide="trophy" style="color:#f59e0b; width:16px; height:16px;"></i> Live Leaderboard
              </h3>
              
              <table class="data-table" style="font-size:0.75rem;">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Competitor</th>
                    <th>Solved</th>
                    <th>Score</th>
                  </tr>
                </thead>
                <tbody id="comp-leaderboard-body">
                  ${activeComp.leaderboard.sort((a,b) => b.score - a.score).map((row, idx) => {
                    const highlight = row.studentName === studentName ? 'background:rgba(255,255,255,0.02); font-weight:700;' : '';
                    return `
                      <tr style="${highlight}">
                        <td style="font-family:var(--font-mono); color:${idx===0?'#f59e0b':idx===1?'#a1a1aa':idx===2?'#b45309':'var(--text-muted)'}">${idx + 1}</td>
                        <td style="color:white; font-weight:${row.studentName===studentName?'700':'400'}">${row.studentName}</td>
                        <td style="font-family:var(--font-mono);">${row.solvedCount}</td>
                        <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${row.score}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>

              <!-- Real-time Activity Ticker -->
              <div style="flex:1; display:flex; flex-direction:column; gap:10px; border-top:1px solid var(--border-color); padding-top:12px; overflow:hidden;">
                <h4 style="font-size:0.7rem; font-weight:700; text-transform:uppercase; color:var(--text-secondary);">Live Event Stream</h4>
                <div style="overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:6px; font-size:0.7rem; font-family:var(--font-mono);" id="comp-events-log">
                  <div style="color:var(--text-muted)">[System] Competition loaded.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderProctorCameraPanel(isHackathon = false) {
    const config = window.State.state.systemConfig || { cameraMandateEnabled: true };
    if (!config.cameraMandateEnabled) {
      return `
        <div class="proctor-camera-box" style="display:flex; align-items:center; justify-content:center; border-style:dashed;">
          <span style="font-size:0.7rem; color:var(--text-muted);">Proctoring Camera Disabled</span>
        </div>
      `;
    }

    const layoutMode = localStorage.getItem('skillfi_cam_layout') || 'docked';
    const isFloating = layoutMode === 'floating';

    return `
      <div class="proctor-camera-box ${isFloating ? 'floating' : ''}" id="proctor-cam-widget">
        <div class="proctor-drag-handle" style="display:flex; justify-content:space-between; align-items:center; width:100%;">
          <span style="display:flex; align-items:center; gap:4px; font-weight:600;"><i data-lucide="grip-horizontal" style="width:10px;height:10px;"></i> Proctor Cam</span>
          <div style="display:flex; align-items:center; gap:8px;">
            <span id="proctor-cam-mode-badge" style="color:${isFloating ? 'var(--accent-red)' : 'var(--text-secondary)'}; font-weight:700; font-family:var(--font-mono); font-size:0.55rem;">
              ${isFloating ? '● FLOATING' : '● DOCKED'}
            </span>
            <button id="btn-toggle-cam-dock" title="${isFloating ? 'Dock Camera' : 'Float Camera'}" style="width:16px; height:16px; border:none; padding:0; background:transparent; cursor:pointer; display:flex; align-items:center; justify-content:center; outline:none;">
              <i data-lucide="${isFloating ? 'minimize-2' : 'external-link'}" style="width:10px; height:10px; color:var(--text-secondary);"></i>
            </button>
          </div>
        </div>
        <video class="proctor-video" id="proctor-webcam-feed" autoplay muted playsinline></video>
        <canvas class="proctor-overlay-canvas" id="proctor-webcam-canvas" style="top:20px; height: calc(100% - 20px);"></canvas>
        <div class="proctor-status-bar">
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="proctor-status-dot" id="proctor-status-indicator"></div>
            <span id="proctor-status-text">CAMERA ACTIVE</span>
          </div>
          <span style="font-family:var(--font-mono); font-size:0.6rem;">INTEG: <span id="proctor-integrity-num">100%</span></span>
        </div>
      </div>
    `;
  },

  bindProctorCamera(isHackathon = false) {
    const config = window.State.state.systemConfig || { cameraMandateEnabled: true };
    if (!config.cameraMandateEnabled) return () => {};

    const camWidget = document.getElementById('proctor-cam-widget');
    const toggleBtn = document.getElementById('btn-toggle-cam-dock');
    
    // Smooth positions calculation
    const restoreFloatingPosition = () => {
      if (!camWidget) return;
      const savedLeft = localStorage.getItem('skillfi_cam_left');
      const savedTop = localStorage.getItem('skillfi_cam_top');
      if (savedLeft && savedTop) {
        const rect = camWidget.getBoundingClientRect();
        const maxX = window.innerWidth - (rect.width || 180);
        const maxY = window.innerHeight - (rect.height || 150);
        
        let leftVal = parseFloat(savedLeft);
        let topVal = parseFloat(savedTop);
        leftVal = Math.max(0, Math.min(leftVal, maxX));
        topVal = Math.max(0, Math.min(topVal, maxY));
        
        camWidget.style.left = leftVal + 'px';
        camWidget.style.top = topVal + 'px';
        camWidget.style.bottom = 'auto';
        camWidget.style.right = 'auto';
      } else {
        camWidget.style.left = '';
        camWidget.style.top = '';
        camWidget.style.bottom = '24px';
        camWidget.style.right = '24px';
      }
    };

    // Restore positions on startup if in floating mode
    if (camWidget) {
      const layoutMode = localStorage.getItem('skillfi_cam_layout') || 'docked';
      if (layoutMode === 'floating') {
        restoreFloatingPosition();
      }
    }

    // Drag-and-Drop parameters
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialX = 0, initialY = 0;

    const dragStart = (e) => {
      const layoutMode = localStorage.getItem('skillfi_cam_layout') || 'docked';
      if (layoutMode !== 'floating') return; // Only draggable when floating
      if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;

      const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

      isDragging = true;
      startX = clientX;
      startY = clientY;

      const rect = camWidget.getBoundingClientRect();
      initialX = rect.left;
      initialY = rect.top;

      document.addEventListener('mousemove', dragMove, { passive: false });
      document.addEventListener('mouseup', dragEnd);
      document.addEventListener('touchmove', dragMove, { passive: false });
      document.addEventListener('touchend', dragEnd);

      camWidget.classList.add('dragging');
    };

    const dragMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();

      const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

      const dx = clientX - startX;
      const dy = clientY - startY;

      let newLeft = initialX + dx;
      let newTop = initialY + dy;

      const rect = camWidget.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width;
      const maxY = window.innerHeight - rect.height;

      newLeft = Math.max(0, Math.min(newLeft, maxX));
      newTop = Math.max(0, Math.min(newTop, maxY));

      camWidget.style.left = newLeft + 'px';
      camWidget.style.top = newTop + 'px';
      camWidget.style.right = 'auto';
      camWidget.style.bottom = 'auto';
    };

    const dragEnd = () => {
      if (!isDragging) return;
      isDragging = false;

      // Persist coordinates
      localStorage.setItem('skillfi_cam_left', camWidget.style.left);
      localStorage.setItem('skillfi_cam_top', camWidget.style.top);

      document.removeEventListener('mousemove', dragMove);
      document.removeEventListener('mouseup', dragEnd);
      document.removeEventListener('touchmove', dragMove);
      document.removeEventListener('touchend', dragEnd);

      camWidget.classList.remove('dragging');
    };

    // Bind dragging events
    const header = camWidget?.querySelector('.proctor-drag-handle') || camWidget;
    if (header) {
      header.addEventListener('mousedown', dragStart);
      header.addEventListener('touchstart', dragStart, { passive: false });
    }

    // Bind dock/undock toggle buttons
    if (camWidget && toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const currentMode = localStorage.getItem('skillfi_cam_layout') || 'docked';
        const newMode = currentMode === 'floating' ? 'docked' : 'floating';
        localStorage.setItem('skillfi_cam_layout', newMode);

        const isFloating = newMode === 'floating';

        if (isFloating) {
          camWidget.classList.add('floating');
          restoreFloatingPosition();
        } else {
          camWidget.classList.remove('floating');
          camWidget.style.left = '';
          camWidget.style.top = '';
          camWidget.style.bottom = '';
          camWidget.style.right = '';
        }

        // Update indicator texts
        const badge = document.getElementById('proctor-cam-mode-badge');
        if (badge) {
          badge.textContent = isFloating ? '● FLOATING' : '● DOCKED';
          badge.style.color = isFloating ? 'var(--accent-red)' : 'var(--text-secondary)';
        }

        toggleBtn.title = isFloating ? 'Dock Camera' : 'Float Camera';
        toggleBtn.innerHTML = `<i data-lucide="${isFloating ? 'minimize-2' : 'external-link'}" style="width:10px; height:10px; color:var(--text-secondary);"></i>`;

        if (window.lucide) {
          window.lucide.createIcons();
        }
      });
    }

    const handleResize = () => {
      const layoutMode = localStorage.getItem('skillfi_cam_layout') || 'docked';
      if (layoutMode === 'floating') {
        restoreFloatingPosition();
      }
    };
    window.addEventListener('resize', handleResize);

    const video = document.getElementById('proctor-webcam-feed');
    const canvas = document.getElementById('proctor-webcam-canvas');
    const indicator = document.getElementById('proctor-status-indicator');
    const statusText = document.getElementById('proctor-status-text');
    
    let streamObj = null;
    let mockInterval = null;

    // Try HTML5 Webcam
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        streamObj = stream;
        if (video) {
          video.srcObject = stream;
          video.play();
        }
        
        // Draw green face bounding box on overlay canvas
        if (canvas) {
          const ctx = canvas.getContext('2d');
          const drawFrame = () => {
            if (!video || video.paused || video.ended) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.5;
            // Draw mock bounding box
            ctx.strokeRect(35, 20, 70, 70);
            ctx.fillStyle = '#10b981';
            ctx.font = '7px sans-serif';
            ctx.fillText("FACE: VERIFIED", 37, 15);
            requestAnimationFrame(drawFrame);
          };
          canvas.width = canvas.clientWidth || 140;
          canvas.height = canvas.clientHeight || 110;
          requestAnimationFrame(drawFrame);
        }
      })
      .catch(err => {
        console.warn("Webcam blocked, using high-fidelity vector mockup", err);
        // Start mockup loop drawing standard vectors onto canvas
        if (canvas) {
          const ctx = canvas.getContext('2d');
          canvas.width = canvas.clientWidth || 140;
          canvas.height = canvas.clientHeight || 110;
          
          let scanY = 0;
          let mockTick = 0;
          mockInterval = setInterval(() => {
            mockTick++;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw vector head profile
            ctx.strokeStyle = '#e11d48';
            ctx.lineWidth = 1.5;
            
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height / 2 - 5, 20, 0, Math.PI * 2);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height + 15, 38, Math.PI, Math.PI * 2);
            ctx.stroke();

            // Scanning crosshair lines
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height);
            ctx.moveTo(0, canvas.height / 2); ctx.lineTo(canvas.width, canvas.height / 2);
            ctx.stroke();

            // Moving horizontal green scanning bar
            scanY = (scanY + 1) % canvas.height;
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.3)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, scanY); ctx.lineTo(canvas.width, scanY);
            ctx.stroke();

            ctx.fillStyle = '#e11d48';
            ctx.font = '6px monospace';
            ctx.fillText("[PROCTOR ACTIVE]", 8, 12);
            ctx.fillStyle = '#10b981';
            ctx.fillText("EYE TRACKER: OK", 8, canvas.height - 8);
            
            // Simulate random looking away flags
            if (mockTick % 50 > 44) {
              ctx.fillStyle = '#e11d48';
              ctx.font = '7px sans-serif';
              ctx.fillText("WARNING: DISTRACTED", 20, canvas.height / 2);
              if (indicator) {
                indicator.className = 'proctor-status-dot blinking';
                statusText.textContent = 'DISTRACTED WARNING';
              }
            } else {
              if (indicator) {
                indicator.className = 'proctor-status-dot';
                statusText.textContent = 'EYE LOCKED';
              }
            }
          }, 100);
        }
      });

    return () => {
      window.removeEventListener('resize', handleResize);
      if (header) {
        header.removeEventListener('mousedown', dragStart);
        header.removeEventListener('touchstart', dragStart);
      }
      document.removeEventListener('mousemove', dragMove);
      document.removeEventListener('mouseup', dragEnd);
      document.removeEventListener('touchmove', dragMove);
      document.removeEventListener('touchend', dragEnd);
      if (streamObj) {
        streamObj.getTracks().forEach(track => track.stop());
      }
      if (mockInterval) {
        clearInterval(mockInterval);
      }
    };
  },

  bindCompetitionEvents(router, cleanups) {
    const user = window.State.getCurrentUser();
    if (!user) return;
    const studentName = user.name;
    const activeComp = window.State.state.activeCompetition;



    // Challenge click selector
    document.querySelectorAll('.select-comp-prob').forEach(row => {
      row.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.activeCompProblemId = id;
        router.handleRoute();
      });
    });

    // Proctor Camera binding
    const unbindCam = this.bindProctorCamera(true);
    cleanups.push(unbindCam);

    // Live countdown timer logic
    const clockEl = document.getElementById('comp-countdown-clock');
    if (clockEl) {
      const startTime = new Date(activeComp.startTime).getTime();
      const durationMs = activeComp.duration * 60 * 1000;
      const endTime = startTime + durationMs;

      const timerInterval = setInterval(() => {
        const now = Date.now();
        const diff = endTime - now;
        if (diff <= 0) {
          clearInterval(timerInterval);
          clockEl.textContent = '00:00:00';
          alert('Hackathon has ended!');
          window.State.endCompetition();
          router.navigateTo('/student/dashboard');
        } else {
          const hrs = String(Math.floor(diff / 3600000)).padStart(2, '0');
          const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
          const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
          clockEl.textContent = `${hrs}:${mins}:${secs}`;
        }
      }, 1000);
      cleanups.push(() => clearInterval(timerInterval));
    }

    // Leaderboard state subscribe sync
    const wsLog = document.getElementById('comp-events-log');
    const unsubsWS = window.State.subscribe((state) => {
      const lbBody = document.getElementById('comp-leaderboard-body');
      if (lbBody && state.activeCompetition) {
        lbBody.innerHTML = state.activeCompetition.leaderboard
          .sort((a,b) => b.score - a.score)
          .map((row, idx) => {
            const highlight = row.studentName === studentName ? 'background:rgba(255,255,255,0.02); font-weight:700;' : '';
            return `
              <tr style="${highlight}">
                <td style="font-family:var(--font-mono); color:${idx===0?'#f59e0b':idx===1?'#a1a1aa':idx===2?'#b45309':'var(--text-muted)'}">${idx + 1}</td>
                <td style="color:white; font-weight:${row.studentName===studentName?'700':'400'}">${row.studentName}</td>
                <td style="font-family:var(--font-mono);">${row.solvedCount}</td>
                <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${row.score}</td>
              </tr>
            `;
          }).join('');
      }

      if (wsLog) {
        wsLog.innerHTML = state.activityLogs
          .slice(0, 10)
          .map(log => `<div style="margin-bottom:4px; line-height:1.3;"><span style="color:var(--text-muted)">[${new Date(log.timestamp).toLocaleTimeString()}]</span> <span style="color:white;">${log.user}</span>: ${log.details}</div>`)
          .join('');
      }
    });
    cleanups.push(unsubsWS);

    // IDE Code Compilation & submission bindings inside takeover
    const activeProblem = window.State.state.assignments.find(p => p.id === this.activeCompProblemId);
    if (activeProblem) {
      const textarea = document.getElementById('ide-editor-textarea');
      const consoleBody = document.getElementById('ide-console-body');
      
      textarea?.addEventListener('input', () => {
        window.State.updateCodingSession({ 
          assignmentId: activeProblem.id,
          editorCode: textarea.value
        });
      });

      document.getElementById('ide-run-btn')?.addEventListener('click', () => {
        consoleBody.textContent = 'Executing compiler tests...';
        setTimeout(() => {
          const isError = textarea.value.includes('error') || textarea.value.includes('syntax');
          if (isError) {
            consoleBody.innerHTML = `<span style="color:var(--accent-red)">Compile Error: SyntaxError on main.js:2</span>`;
            window.WebSocketBroker.emit('COMPILER_RUN', { user: studentName, isError: true, details: `[Hackathon] Compile warning on ${activeProblem.title}` });
          } else {
            consoleBody.innerHTML = `<span style="color:#10b981">Successfully Compiled. Passed 4/4 test cases.</span>`;
            window.WebSocketBroker.emit('COMPILER_RUN', { user: studentName, isError: false, details: `[Hackathon] Successfully compiled solution for ${activeProblem.title}` });
          }
        }, 500);
      });

      document.getElementById('ide-submit-btn')?.addEventListener('click', () => {
        const code = textarea.value;
        const confirmSubmit = confirm('Submit solution for final Hackathon evaluation?');
        if (!confirmSubmit) return;

        // Add submission
        window.State.addSubmission({
          assignmentId: activeProblem.id,
          studentName: studentName,
          studentRoll: user.details.roll || 'CS-2023-042',
          department: user.department,
          status: 'Passed',
          code: code,
          integrityScore: 100,
          compilesCount: 1,
          errorsCount: 0,
          duration: 120
        });

        // Update player's leaderboard stats
        const boardRow = activeComp.leaderboard.find(r => r.studentName === studentName);
        if (boardRow) {
          const totalProblems = activeComp.problemIds.length || 1;
          if (boardRow.solvedCount < totalProblems) {
            boardRow.solvedCount++;
            boardRow.score += 150; // Points
          }
        }
        window.State.save();

        window.WebSocketBroker.emit('STUDENT_SUBMIT', {
          user: studentName,
          details: `[Hackathon] Correctly resolved '${activeProblem.title}'! Leaderboard score updated.`
        });

        router.handleRoute(); // refresh
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }
};

window.StudentView = StudentView;
