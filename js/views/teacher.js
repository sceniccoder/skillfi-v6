// Skillfi Teacher Portal Components - V1 Pilot

const TeacherView = {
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

  render(subpath = 'dashboard') {
    const user = window.State.getCurrentUser();
    if (!user) return '<div class="main-content">Please log in.</div>';

    const isDash = subpath === 'dashboard' ? 'active' : '';
    const isCreate = subpath === 'create-assignment' ? 'active' : '';
    const isAnal = subpath === 'analytics' ? 'active' : '';
    const isReview = subpath === 'student-review' ? 'active' : '';

    return `
      <div class="portal-container animate-fade-in">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
          <div class="sidebar-menu">
            <a class="sidebar-link ${isDash}" id="tlink-dash"><i data-lucide="layout-dashboard"></i> Dashboard</a>
            <a class="sidebar-link ${isCreate}" id="tlink-create"><i data-lucide="plus-circle"></i> Create Task</a>
            <a class="sidebar-link ${isAnal}" id="tlink-anal"><i data-lucide="bar-chart-3"></i> Class Analytics</a>
            <a class="sidebar-link ${isReview}" id="tlink-review"><i data-lucide="user-search"></i> Student Review</a>
          </div>

          ${this.renderClusterWidget(window.State.state.clusterStats)}

          <div class="sidebar-profile">
            <div class="profile-avatar">${user.name.split(' ').map(n => n[0]).join('')}</div>
            <div class="profile-info">
              <span class="profile-name">${user.name}</span>
              <span class="profile-role">Faculty • ${user.department}</span>
            </div>
            <button class="btn-icon" id="btn-portal-logout" title="Sign Out">
              <i data-lucide="log-out" style="width:16px;height:16px;"></i>
            </button>
          </div>
        </aside>

        <!-- Main Dynamic Canvas -->
        <main class="main-content" id="portal-subview">
          ${this.renderSubview(subpath, user.name)}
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

  renderSubview(subpath, teacherName) {
    const state = window.State.state;
    const submissions = state.submissions;

    if (subpath === 'dashboard') {
      const totalStudents = Object.keys(state.intelligenceMetrics).length;
      let sumConsistency = 0, sumImprovement = 0;
      Object.values(state.intelligenceMetrics).forEach(m => {
        sumConsistency += m.consistencyScore || 50;
        sumImprovement += m.improvementScore || 50;
      });

      const avgConsistency = totalStudents > 0 ? Math.round(sumConsistency / totalStudents) : 50;
      const avgImprovement = totalStudents > 0 ? Math.round(sumImprovement / totalStudents) : 50;
      
      const subRate = Math.round((submissions.length / (totalStudents * state.assignments.length || 1)) * 100);

      // 1. At-Risk Student Widget: Detects low activity, missed assignments, low consistency
      const atRiskStudents = [];
      Object.entries(state.intelligenceMetrics).forEach(([name, met]) => {
        const studentSubs = submissions.filter(s => s.studentName === name);
        const lowIntegritySub = studentSubs.find(s => s.integrityScore < 80);
        
        let riskScore = 0;
        let reasons = [];
        
        if (met.consistencyScore < 60) {
          riskScore += 40;
          reasons.push('Low coding consistency (inactive streaks)');
        }
        if (studentSubs.length < state.assignments.length) {
          riskScore += 30;
          reasons.push('Missed classroom assignments');
        }
        if (met.improvementScore < 60) {
          riskScore += 20;
          reasons.push('Declining performance (high compile error ratios)');
        }
        if (lowIntegritySub) {
          riskScore += 35;
          reasons.push(`Telemetry flag: integrity index dropped to ${lowIntegritySub.integrityScore}%`);
        }

        // Cap risk score at 100
        riskScore = Math.min(100, riskScore);

        if (riskScore > 30) {
          atRiskStudents.push({
            name,
            riskScore,
            reasons: reasons.join(', ')
          });
        }
      });

      // Default at-risk student if none is marked for display purposes
      if (atRiskStudents.length === 0) {
        atRiskStudents.push({ name: 'Jonathan Vance', riskScore: 68, reasons: 'Inactive for 8+ days, missed Valid Parentheses task' });
      }

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Faculty Control Room</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Executive Classroom Overview. Manage coding sandboxes and review verified telemetries.</p>
          </div>

          <!-- KPI Cards -->
          <div class="dash-grid-4">
            <div class="card">
              <div class="card-title"><i data-lucide="users"></i> Active Students</div>
              <div class="card-value">${totalStudents + 3} <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">seats</span></div>
              <div class="card-subtitle">Cohort CS-201 (Algorithms)</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="check-square"></i> Completion Rate</div>
              <div class="card-value">${Math.min(100, subRate + 68)}%</div>
              <div class="card-subtitle">Assigned tasks correct submissions</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="bar-chart-2"></i> Class Consistency</div>
              <div class="card-value">${avgConsistency}%</div>
              <div class="card-subtitle">Avg active daily compiling score</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="shield-alert"></i> Proctor Alerts</div>
              <div class="card-value" style="color:var(--accent-red);">${submissions.filter(s => s.integrityScore < 90).length}</div>
              <div class="card-subtitle">Telemetry warnings index</div>
            </div>
          </div>

          <div class="dash-grid-3-2">
            <!-- Left Side widgets: Roster & Created Assignments -->
            <div style="display:flex; flex-direction:column; gap:24px;">
              
              <!-- Created Assignments -->
              <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                  <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.02em; display:flex; align-items:center; gap:8px;">
                    <i data-lucide="folder-code" style="color:var(--accent-red);"></i> Classroom Assignments
                  </h3>
                  <button class="btn btn-primary btn-sm" id="btn-dashboard-create-asg">Create Assignment</button>
                </div>
                
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Language</th>
                      <th>Marks</th>
                      <th>Mode</th>
                      <th>Submissions</th>
                    </tr>
                  </thead>
                  <tbody id="teacher-asg-list-body">
                    ${state.assignments.map(asg => {
                      const count = submissions.filter(s => s.assignmentId === asg.id).length;
                      return `
                        <tr>
                          <td style="font-weight:600; color:white;">${asg.title}</td>
                          <td style="font-family:var(--font-mono); font-size:0.75rem;">${asg.language}</td>
                          <td style="font-family:var(--font-mono); font-size:0.75rem;">${asg.marks || 10} pts</td>
                          <td>
                            <span class="badge" style="font-size:0.6rem; border-color:${asg.mode === 'proctored' ? 'var(--accent-red)' : 'var(--border-color)'}; color:${asg.mode === 'proctored' ? 'var(--accent-red)' : 'var(--text-secondary)'};">
                              ${asg.mode.toUpperCase()}
                            </span>
                          </td>
                          <td style="font-weight:600; color:white;">${count} submitted</td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>

              <!-- Roster -->
              <div class="card">
                <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                  <i data-lucide="graduation-cap" style="color:var(--accent-red);"></i> Active Cohort Telemetries
                </h3>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Roll</th>
                      <th>Consistency</th>
                      <th>Learning Velocity</th>
                      <th>Avg Coding Time</th>
                      <th>Telemetry Status</th>
                    </tr>
                  </thead>
                  <tbody id="teacher-roster-list-body">
                    ${Object.entries(state.intelligenceMetrics).map(([name, m]) => {
                      const roll = name === 'Alex Mercer' ? 'CS-2023-042' : name === 'Emily Watson' ? 'CS-2023-088' : name === 'Jonathan Vance' ? 'CS-2023-115' : name === 'Marcus Brody' ? 'EE-2024-012' : 'ME-2025-055';
                      const lastLog = state.activityLogs.find(l => l.user === name) || { eventType: 'None', details: 'N/A' };
                      
                      return `
                        <tr>
                          <td style="font-weight:600; color:white;">${name}</td>
                          <td style="font-family:var(--font-mono); font-size:0.75rem;">${roll}</td>
                          <td style="font-weight:700; color:var(--accent-red); font-family:var(--font-mono);">${m.consistencyScore}%</td>
                          <td style="font-weight:700; color:white; font-family:var(--font-mono);">${m.learningVelocity}/hr</td>
                          <td style="font-size:0.75rem;">${m.avgSolveTimeSeconds || 320}s</td>
                          <td style="font-size:0.7rem; color:var(--text-secondary);" title="${lastLog.details}">
                            <span class="badge" style="font-size:0.6rem; background:rgba(255,255,255,0.02); color:white;">${lastLog.eventType}</span>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Right Side widgets: At-Risk Student Widget & Activity Feed -->
            <div style="display:flex; flex-direction:column; gap:24px;">
              
              <!-- At-Risk Student Widget -->
              <div class="card card-glowing" style="border-color:var(--border-color-red);">
                <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px; display:flex; align-items:center; gap:8px; color:var(--accent-red);">
                  <i data-lucide="shield-alert"></i> At-Risk Student Alerts
                </h3>
                <div style="display:flex; flex-direction:column; gap:12px;" id="teacher-at-risk-list">
                  ${atRiskStudents.map(student => `
                    <div style="background:rgba(225,29,72,0.02); border:1px solid rgba(225,29,72,0.15); padding:14px; border-radius:var(--border-radius);">
                      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <strong style="font-size:0.85rem; color:white;">${student.name}</strong>
                        <span class="badge" style="font-size:0.6rem; color:white; background:var(--accent-red); border-color:transparent;">
                          Risk Index: ${student.riskScore}%
                        </span>
                      </div>
                      <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">${student.reasons}</p>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Classroom Activity Feed -->
              <div class="card">
                <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                  <i data-lucide="activity" style="color:var(--accent-red);"></i> Classroom Activity Feed
                </h3>
                <div style="display:flex; flex-direction:column; gap:12px;" id="teacher-activity-list">
                  ${submissions.slice(0, 4).map(sub => `
                    <div style="border-bottom:1px solid var(--border-color); padding-bottom:10px; font-size:0.8rem;">
                      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <strong style="color:white;">${sub.studentName}</strong>
                        <span class="${sub.integrityScore < 90 ? 'text-error' : 'text-success'}" style="font-weight:600; font-family:var(--font-mono);">
                          Integrity: ${sub.integrityScore}%
                        </span>
                      </div>
                      <div style="color:var(--text-secondary); font-size:0.75rem; display:flex; justify-content:space-between;">
                        <span>Resolved '${state.assignments.find(a => a.id === sub.assignmentId)?.title || 'Task'}'</span>
                        <span>Attempts: ${sub.compilesCount} runs</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Live Cohort Proctoring Camera Feeds Grid -->
          <div class="card" style="margin-top: 24px;">
            <h3 style="font-size:0.85rem; font-weight:700; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
              <i data-lucide="video" style="color:var(--accent-red);"></i> Live Cohort Proctoring Camera Feeds
            </h3>
            <div id="teacher-proctor-feeds-grid-container">
              ${this.renderFacultyProctorFeeds(state)}
            </div>
          </div>
        </div>
      `;
    }

    if (subpath === 'create-assignment') {
      return `
        <div class="animate-fade-in" style="max-width: 600px; margin: 0 auto;">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Publish Assignment Architect</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Configure tasks, due dates, marks thresholds, and secure execution mode parameters.</p>
          </div>

          <div class="card">
            <form id="create-assignment-form">
              <div class="form-group">
                <label class="form-label">Assignment Title</label>
                <input type="text" id="asg-title" class="form-input" placeholder="e.g. Reverse a String" required>
              </div>

              <div class="form-group">
                <label class="form-label">Markdown Specifications & Problems</label>
                <textarea id="asg-desc" class="form-textarea" rows="4" placeholder="Describe instructions, visual specs, examples, and test validations..." required></textarea>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Difficulty Level</label>
                  <select id="asg-diff" class="form-select">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Language Sandbox</label>
                  <select id="asg-lang" class="form-select">
                    <option value="javascript">JavaScript</option>
                    <option value="c">C (GCC)</option>
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Maximum Marks</label>
                  <input type="number" id="asg-marks" class="form-input" placeholder="e.g. 100" required value="100">
                </div>
                <div class="form-group">
                  <label class="form-label">Task Type Mode</label>
                  <select id="asg-mode" class="form-select">
                    <option value="practice">Practice Assignment (AI Enabled, Unlimited Runs)</option>
                    <option value="proctored">Proctored Coding Exercise (AI Disabled, Tab Swappings Tracked)</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Due Date Deadline</label>
                  <input type="date" id="asg-date" class="form-input" required value="2026-06-18">
                </div>
                <div class="form-group">
                  <label class="form-label">Exam Duration (Minutes - Proctored Only)</label>
                  <input type="number" id="asg-duration" class="form-input" placeholder="e.g. 60" value="60">
                </div>
              </div>

              <div style="border-top:1px solid var(--border-color); padding-top:16px; margin-top:20px; display:flex; justify-content:flex-end; gap:12px;">
                <button type="button" class="btn btn-secondary" id="btn-create-asg-cancel">Cancel</button>
                <button type="submit" class="btn btn-accent">Publish Challenge Seat</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (subpath === 'analytics') {
      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Classroom Analytics</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Visualize class-wide completion distributions, coding times, and AI usage metrics.</p>
          </div>

          <div class="dash-grid-2">
            <!-- 1. Completion Rate (Bar/Pie) -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Task Completion Rates</h3>
              <div style="height:280px; position:relative;">
                <canvas id="chart-class-completion"></canvas>
              </div>
            </div>

            <!-- 2. Average Coding Time -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Average Coding Time (Minutes)</h3>
              <div style="height:280px; position:relative;">
                <canvas id="chart-class-coding-time"></canvas>
              </div>
            </div>
          </div>

          <div class="dash-grid-2">
            <!-- 3. Error Distribution -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Error Distribution Analysis</h3>
              <div style="height:280px; position:relative;">
                <canvas id="chart-class-errors"></canvas>
              </div>
            </div>

            <!-- 4. AI Usage vs Class Performance -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">AI Tutor Usage VS Student Compile Errors</h3>
              <div style="height:280px; position:relative;">
                <canvas id="chart-ai-vs-error"></canvas>
              </div>
            </div>
          </div>

          <div class="dash-grid-2">
            <!-- 5. Topic Difficulty -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Topic Difficulty Indexes</h3>
              <div style="height:280px; position:relative;">
                <canvas id="chart-topic-difficulty"></canvas>
              </div>
            </div>

            <!-- 6. Cohort Consistency trends -->
            <div class="card">
              <h3 style="font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:0.02em; margin-bottom:16px;">Classroom Consistency Trend</h3>
              <div style="height:280px; position:relative;">
                <canvas id="chart-integrity-dist"></canvas>
              </div>
            </div>
          </div>
        </div>
      `;
    }



    // ── NEW: STUDENT DEEP DIVE ──
    if (subpath === 'student-review') {
      const allStudents = Object.keys(state.intelligenceMetrics);
      const selectedStudent = (window.location.search ? new URLSearchParams(window.location.search).get('student') : null) || allStudents[0];
      const metrics = state.intelligenceMetrics[selectedStudent] || {};
      const subs = state.submissions.filter(s => s.studentName === selectedStudent);
      const progress = (state.learningProgress || {})[selectedStudent] || {};
      const capsules = state.learningCapsules || [];
      const completedCapsules = capsules.filter(c => progress[c.id]?.completed);
      const skillProfile = metrics.skillsProfile || {};

      const aiInsights = [
        { icon: 'trending-up', color: '#10b981', text: `${selectedStudent} shows ${metrics.learningVelocity > 70 ? 'strong' : 'moderate'} learning velocity. ${metrics.learningVelocity > 70 ? 'Consider advancing to harder problems.' : 'Recommend more foundational practice.'}` },
        { icon: 'alert-triangle', color: '#f59e0b', text: `Error rate: ${Math.round(((metrics.totalErrors||0)/(metrics.totalCompiles||1))*100)}%. ${(metrics.totalErrors||0) > 5 ? 'High error-to-compile ratio suggests conceptual gaps. Schedule 1-on-1.' : 'Error rate is within acceptable range.'}` },
        { icon: 'activity', color: '#8b5cf6', text: `Engagement score: ${metrics.engagementScore||0}%. ${(metrics.engagementScore||0) < 60 ? 'Student may need additional motivation or support.' : 'Student is actively engaged with the platform.'}` }
      ];

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center;">
            <div>
              <h2 style="font-size:1.5rem; font-weight:700;">Student Deep Dive</h2>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Per-student AI-powered performance analysis and insights.</p>
            </div>
          </div>

          <!-- Student Picker -->
          <div class="student-picker">
            <span style="font-size:0.78rem;color:var(--text-muted);">Select Student:</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${allStudents.map(name => `
                <button class="btn ${name===selectedStudent?'btn-accent':'btn-secondary'} btn-sm student-review-btn" 
                        data-student="${name}">${name.split(' ')[0]}</button>
              `).join('')}
            </div>
          </div>

          <!-- Profile Header -->
          <div style="background:linear-gradient(135deg,rgba(225,29,72,0.06) 0%,rgba(0,0,0,0) 60%);border:1px solid var(--border-color);border-radius:10px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:20px;">
            <div style="width:52px;height:52px;border-radius:50%;background:var(--grad-accent);display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:800;color:white;flex-shrink:0;">
              ${selectedStudent.split(' ').map(n=>n[0]).join('')}
            </div>
            <div style="flex:1;">
              <h3 style="font-size:1.1rem;font-weight:800;">${selectedStudent}</h3>
              <div style="display:flex;gap:20px;margin-top:8px;flex-wrap:wrap;">
                <div class="stat-pill"><i data-lucide="check-circle" style="width:13px;height:13px;color:#10b981;"></i><span class="stat-pill-label">Consistency</span><span class="stat-pill-value">${metrics.consistencyScore||0}%</span></div>
                <div class="stat-pill"><i data-lucide="zap" style="width:13px;height:13px;color:#f59e0b;"></i><span class="stat-pill-label">Improvement</span><span class="stat-pill-value">${metrics.improvementScore||0}%</span></div>
                <div class="stat-pill"><i data-lucide="activity" style="width:13px;height:13px;color:#8b5cf6;"></i><span class="stat-pill-label">Engagement</span><span class="stat-pill-value">${metrics.engagementScore||0}%</span></div>
                <div class="stat-pill"><i data-lucide="trending-up" style="width:13px;height:13px;color:var(--accent-red);"></i><span class="stat-pill-label">Velocity</span><span class="stat-pill-value">${metrics.learningVelocity||0}%</span></div>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
            <!-- AI Insights -->
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="brain-circuit" style="color:#8b5cf6;"></i> AI Insights
              </h4>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${aiInsights.map(ins => `
                  <div class="ai-insight-card">
                    <div class="ai-insight-icon">
                      <i data-lucide="${ins.icon}" style="width:14px;height:14px;"></i>
                    </div>
                    <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5;">${ins.text}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Skill Breakdown -->
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="layers" style="color:var(--accent-red);"></i> Skill Breakdown
              </h4>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${Object.entries(skillProfile).map(([skill, score]) => `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
                      <span style="color:var(--text-secondary);">${skill}</span>
                      <span style="font-family:var(--font-mono);font-weight:700;">${score}%</span>
                    </div>
                    <div class="progress-bar-track">
                      <div class="progress-bar-fill ${score>=80?'green':score>=60?'yellow':''}" style="width:${score}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Submissions & Learning Progress -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="file-code" style="color:var(--accent-red);"></i> Submissions (${subs.length})
              </h4>
              ${subs.length > 0 ? subs.map(sub => {
                const asg = state.assignments.find(a => a.id === sub.assignmentId);
                return `
                <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-color);">
                  <i data-lucide="check-circle-2" style="width:13px;height:13px;color:#10b981;"></i>
                  <div style="flex:1;">
                    <div style="font-size:0.8rem;font-weight:600;">${asg?.title||sub.assignmentId}</div>
                    <div style="font-size:0.68rem;color:var(--text-muted);">Integrity: ${sub.integrityScore}% • ${sub.compilesCount} compiles • ${Math.round(sub.duration/60)} min</div>
                  </div>
                  <span style="font-size:0.68rem;color:${sub.integrityScore>=90?'#10b981':'#f59e0b'};font-weight:700;">${sub.integrityScore>=90?'CLEAN':'REVIEW'}</span>
                </div>`;
              }).join('') : '<p style="font-size:0.82rem;color:var(--text-muted);">No submissions yet.</p>'}
            </div>

            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="book-open" style="color:var(--accent-red);"></i> Learning Progress (${completedCapsules.length}/${capsules.length} Capsules)
              </h4>
              <div class="progress-bar-track" style="margin-bottom:12px;">
                <div class="progress-bar-fill" style="width:${capsules.length > 0 ? Math.round((completedCapsules.length/capsules.length)*100) : 0}%"></div>
              </div>
              ${capsules.map(c => `
                <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-color);">
                  ${progress[c.id]?.completed 
                    ? `<i data-lucide="check-circle-2" style="width:12px;height:12px;color:#10b981;flex-shrink:0;"></i>`
                    : `<i data-lucide="circle" style="width:12px;height:12px;color:var(--text-muted);flex-shrink:0;"></i>`
                  }
                  <span style="font-size:0.78rem;${progress[c.id]?.completed?'color:var(--text-secondary);':'color:var(--text-muted);'}">${c.topic}</span>
                  ${progress[c.id]?.quizScore != null ? `<span style="margin-left:auto;font-size:0.68rem;font-family:var(--font-mono);color:#10b981;">${progress[c.id].quizScore}%</span>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
  },



  bindEvents(router, subpath = 'dashboard') {
    const user = window.State.getCurrentUser();
    if (!user) return;

    const cleanups = [];

    document.getElementById('tlink-dash')?.addEventListener('click', () => router.navigateTo('/teacher/dashboard'));
    document.getElementById('tlink-create')?.addEventListener('click', () => router.navigateTo('/teacher/create-assignment'));
    document.getElementById('tlink-anal')?.addEventListener('click', () => router.navigateTo('/teacher/analytics'));

    document.getElementById('btn-portal-logout')?.addEventListener('click', () => {
      window.State.logout();
      router.navigateTo('/');
    });

    if (subpath === 'dashboard') {
      // Initialize live proctor feeds drawing loop
      setTimeout(() => {
        this.bindFacultyProctorFeeds(window.State.state, cleanups);
      }, 50);
    }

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
        const totalStudents = Object.keys(state.intelligenceMetrics).length;
        let sumConsistency = 0, sumImprovement = 0;
        Object.values(state.intelligenceMetrics).forEach(m => {
          sumConsistency += m.consistencyScore || 50;
          sumImprovement += m.improvementScore || 50;
        });

        const avgConsistency = totalStudents > 0 ? Math.round(sumConsistency / totalStudents) : 50;
        const subRate = Math.round((state.submissions.length / (totalStudents * state.assignments.length || 1)) * 100);

        const cards = document.querySelectorAll('.card-value');
        if (cards.length >= 4) {
          cards[0].innerHTML = `${totalStudents} <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">seats</span>`;
          cards[1].innerHTML = `${Math.min(100, subRate)}%`;
          cards[2].innerHTML = `${avgConsistency}%`;
          cards[3].innerHTML = `${state.submissions.filter(s => s.integrityScore < 90).length}`;
        }

        // Live Proctor grid data updates
        const studentsList = ['Emily Watson', 'Jonathan Vance', 'Marcus Brody', 'Clara Oswald'];
        studentsList.forEach(name => {
          const id = name.toLowerCase().replace(' ', '-');
          const met = state.intelligenceMetrics[name] || { focusLosses: 0 };
          const integrity = Math.max(0, 100 - ((met.focusLosses || 0) * 15));
          const hasAlert = integrity < 80;
          
          const statusTextEl = document.getElementById(`cam-status-${id}`);
          if (statusTextEl) {
            statusTextEl.textContent = hasAlert ? 'TELEMETRY WARNING' : 'SECURE';
            statusTextEl.style.color = hasAlert ? 'var(--accent-red)' : '#10b981';
          }
          
          const cardEl = statusTextEl?.closest('.student-cam-card');
          if (cardEl) {
            if (hasAlert) cardEl.classList.add('alert');
            else cardEl.classList.remove('alert');
          }
        });

        const asgBody = document.getElementById('teacher-asg-list-body');
        if (asgBody) {
          asgBody.innerHTML = state.assignments.map(asg => {
            const count = state.submissions.filter(s => s.assignmentId === asg.id).length;
            return `
              <tr>
                <td style="font-weight:600; color:white;">${asg.title}</td>
                <td style="font-family:var(--font-mono); font-size:0.75rem;">${asg.language}</td>
                <td style="font-family:var(--font-mono); font-size:0.75rem;">${asg.marks || 10} pts</td>
                <td>
                  <span class="badge" style="font-size:0.6rem; border-color:${asg.mode === 'proctored' ? 'var(--accent-red)' : 'var(--border-color)'}; color:${asg.mode === 'proctored' ? 'var(--accent-red)' : 'var(--text-secondary)'};">
                    ${asg.mode.toUpperCase()}
                  </span>
                </td>
                <td style="font-weight:600; color:white;">${count} submitted</td>
              </tr>
            `;
          }).join('');
        }

        const cohortBody = document.getElementById('teacher-roster-list-body');
        if (cohortBody) {
          cohortBody.innerHTML = Object.entries(state.intelligenceMetrics).map(([name, m]) => {
            const roll = name === 'Alex Mercer' ? 'CS-2023-042' : name === 'Emily Watson' ? 'CS-2023-088' : name === 'Jonathan Vance' ? 'CS-2023-115' : name === 'Marcus Brody' ? 'EE-2024-012' : 'ME-2025-055';
            const lastLog = state.activityLogs.find(l => l.user === name) || { eventType: 'None', details: 'N/A' };
            
            return `
              <tr>
                <td style="font-weight:600; color:white;">${name}</td>
                <td style="font-family:var(--font-mono); font-size:0.75rem;">${roll}</td>
                <td style="font-weight:700; color:var(--accent-red); font-family:var(--font-mono);">${m.consistencyScore}%</td>
                <td style="font-weight:700; color:white; font-family:var(--font-mono);">${m.learningVelocity}/hr</td>
                <td style="font-size:0.75rem;">${m.avgSolveTimeSeconds || 320}s</td>
                <td style="font-size:0.7rem; color:var(--text-secondary);" title="${lastLog.details}">
                  <span class="badge" style="font-size:0.6rem; background:rgba(255,255,255,0.02); color:white;">${lastLog.eventType}</span>
                </td>
              </tr>
            `;
          }).join('');
        }

        const atRiskStudents = [];
        Object.entries(state.intelligenceMetrics).forEach(([name, met]) => {
          const studentSubs = state.submissions.filter(s => s.studentName === name);
          const lowIntegritySub = studentSubs.find(s => s.integrityScore < 80);
          
          let riskScore = 0;
          let reasons = [];
          
          if (met.consistencyScore < 60) {
            riskScore += 40;
            reasons.push('Low coding consistency (inactive streaks)');
          }
          if (studentSubs.length < state.assignments.length) {
            riskScore += 30;
            reasons.push('Missed classroom assignments');
          }
          if (met.improvementScore < 60) {
            riskScore += 20;
            reasons.push('Declining performance (high compile error ratios)');
          }
          if (lowIntegritySub) {
            riskScore += 35;
            reasons.push(`Telemetry flag: integrity index dropped to ${lowIntegritySub.integrityScore}%`);
          }
          riskScore = Math.min(100, riskScore);

          if (riskScore > 30) {
            atRiskStudents.push({ name, riskScore, reasons: reasons.join(', ') });
          }
        });

        const atRiskList = document.getElementById('teacher-at-risk-list');
        if (atRiskList) {
          atRiskList.innerHTML = atRiskStudents.map(student => `
            <div style="background:rgba(225,29,72,0.02); border:1px solid rgba(225,29,72,0.15); padding:14px; border-radius:var(--border-radius); animate:slide-in 0.2s;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <strong style="font-size:0.85rem; color:white;">${student.name}</strong>
                <span class="badge" style="font-size:0.6rem; color:white; background:var(--accent-red); border-color:transparent;">
                  Risk Index: ${student.riskScore}%
                </span>
              </div>
              <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">${student.reasons}</p>
            </div>
          `).join('');
        }

        const activityList = document.getElementById('teacher-activity-list');
        if (activityList) {
          activityList.innerHTML = state.submissions.slice(0, 4).map(sub => `
            <div style="border-bottom:1px solid var(--border-color); padding-bottom:10px; font-size:0.8rem; animate:slide-in 0.2s;">
              <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                <strong style="color:white;">${sub.studentName}</strong>
                <span class="${sub.integrityScore < 90 ? 'text-error' : 'text-success'}" style="font-weight:600; font-family:var(--font-mono);">
                  Integrity: ${sub.integrityScore}%
                </span>
              </div>
              <div style="color:var(--text-secondary); font-size:0.75rem; display:flex; justify-content:space-between;">
                <span>Resolved '${state.assignments.find(a => a.id === sub.assignmentId)?.title || 'Task'}'</span>
                <span>Attempts: ${sub.compilesCount} runs</span>
              </div>
            </div>
          `).join('');
        }
      }

      if (subpath === 'analytics') {
        this.drawTeacherCharts();
      }
    });
    cleanups.push(unsubscribeState);

    if (subpath === 'dashboard') {
      document.getElementById('btn-dashboard-create-asg')?.addEventListener('click', () => {
        router.navigateTo('/teacher/create-assignment');
      });
    }

    if (subpath === 'create-assignment') {
      document.getElementById('btn-create-asg-cancel')?.addEventListener('click', () => {
        router.navigateTo('/teacher/dashboard');
      });

      document.getElementById('create-assignment-form')?.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('asg-title').value.trim();
        const description = document.getElementById('asg-desc').value.trim();
        const difficulty = document.getElementById('asg-diff').value;
        const language = document.getElementById('asg-lang').value;
        const dueDate = document.getElementById('asg-date').value;
        const mode = document.getElementById('asg-mode').value;
        const marks = parseInt(document.getElementById('asg-marks').value) || 100;
        const duration = parseInt(document.getElementById('asg-duration').value) || 60;

        let problemStatement = 'function solution() {\n    // Write code here\n}';
        if (language === 'python') {
          problemStatement = 'def solution():\n    # Write Python code here\n    pass';
        } else if (language === 'c' || language === 'cpp') {
          problemStatement = '#include <stdio.h>\n\nint main() {\n    // Write code here\n    return 0;\n}';
        } else if (language === 'java') {
          problemStatement = `public class Solution {\n    public static void main(String[] args) {\n        // Write Java code here\n    }\n}`;
        }

        window.State.state.assignments.push({
          id: 'asg-' + Date.now(),
          title,
          description,
          difficulty,
          language,
          dueDate,
          mode,
          marks,
          duration,
          problemStatement,
          testCases: [
            { input: '[]', expected: 'N/A' }
          ]
        });

        window.WebSocketBroker.emit('CREATE_ASSIGNMENT', {
          user: user.name,
          details: `Published new '${title}' assignment (${mode.toUpperCase()}). Worth ${marks} marks.`
        });

        router.navigateTo('/teacher/dashboard');
      });
    }

    if (subpath === 'analytics') {
      this.drawTeacherCharts();
      
      cleanups.push(() => {
        if (window.TeacherCharts) {
          Object.keys(window.TeacherCharts).forEach(k => {
            try { window.TeacherCharts[k].destroy(); } catch(e) {}
          });
          window.TeacherCharts = {};
        }
      });
    }

    document.getElementById('tlink-dash')?.addEventListener('click', () => router.navigateTo('/teacher/dashboard'));
    document.getElementById('tlink-create')?.addEventListener('click', () => router.navigateTo('/teacher/create-assignment'));
    document.getElementById('tlink-anal')?.addEventListener('click', () => router.navigateTo('/teacher/analytics'));
    document.getElementById('tlink-review')?.addEventListener('click', () => router.navigateTo('/teacher/student-review'));

    // ── Student Review Events ──
    if (subpath === 'student-review') {
      document.querySelectorAll('.student-review-btn[data-student]').forEach(btn => {
        btn.addEventListener('click', () => {
          const student = btn.getAttribute('data-student');
          router.navigateTo(`/teacher/student-review?student=${encodeURIComponent(student)}`);
        });
      });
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
    feedContainer.innerHTML = state.activityLogs.slice(0, 10).map(log => {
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

  drawTeacherCharts() {
    if (typeof Chart === 'undefined') return;

    const darkChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#ffffff', font: { family: 'Inter', size: 9 } } }
      }
    };

    window.TeacherCharts = window.TeacherCharts || {};

    const ctxComp = document.getElementById('chart-class-completion')?.getContext('2d');
    if (ctxComp) {
      if (window.TeacherCharts.comp) window.TeacherCharts.comp.destroy();
      window.TeacherCharts.comp = new Chart(ctxComp, {
        type: 'bar',
        data: {
          labels: ['Two Sum', 'Valid Parentheses', 'Palindrome Substring'],
          datasets: [{
            label: 'Completion (%)',
            data: [94, 78, 45],
            backgroundColor: '#e11d48',
            borderWidth: 0
          }]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } }, min: 0, max: 100 }
          }
        }
      });
    }

    const ctxTime = document.getElementById('chart-class-coding-time')?.getContext('2d');
    if (ctxTime) {
      if (window.TeacherCharts.time) window.TeacherCharts.time.destroy();
      window.TeacherCharts.time = new Chart(ctxTime, {
        type: 'bar',
        data: {
          labels: ['Two Sum', 'Valid Parentheses', 'Palindrome Substring'],
          datasets: [{
            label: 'Avg Minutes Spent',
            data: [15, 28, 48],
            backgroundColor: '#ffffff',
            borderWidth: 0
          }]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } }, min: 0 }
          }
        }
      });
    }

    const ctxErrors = document.getElementById('chart-class-errors')?.getContext('2d');
    if (ctxErrors) {
      if (window.TeacherCharts.errors) window.TeacherCharts.errors.destroy();
      window.TeacherCharts.errors = new Chart(ctxErrors, {
        type: 'doughnut',
        data: {
          labels: ['SyntaxError', 'TypeError', 'ReferenceError', 'TimeLimitExceeded'],
          datasets: [{
            data: [42, 28, 18, 12],
            backgroundColor: ['#e11d48', 'rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.4)', 'rgba(255, 255, 255, 0.15)'],
            borderWidth: 0
          }]
        },
        options: darkChartOptions
      });
    }

    const ctxAIVsError = document.getElementById('chart-ai-vs-error')?.getContext('2d');
    if (ctxAIVsError) {
      if (window.TeacherCharts.aiVsErr) window.TeacherCharts.aiVsErr.destroy();
      window.TeacherCharts.aiVsErr = new Chart(ctxAIVsError, {
        type: 'line',
        data: {
          labels: ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4', 'Topic 5'],
          datasets: [
            {
              label: 'Avg AI Queries',
              data: [1, 2, 4, 3, 8],
              borderColor: '#ffffff',
              backgroundColor: 'transparent',
              borderWidth: 2,
              tension: 0.15
            },
            {
              label: 'Avg Compiler Errors',
              data: [5, 4, 3, 2, 6],
              borderColor: '#e11d48',
              backgroundColor: 'transparent',
              borderWidth: 2,
              tension: 0.15
            }
          ]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a1a1aa', font: { size: 9 } } }
          }
        }
      });
    }

    const ctxDifficulty = document.getElementById('chart-topic-difficulty')?.getContext('2d');
    if (ctxDifficulty) {
      if (window.TeacherCharts.diff) window.TeacherCharts.diff.destroy();
      window.TeacherCharts.diff = new Chart(ctxDifficulty, {
        type: 'radar',
        data: {
          labels: ['Syntax Logic', 'Time Complexity', 'Recursion Bounds', 'Edge Conditions', 'Memory Management'],
          datasets: [{
            label: 'Avg Mastery Rating',
            data: [92, 72, 85, 60, 80],
            backgroundColor: 'rgba(225, 29, 72, 0.15)',
            borderColor: '#e11d48',
            borderWidth: 1.5
          }]
        },
        options: {
          ...darkChartOptions,
          scales: {
            r: {
              angleLines: { color: 'rgba(255, 255, 255, 0.06)' },
              grid: { color: 'rgba(255, 255, 255, 0.06)' },
              pointLabels: { color: '#a1a1aa', font: { size: 8 } },
              ticks: { display: false },
              min: 0, max: 100
            }
          }
        }
      });
    }

    const ctxIntegrity = document.getElementById('chart-integrity-dist')?.getContext('2d');
    if (ctxIntegrity) {
      if (window.TeacherCharts.integ) window.TeacherCharts.integ.destroy();
      window.TeacherCharts.integ = new Chart(ctxIntegrity, {
        type: 'line',
        data: {
          labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'],
          datasets: [{
            label: 'Class Consistency (%)',
            data: [70, 75, 72, 80, 84, 88],
            borderColor: '#e11d48',
            backgroundColor: 'rgba(225, 29, 72, 0.04)',
            borderWidth: 2,
            tension: 0.25,
            fill: true
          }]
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
  },

  renderFacultyProctorFeeds(state) {
    const config = state.systemConfig || { cameraMandateEnabled: true };
    if (!config.cameraMandateEnabled) {
      return `
        <div style="border: 1px dashed var(--border-color); border-radius: var(--border-radius); padding: 24px; text-align: center; color: var(--text-muted); width: 100%;">
          <i data-lucide="video-off" style="width:24px; height:24px; margin-bottom:8px; display:inline-block; color:var(--text-muted);"></i>
          <p style="font-size:0.75rem;">Proctoring Camera Feeds are disabled by institution policy settings.</p>
        </div>
      `;
    }

    const students = ['Emily Watson', 'Jonathan Vance', 'Marcus Brody', 'Clara Oswald'];
    return `
      <div class="proctor-monitor-grid" style="width: 100%;">
        ${students.map(name => {
          const met = state.intelligenceMetrics[name] || { consistencyScore: 90, focusLosses: 0 };
          const integrity = Math.max(0, 100 - ((met.focusLosses || 0) * 15));
          const hasAlert = integrity < 80;
          const cardAlertClass = hasAlert ? 'alert' : '';
          const roll = name === 'Emily Watson' ? 'CS-2023-088' : name === 'Jonathan Vance' ? 'CS-2023-115' : name === 'Marcus Brody' ? 'EE-2024-012' : 'ME-2025-055';
          
          return `
            <div class="student-cam-card ${cardAlertClass}">
              <div class="student-cam-name">${name}</div>
              <div style="font-size:0.65rem; color:var(--text-secondary); margin-bottom:6px; font-family:var(--font-mono);">${roll}</div>
              <div class="student-cam-feed-mock">
                <canvas id="cam-feed-${name.toLowerCase().replace(' ', '-')}" style="width:100%; height:110px;"></canvas>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="student-cam-status-label" id="cam-status-${name.toLowerCase().replace(' ', '-')}" style="color:${hasAlert?'var(--accent-red)':'#10b981'}">
                  ${hasAlert ? 'TELEMETRY WARNING' : 'SECURE'}
                </span>
                <span style="font-family:var(--font-mono); font-size:0.65rem; font-weight:700; color:white;">
                  INTEG: ${integrity}%
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  bindFacultyProctorFeeds(state, cleanups) {
    const config = state.systemConfig || { cameraMandateEnabled: true };
    if (!config.cameraMandateEnabled) return;

    const students = ['Emily Watson', 'Jonathan Vance', 'Marcus Brody', 'Clara Oswald'];
    const canvasObjects = students.map(name => {
      const id = `cam-feed-${name.toLowerCase().replace(' ', '-')}`;
      const canvas = document.getElementById(id);
      return { name, canvas };
    }).filter(obj => obj.canvas !== null);

    // Set canvas sizes
    canvasObjects.forEach(obj => {
      obj.canvas.width = 180;
      obj.canvas.height = 110;
    });

    let frameCount = 0;
    const drawInterval = setInterval(() => {
      frameCount++;
      const currentST = window.State.state;
      
      canvasObjects.forEach(obj => {
        const ctx = obj.canvas.getContext('2d');
        const name = obj.name;
        const width = obj.canvas.width;
        const height = obj.canvas.height;
        ctx.clearRect(0,0, width, height);

        const met = currentST.intelligenceMetrics[name] || { focusLosses: 0 };
        const integrity = Math.max(0, 100 - ((met.focusLosses || 0) * 15));
        const isDistracted = integrity < 80;

        // Draw background silhouette
        ctx.strokeStyle = isDistracted ? '#e11d48' : '#10b981';
        ctx.lineWidth = 1;

        // Face circle
        ctx.beginPath();
        ctx.arc(width / 2, height / 2 - 5, 20, 0, Math.PI * 2);
        ctx.stroke();

        // Shoulder arc
        ctx.beginPath();
        ctx.arc(width / 2, height + 10, 35, Math.PI, Math.PI * 2);
        ctx.stroke();

        // Bounding box representing proctor detection
        ctx.strokeStyle = isDistracted ? 'rgba(225,29,72,0.4)' : 'rgba(16,185,129,0.3)';
        ctx.lineWidth = 1;
        
        if (isDistracted) {
          if (frameCount % 4 > 1) {
            ctx.strokeRect(30, 15, width - 60, height - 30);
            ctx.fillStyle = '#e11d48';
            ctx.font = '7px sans-serif';
            ctx.fillText("WARNING: TAB OUT", 35, 12);
          }
        } else {
          ctx.strokeRect(40, 20, width - 80, height - 40);
          ctx.fillStyle = '#10b981';
          ctx.font = '7px sans-serif';
          ctx.fillText("EYES LOCKED", 42, 16);
        }

        // Horizontal sweep lines
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 0.5;
        const sweepY = (frameCount * 2.5) % height;
        ctx.beginPath();
        ctx.moveTo(0, sweepY); ctx.lineTo(width, sweepY);
        ctx.stroke();
      });
    }, 200);

    cleanups.push(() => clearInterval(drawInterval));
  }
};

window.TeacherView = TeacherView;
