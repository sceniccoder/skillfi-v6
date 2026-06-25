// Skillfi Administrator Portal Components

const AdminView = {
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
    const isDept = subpath === 'department' ? 'active' : '';
    const isFunnel = subpath === 'funnel' ? 'active' : '';
    const isComp = subpath === 'competitions' ? 'active' : '';
    const isPlatform = subpath === 'platform-analytics' ? 'active' : '';
    const isReports = subpath === 'reports' ? 'active' : '';

    return `
      <div class="portal-container animate-fade-in">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
          <div class="sidebar-menu">
            <a class="sidebar-link ${isDash}" id="alink-dash"><i data-lucide="building-2"></i> Institution</a>
            <a class="sidebar-link ${isDept}" id="alink-dept"><i data-lucide="git-branch"></i> Departments</a>
            <a class="sidebar-link ${isFunnel}" id="alink-funnel"><i data-lucide="search"></i> Talent Funnel</a>
            <a class="sidebar-link ${isComp}" id="alink-comp"><i data-lucide="trophy"></i> Competitions</a>
            <a class="sidebar-link ${isPlatform}" id="alink-platform"><i data-lucide="activity"></i> Platform Analytics</a>
            <a class="sidebar-link ${isReports}" id="alink-reports"><i data-lucide="file-bar-chart"></i> Reports</a>
          </div>

          ${this.renderClusterWidget(window.State.state.clusterStats)}

          <div class="sidebar-profile">
            <div class="profile-avatar">${user.name.split(' ').map(n => n[0]).join('')}</div>
            <div class="profile-info">
              <span class="profile-name">${user.name}</span>
              <span class="profile-role">Admin • Dean's Office</span>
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

  renderSubview(subpath, adminName) {
    if (subpath === 'dashboard') {
      // 1. INSTITUTION DASHBOARD SUBVIEW
      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.75rem; font-weight: 700;">Institutional Oversight Dashboard</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Manage global access limits, review campus-wide student retention, and monitor total compilations.</p>
          </div>

          <!-- Institutional KPIs -->
          <div class="dash-grid-4">
            <div class="card">
              <div class="card-title"><i data-lucide="users"></i> Total Users</div>
              <div class="card-value">1,248</div>
              <div class="card-subtitle">Enrolled student & faculty seats</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="activity"></i> Active Users</div>
              <div class="card-value">912</div>
              <div class="card-subtitle">Active weekly compilers (73%)</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="heart"></i> Retention Rate</div>
              <div class="card-value">96.8%</div>
              <div class="card-subtitle">Dormancy curve drop slope</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="graduation-cap"></i> Completion</div>
              <div class="card-value">91.4%</div>
              <div class="card-subtitle">Assigned tasks correct submissions</div>
            </div>
          </div>

          <div class="dash-grid-2">
            <!-- Platform Adoption Curve -->
            <div class="card">
              <h3 style="font-size:0.95rem; font-weight:600; margin-bottom:16px;">Quarterly Seat & Compilation Growth</h3>
              <div style="height: 300px; position:relative;">
                <canvas id="chart-admin-adoption"></canvas>
              </div>
            </div>

            <!-- Global Activity Log summary -->
            <div class="card">
              <h3 style="font-size:0.95rem; font-weight:600; margin-bottom:16px;">Global Platform telemetry</h3>
              <div style="display:flex; flex-direction:column; gap:16px;">
                <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:8px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <h4 style="font-size:0.9rem; font-weight:600; color:white;">Total Coding Hours</h4>
                    <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Cumulative student compiler time active</p>
                  </div>
                  <span id="admin-total-hours" style="font-size:1.5rem; font-weight:700; font-family:var(--font-mono); color:var(--accent-red);">4,829 hrs</span>
                </div>
                <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:8px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <h4 style="font-size:0.9rem; font-weight:600; color:white;">Total Executed Runs</h4>
                    <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Cumulative compiler runs executed on sandbox</p>
                  </div>
                  <span id="admin-total-runs" style="font-size:1.5rem; font-weight:700; font-family:var(--font-mono); color:var(--accent-red);">18,482</span>
                </div>
                <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:8px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <h4 style="font-size:0.9rem; font-weight:600; color:white;">SSO Authentication Logs</h4>
                    <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Active secure directory logins today</p>
                  </div>
                  <span id="admin-auth-logs" style="font-size:1.5rem; font-weight:700; font-family:var(--font-mono); color:var(--accent-red);">412</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Platform Policy Configurations Panel -->
          <div class="card" style="margin-top:24px;">
            <h3 style="font-size: 0.95rem; font-weight: 700; text-transform:uppercase; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
              <i data-lucide="sliders" style="color:var(--accent-red);"></i> Platform Policy Configurations
            </h3>
            
            <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(285px, 1fr)); gap:16px;">
              <!-- Policy Item 1: Simulator -->
              <div class="policy-card">
                <div class="policy-setting-row">
                  <div class="policy-label-desc">
                    <span>Background Traffic Simulator</span>
                    <span>Generates cohort student compile and query traffic</span>
                  </div>
                  <label class="policy-switch">
                    <input type="checkbox" id="policy-toggle-simulator" ${window.State.state.systemConfig.simulatorActive ? 'checked' : ''}>
                    <span class="policy-slider"></span>
                  </label>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); margin-top:8px;">
                  <span>Simulation Tick Frequency</span>
                  <select id="policy-select-tickrate" class="policy-select">
                    <option value="4" ${window.State.state.systemConfig.simulatorTickRateSeconds === 4 ? 'selected' : ''}>High Speed (4s)</option>
                    <option value="8" ${window.State.state.systemConfig.simulatorTickRateSeconds === 8 ? 'selected' : ''}>Normal (8s)</option>
                    <option value="15" ${window.State.state.systemConfig.simulatorTickRateSeconds === 15 ? 'selected' : ''}>Slow (15s)</option>
                    <option value="30" ${window.State.state.systemConfig.simulatorTickRateSeconds === 30 ? 'selected' : ''}>Minimal (30s)</option>
                  </select>
                </div>
              </div>

              <!-- Policy Item 2: AI Copilot -->
              <div class="policy-card">
                <div class="policy-setting-row">
                  <div class="policy-label-desc">
                    <span>Academic AI Copilot</span>
                    <span>Toggles AI help assistant tab on student workspace</span>
                  </div>
                  <label class="policy-switch">
                    <input type="checkbox" id="policy-toggle-ai" ${window.State.state.systemConfig.aiTutorEnabled ? 'checked' : ''}>
                    <span class="policy-slider"></span>
                  </label>
                </div>
              </div>

              <!-- Policy Item 3: Proctor Camera -->
              <div class="policy-card">
                <div class="policy-setting-row">
                  <div class="policy-label-desc">
                    <span>Camera Proctor Monitoring Mandate</span>
                    <span>Forces webcam monitoring stream on proctored sandboxes</span>
                  </div>
                  <label class="policy-switch">
                    <input type="checkbox" id="policy-toggle-camera" ${window.State.state.systemConfig.cameraMandateEnabled ? 'checked' : ''}>
                    <span class="policy-slider"></span>
                  </label>
                </div>
              </div>

              <!-- Policy Item 4: Compiler Availability & Lockouts -->
              <div class="policy-card">
                <div class="policy-setting-row">
                  <div class="policy-label-desc">
                    <span>Global Compile Executions</span>
                    <span>Locks compile sandboxes globally during exam starts</span>
                  </div>
                  <label class="policy-switch">
                    <input type="checkbox" id="policy-toggle-compilation" ${window.State.state.systemConfig.compilationEnabled ? 'checked' : ''}>
                    <span class="policy-slider"></span>
                  </label>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); margin-top:8px;">
                  <span>Tab-out Lockout Tolerance</span>
                  <select id="policy-select-tabout" class="policy-select">
                    <option value="1" ${window.State.state.systemConfig.tabOutTolerance === 1 ? 'selected' : ''}>Strict (1 exit)</option>
                    <option value="2" ${window.State.state.systemConfig.tabOutTolerance === 2 ? 'selected' : ''}>Standard (2 exits)</option>
                    <option value="3" ${window.State.state.systemConfig.tabOutTolerance === 3 ? 'selected' : ''}>Relaxed (3 exits)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (subpath === 'department') {
      // 2. DEPARTMENT DASHBOARD SUBVIEW
      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.75rem; font-weight: 700;">Department Analytics Comparative</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Cross-examine academic performance indexes and coding velocity statistics between departments.</p>
          </div>

          <!-- Department Score Grid table -->
          <div class="card" style="margin-bottom: 24px;">
            <h3 style="font-size:0.95rem; font-weight:600; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
              <i data-lucide="grid" style="color:var(--accent-red);"></i> Department Score Metrics Table
            </h3>
            <table class="data-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Engagement Score</th>
                  <th>Coding Hours</th>
                  <th>Submission Rate</th>
                  <th>Avg Improvement Score</th>
                </tr>
              </thead>
              <tbody id="admin-dept-table-body">
                <tr>
                  <td style="font-weight:600; color:white;">Computer Science (CS)</td>
                  <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent);">92%</td>
                  <td style="font-family:var(--font-mono);">2,842 hrs</td>
                  <td style="font-family:var(--font-mono);">94.8%</td>
                  <td style="font-family:var(--font-mono); font-weight:700; color:var(--green);">86%</td>
                </tr>
                <tr>
                  <td style="font-weight:600; color:white;">Electrical & Electronics (ECE)</td>
                  <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent);">78%</td>
                  <td style="font-family:var(--font-mono);">1,289 hrs</td>
                  <td style="font-family:var(--font-mono);">88.2%</td>
                  <td style="font-family:var(--font-mono); font-weight:700; color:var(--green);">79%</td>
                </tr>
                <tr>
                  <td style="font-weight:600; color:white;">Mechanical Engineering (ME)</td>
                  <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent);">64%</td>
                  <td style="font-family:var(--font-mono);">698 hrs</td>
                  <td style="font-family:var(--font-mono);">81.0%</td>
                  <td style="font-family:var(--font-mono); font-weight:700; color:var(--green);">71%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="dash-grid-2">
            <!-- Comparative chart: Engagement / Hours -->
            <div class="card">
              <h3 style="font-size:0.95rem; font-weight:600; margin-bottom:16px;">Engagement Scores & Submission Percentages</h3>
              <div style="height:300px; position:relative;">
                <canvas id="chart-dept-compare"></canvas>
              </div>
            </div>

            <!-- Total Department coding hours -->
            <div class="card">
              <h3 style="font-size:0.95rem; font-weight:600; margin-bottom:16px;">Department Coding Hours Allocation</h3>
              <div style="height:300px; position:relative;">
                <canvas id="chart-dept-hours"></canvas>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (subpath === 'funnel') {
      const skills = ['Data Structures', 'Algorithms', 'Recursion', 'Dynamic Programming', 'Time Complexity'];
      return `
        <div class="animate-fade-in funnel-container">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Talent Acquisition Funnel</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Query student directory based on verified learning mastery thresholds across academic parameters.</p>
          </div>

          <div class="card" style="padding: 16px;">
            <h3 style="font-size: 0.85rem; font-weight: 700; text-transform:uppercase; margin-bottom:12px; color:white;">Select Target Skills</h3>
            <div class="funnel-skills-selector" id="funnel-skills-list">
              ${skills.map(s => `
                <div class="skill-tag-pill" data-skill="${s}">
                  <i data-lucide="circle" style="width:12px;height:12px;"></i> ${s}
                </div>
              `).join('')}
            </div>
            
            <h3 style="font-size: 0.85rem; font-weight: 700; text-transform:uppercase; margin-bottom:12px; color:white;">Configure Proficiency Benchmarks (>= %)</h3>
            <div class="funnel-sliders-grid" id="funnel-sliders-container">
              <div style="color:var(--text-muted); font-size:0.75rem; grid-column: span 2; text-align:center; padding:12px;">Select one or more skill tags above to enable query filters...</div>
            </div>
          </div>

          <div class="card" style="padding: 16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 style="font-size: 0.85rem; font-weight: 700; text-transform:uppercase; color:white;">Matched Candidates</h3>
              <button class="btn btn-secondary btn-sm" id="btn-funnel-export" style="font-size:0.7rem;"><i data-lucide="download" style="width:12px;height:12px;display:inline-block;margin-right:4px;"></i> Export Roster</button>
            </div>
            
            <table class="data-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Consistency</th>
                  <th>Engagement</th>
                  <th>Topic Proficiencies Match</th>
                </tr>
              </thead>
              <tbody id="funnel-matched-body">
                <!-- Dynamically populated matched candidates -->
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (subpath === 'competitions') {
      const activeComp = window.State.state.activeCompetition;
      
      let viewHtml = '';
      if (activeComp && activeComp.active) {
        viewHtml = `
          <div class="card card-glowing" style="border-color:var(--border-color-red); padding:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <div>
                <h3 style="font-size: 1.1rem; font-weight: 700; color:white; display:flex; align-items:center; gap:8px;">
                  <span class="logo-icon" style="background:var(--accent-red); width:8px; height:8px; display:inline-block; transform:rotate(45deg);"></span>
                  ACTIVE COMPETITION: ${activeComp.title}
                </h3>
                <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Active Hackathon Takeover is locked onto all student dashboards.</p>
              </div>
              <button class="btn btn-accent" id="btn-deactivate-hackathon">Stop Hackathon Mode</button>
            </div>

            <div style="margin-top:24px;">
              <h4 style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:white; margin-bottom:12px;">Live Leaderboard</h4>
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Competitor</th>
                    <th>Solved Problems</th>
                    <th>Points</th>
                  </tr>
                </thead>
                <tbody>
                  ${activeComp.leaderboard.sort((a,b) => b.score - a.score).map((row, idx) => `
                    <tr>
                      <td style="font-family:var(--font-mono);">${idx + 1}</td>
                      <td style="font-weight:600; color:white;">${row.studentName}</td>
                      <td style="font-family:var(--font-mono);">${row.solvedCount}</td>
                      <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${row.score}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else {
        viewHtml = `
          <div class="card" style="max-width: 600px; margin: 0 auto;">
            <h3 style="font-size: 0.95rem; font-weight: 700; text-transform:uppercase; margin-bottom:16px; color:white; display:flex; align-items:center; gap:6px;">
              <i data-lucide="plus-circle" style="color:var(--accent-red);"></i> Configure Hackathon / Competition
            </h3>
            
            <form id="create-hackathon-form">
              <div class="form-group">
                <label class="form-label">Competition / Hackathon Title</label>
                <input type="text" id="comp-title-input" class="form-input" placeholder="e.g. Summer Coding Sprint 2026" required>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Duration (Minutes)</label>
                  <input type="number" id="comp-duration-input" class="form-input" value="60" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Select Coding Challenge Problems</label>
                  <div style="display:flex; flex-direction:column; gap:8px; padding-top:8px;" id="comp-problems-checklist">
                    ${window.State.state.assignments.map(asg => `
                      <label style="font-size:0.85rem; color:white; display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <input type="checkbox" name="comp-problems" value="${asg.id}" checked>
                        ${asg.title} (${asg.language.toUpperCase()})
                      </label>
                    `).join('')}
                  </div>
                </div>
              </div>
              
              <div style="margin-top:24px; border-top:1px solid var(--border-color); padding-top:16px; display:flex; justify-content:flex-end;">
                <button type="submit" class="btn btn-accent">Activate Hackathon Mode globally</button>
              </div>
            </form>
          </div>
        `;
      }

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.5rem; font-weight: 700;">Hackathon / Competition Manager</h2>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Deploy full-screen takeover examinations to all student consoles and track live competitor rankings.</p>
          </div>
          
          ${viewHtml}
        </div>
      `;
    }

    // ── NEW: PLATFORM ANALYTICS ──
    if (subpath === 'platform-analytics') {
      const state = window.State.state;
      const totalStudents = Object.keys(state.intelligenceMetrics).length;
      const totalSubmissions = state.submissions.length;
      const totalLogs = state.activityLogs.length;
      const avgEngagement = Math.round(Object.values(state.intelligenceMetrics).reduce((s,m) => s+(m.engagementScore||0), 0) / (totalStudents||1));
      const avgConsistency = Math.round(Object.values(state.intelligenceMetrics).reduce((s,m) => s+(m.consistencyScore||0), 0) / (totalStudents||1));
      const totalCapsuleCompletions = Object.values(state.learningProgress||{}).reduce((s,p) => s + Object.values(p).filter(v=>v.completed).length, 0);

      const topicData = [
        { topic: 'Data Structures', difficulty: 72, students: 5 },
        { topic: 'Algorithms', difficulty: 68, students: 5 },
        { topic: 'Dynamic Programming', difficulty: 85, students: 3 },
        { topic: 'Recursion', difficulty: 74, students: 4 },
        { topic: 'Time Complexity', difficulty: 55, students: 5 },
      ];

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom:20px;">
            <h2 style="font-size:1.5rem; font-weight:700;">Platform Analytics</h2>
            <p style="font-size:0.85rem; color:var(--text-secondary);">Real-time usage data, learning trends, and platform health insights.</p>
          </div>

          <div class="dash-grid-4" style="margin-bottom:24px;">
            <div class="card">
              <div class="card-title"><i data-lucide="users"></i> Active Students</div>
              <div class="card-value">${totalStudents}</div>
              <div class="card-subtitle">Registered this session</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="file-check"></i> Submissions</div>
              <div class="card-value">${totalSubmissions}</div>
              <div class="card-subtitle">Total platform submissions</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="activity"></i> Avg Engagement</div>
              <div class="card-value">${avgEngagement}%</div>
              <div class="card-subtitle">Across all students</div>
            </div>
            <div class="card">
              <div class="card-title"><i data-lucide="book-open"></i> Capsule Completions</div>
              <div class="card-value">${totalCapsuleCompletions}</div>
              <div class="card-subtitle">Learning Hub sessions</div>
            </div>
          </div>

          <div class="dash-grid-2">
            <div class="card">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="alert-triangle" style="color:#f59e0b;"></i> Topic Difficulty Index
              </h3>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${topicData.map(td => `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
                      <span style="color:var(--text-secondary);">${td.topic}</span>
                      <span style="font-family:var(--font-mono);font-weight:700;color:${td.difficulty>80?'#ef4444':td.difficulty>65?'#f59e0b':'#10b981'}">${td.difficulty}% difficulty</span>
                    </div>
                    <div class="progress-bar-track">
                      <div class="progress-bar-fill ${td.difficulty>80?'':td.difficulty>65?'yellow':'green'}" style="width:${td.difficulty}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="card">
              <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
                <i data-lucide="trending-up" style="color:#10b981;"></i> Student Activity Log
              </h3>
              <div style="display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;">
                ${state.activityLogs.slice(0,10).map(log => `
                  <div style="display:flex;gap:10px;align-items:flex-start;padding:6px 0;border-bottom:1px solid var(--border-color);">
                    <span style="font-size:0.65rem;color:var(--text-muted);font-family:var(--font-mono);min-width:50px;">${new Date(log.timestamp).toLocaleTimeString()}</span>
                    <div style="flex:1;">
                      <span style="font-size:0.7rem;font-weight:700;color:${log.eventType.includes('VIOLATION')||log.eventType.includes('ERROR')?'var(--accent-red)':'var(--text-secondary)'}">${log.eventType}</span>
                      <div style="font-size:0.72rem;color:var(--text-muted);">${log.user}: ${log.details.substring(0,50)}${log.details.length>50?'...':''}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="card" style="margin-top:24px;">
            <h3 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
              <i data-lucide="brain-circuit" style="color:#8b5cf6;"></i> Intelligence Engine — Platform Summary
            </h3>
            <table class="data-table">
              <thead><tr>
                <th>Student</th><th>Consistency</th><th>Improvement</th><th>Engagement</th><th>Velocity</th><th>Capsules Done</th>
              </tr></thead>
              <tbody>
                ${Object.entries(state.intelligenceMetrics).map(([name, m]) => {
                  const progress = (state.learningProgress||{})[name]||{};
                  const done = Object.values(progress).filter(p=>p.completed).length;
                  return `<tr>
                    <td style="font-weight:600;color:white;">${name}</td>
                    <td style="font-family:var(--font-mono);color:${m.consistencyScore>=70?'#10b981':'#f59e0b'}">${m.consistencyScore}%</td>
                    <td style="font-family:var(--font-mono);">${m.improvementScore}%</td>
                    <td style="font-family:var(--font-mono);">${m.engagementScore}%</td>
                    <td style="font-family:var(--font-mono);">${m.learningVelocity}%</td>
                    <td style="font-family:var(--font-mono);color:#0ea5e9;">${done}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // ── NEW: INSTITUTION REPORTS ──
    if (subpath === 'reports') {
      const state = window.State.state;
      const totalStudents = Object.keys(state.intelligenceMetrics).length;
      const totalSubmissions = state.submissions.length;
      const avgConsistency = Math.round(Object.values(state.intelligenceMetrics).reduce((s,m) => s+(m.consistencyScore||0), 0) / (totalStudents||1));
      const avgImprovement = Math.round(Object.values(state.intelligenceMetrics).reduce((s,m) => s+(m.improvementScore||0), 0) / (totalStudents||1));
      const totalCapsules = Object.values(state.learningProgress||{}).reduce((s,p) => s + Object.values(p).filter(v=>v.completed).length, 0);
      const activeTab = params?.tab || 'nba';

      return `
        <div class="animate-fade-in">
          <div style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
              <h2 style="font-size:1.5rem; font-weight:700;">Institution Reports</h2>
              <p style="font-size:0.85rem; color:var(--text-secondary);">NBA / NAAC compliance reports, OBE outcomes, and placement analytics.</p>
            </div>
            <button class="btn btn-accent btn-sm" onclick="alert('Generating PDF report... (Export functionality coming in Phase 2)')"><i data-lucide="download" style="width:12px;height:12px;"></i> Export All</button>
          </div>

          <div class="report-tab-nav">
            <button class="report-tab-btn ${activeTab==='nba'?'active':''}" data-report-tab="nba">NBA Accreditation</button>
            <button class="report-tab-btn ${activeTab==='naac'?'active':''}" data-report-tab="naac">NAAC Report</button>
            <button class="report-tab-btn ${activeTab==='obe'?'active':''}" data-report-tab="obe">OBE Outcomes</button>
            <button class="report-tab-btn ${activeTab==='placement'?'active':''}" data-report-tab="placement">Placement Analytics</button>
          </div>

          ${activeTab === 'nba' ? `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><i data-lucide="clipboard-check" style="color:var(--accent-red);"></i> Student Outcomes (PSOs)</h4>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${[
                  { id: 'PSO1', label: 'Problem Solving', value: avgImprovement },
                  { id: 'PSO2', label: 'Code Quality', value: Math.round(state.submissions.reduce((s,sub)=>s+sub.integrityScore,0)/(totalSubmissions||1)) },
                  { id: 'PSO3', label: 'Consistency', value: avgConsistency },
                  { id: 'PSO4', label: 'Platform Engagement', value: Math.round(Object.values(state.intelligenceMetrics).reduce((s,m)=>s+(m.engagementScore||0),0)/(totalStudents||1)) }
                ].map(pso => `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
                      <span style="color:var(--text-secondary);">${pso.id}: ${pso.label}</span>
                      <span style="font-family:var(--font-mono);font-weight:700;">${pso.value}%</span>
                    </div>
                    <div class="progress-bar-track"><div class="progress-bar-fill ${pso.value>=70?'green':pso.value>=50?'yellow':''}" style="width:${pso.value}%"></div></div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><i data-lucide="list-checks" style="color:var(--accent-red);"></i> NBA Criteria Summary</h4>
              <div style="display:flex;flex-direction:column;gap:12px;">
                ${[
                  { criteria: 'Criteria 3 — Course Outcomes', status: 'COMPLIANT', note: `${totalSubmissions} assignments graded with telemetry` },
                  { criteria: 'Criteria 4 — Student Performance', status: 'COMPLIANT', note: `Avg consistency: ${avgConsistency}%` },
                  { criteria: 'Criteria 5 — Faculty Teaching', status: 'COMPLIANT', note: 'Digital capsules + AI mentor active' },
                  { criteria: 'Criteria 6 — Infrastructure', status: 'COMPLIANT', note: 'Cloud IDE + Proctoring active' },
                ].map(c => `
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:10px;background:rgba(255,255,255,0.01);border:1px solid var(--border-color);border-radius:6px;">
                    <div>
                      <div style="font-size:0.8rem;font-weight:600;color:white;">${c.criteria}</div>
                      <div style="font-size:0.7rem;color:var(--text-muted);margin-top:2px;">${c.note}</div>
                    </div>
                    <span style="font-size:0.65rem;font-weight:700;color:#10b981;background:rgba(16,185,129,0.1);padding:2px 8px;border-radius:3px;flex-shrink:0;">${c.status}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          ` : ''}

          ${activeTab === 'naac' ? `
          <div class="card">
            <h4 style="font-size:0.85rem;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><i data-lucide="award" style="color:var(--accent-red);"></i> NAAC Self-Study Report Data</h4>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">
              ${[
                { label: 'Curricular Design Score', value: '3.4/4', color: '#10b981' },
                { label: 'Teaching-Learning Score', value: '3.6/4', color: '#10b981' },
                { label: 'Research & Innovation', value: '2.8/4', color: '#f59e0b' },
                { label: 'Infrastructure Utilization', value: '3.7/4', color: '#10b981' },
                { label: 'Student Support (AI Mentor)', value: '3.5/4', color: '#10b981' },
                { label: 'Governance & Leadership', value: '3.2/4', color: '#10b981' },
              ].map(item => `
                <div style="padding:16px;background:rgba(255,255,255,0.02);border:1px solid var(--border-color);border-radius:8px;">
                  <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:8px;">${item.label}</div>
                  <div style="font-family:var(--font-mono);font-size:1.4rem;font-weight:800;color:${item.color};">${item.value}</div>
                </div>
              `).join('')}
            </div>
          </div>
          ` : ''}

          ${activeTab === 'obe' ? `
          <div class="card">
            <h4 style="font-size:0.85rem;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><i data-lucide="target" style="color:var(--accent-red);"></i> OBE Course Outcomes Attainment</h4>
            <table class="data-table">
              <thead><tr><th>Course Outcome</th><th>Target (%)</th><th>Attained (%)</th><th>Status</th></tr></thead>
              <tbody>
                ${[
                  { co: 'CO1 — Understand Python Syntax', target: 70, attained: Math.round(Object.values(state.intelligenceMetrics).reduce((s,m)=>{const sp=m.skillsProfile||{};return s+(sp['Algorithms']||50);},0)/(totalStudents||1)) },
                  { co: 'CO2 — Apply Data Structures', target: 65, attained: Math.round(Object.values(state.intelligenceMetrics).reduce((s,m)=>{const sp=m.skillsProfile||{};return s+(sp['Data Structures']||50);},0)/(totalStudents||1)) },
                  { co: 'CO3 — Solve Algorithmic Problems', target: 60, attained: Math.round(Object.values(state.intelligenceMetrics).reduce((s,m)=>s+(m.improvementScore||0),0)/(totalStudents||1)) },
                  { co: 'CO4 — Analyze Time Complexity', target: 60, attained: Math.round(Object.values(state.intelligenceMetrics).reduce((s,m)=>{const sp=m.skillsProfile||{};return s+(sp['Time Complexity']||50);},0)/(totalStudents||1)) },
                ].map(co => `
                  <tr>
                    <td style="font-weight:600;color:white;">${co.co}</td>
                    <td>${co.target}%</td>
                    <td style="font-family:var(--font-mono);font-weight:700;color:${co.attained>=co.target?'#10b981':'#f59e0b'}">${co.attained}%</td>
                    <td><span style="font-size:0.68rem;padding:2px 8px;border-radius:3px;font-weight:700;background:${co.attained>=co.target?'rgba(16,185,129,0.1)':'rgba(245,158,11,0.1)'};color:${co.attained>=co.target?'#10b981':'#f59e0b'}">${co.attained>=co.target?'ATTAINED':'BELOW TARGET'}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${activeTab === 'placement' ? `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><i data-lucide="briefcase" style="color:var(--accent-red);"></i> Placement Readiness</h4>
              ${Object.entries(state.intelligenceMetrics).map(([name, m]) => {
                const avgSkill = Math.round(Object.values(m.skillsProfile||{}).reduce((s,v)=>s+v,0)/(Object.keys(m.skillsProfile||{}).length||1));
                const ready = avgSkill >= 70 && m.consistencyScore >= 70;
                return `
                  <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border-color);">
                    <div style="width:32px;height:32px;border-radius:50%;background:var(--grad-accent);display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;color:white;flex-shrink:0;">${name.split(' ').map(n=>n[0]).join('')}</div>
                    <div style="flex:1;">
                      <div style="font-size:0.83rem;font-weight:600;">${name}</div>
                      <div style="font-size:0.68rem;color:var(--text-muted);">Avg Skill: ${avgSkill}% • Consistency: ${m.consistencyScore}%</div>
                    </div>
                    <span style="font-size:0.68rem;font-weight:700;padding:2px 8px;border-radius:3px;background:${ready?'rgba(16,185,129,0.1)':'rgba(245,158,11,0.1)'};color:${ready?'#10b981':'#f59e0b'};">${ready?'READY':'IN PROGRESS'}</span>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="card">
              <h4 style="font-size:0.85rem;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><i data-lucide="trending-up" style="color:#10b981;"></i> Skills in Demand (Campus Data)</h4>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${['Python', 'Data Structures', 'Algorithms', 'Dynamic Programming', 'System Design', 'Machine Learning'].map((skill, i) => {
                  const demand = [92, 88, 85, 72, 78, 65][i];
                  return `
                    <div>
                      <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
                        <span style="color:var(--text-secondary);">${skill}</span>
                        <span style="font-family:var(--font-mono);font-weight:700;">${demand}% demand</span>
                      </div>
                      <div class="progress-bar-track"><div class="progress-bar-fill green" style="width:${demand}%"></div></div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
          ` : ''}
        </div>
      `;
    }
  },

  bindEvents(router, subpath = 'dashboard') {
    const user = window.State.getCurrentUser();
    if (!user) return;

    const cleanups = [];

    document.getElementById('alink-dash')?.addEventListener('click', () => router.navigateTo('/admin/dashboard'));
    document.getElementById('alink-dept')?.addEventListener('click', () => router.navigateTo('/admin/department'));
    document.getElementById('alink-funnel')?.addEventListener('click', () => router.navigateTo('/admin/funnel'));
    document.getElementById('alink-comp')?.addEventListener('click', () => router.navigateTo('/admin/competitions'));
    document.getElementById('alink-platform')?.addEventListener('click', () => router.navigateTo('/admin/platform-analytics'));
    document.getElementById('alink-reports')?.addEventListener('click', () => router.navigateTo('/admin/reports'));

    // ── Report tab bindings ──
    if (subpath === 'reports') {
      document.querySelectorAll('.report-tab-btn[data-report-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          router.navigateTo(`/admin/reports?tab=${btn.getAttribute('data-report-tab')}`);
        });
      });
    }

    document.getElementById('btn-portal-logout')?.addEventListener('click', () => {
      window.State.logout();
      router.navigateTo('/');
    });

    const getDeptStats = (state) => {
      const csStudents = ['Alex Mercer', 'Jonathan Vance', 'Emily Watson'];
      const eceStudents = ['Marcus Brody'];
      const meStudents = ['Clara Oswald'];
      
      const calc = (names) => {
        let sumEng = 0, sumImp = 0, count = 0;
        let sumHours = 0;
        names.forEach(n => {
          const m = state.intelligenceMetrics[n];
          if (m) {
            sumEng += m.engagementScore || 50;
            sumImp += m.improvementScore || 50;
            sumHours += ((m.totalCompiles || 5) * 12 + (m.totalAIQuestions || 2) * 15) / 60;
            count++;
          }
        });
        
        const avgEng = count > 0 ? Math.round(sumEng / count) : 50;
        const avgImp = count > 0 ? Math.round(sumImp / count) : 50;
        const totalHoursVal = count > 0 ? Math.round(sumHours) : 0;
        
        const subs = state.submissions.filter(s => names.includes(s.studentName));
        const subRate = count > 0 ? Math.min(100, Math.round((subs.length / (count * state.assignments.length || 1)) * 100)) : 50;
        
        return { avgEng, totalHours: totalHoursVal, subRate, avgImp };
      };
      
      return {
        cs: calc(csStudents),
        ece: calc(eceStudents),
        me: calc(meStudents)
      };
    };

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
        const totalFaculty = 3;
        const totalUsers = totalStudents + totalFaculty;
        
        const activeUsersList = state.activityLogs.reduce((acc, log) => {
          if (!acc.includes(log.user)) acc.push(log.user);
          return acc;
        }, []);
        const activeUsers = Math.max(1, activeUsersList.length);
        
        const passedCount = state.submissions.filter(s => s.status === 'Passed').length;
        const totalCount = totalStudents * state.assignments.length;
        const completionRate = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 91;

        const cards = document.querySelectorAll('.card-value');
        if (cards.length >= 4) {
          cards[0].innerHTML = totalUsers;
          cards[1].innerHTML = `${activeUsers} <span style="font-size:0.8rem; font-weight:400; color:var(--text-secondary)">(${Math.round(activeUsers/totalUsers*100)}%)</span>`;
          cards[2].innerHTML = `96.8%`;
          cards[3].innerHTML = `${completionRate}%`;
        }

        const sumHours = 4829 + state.submissions.reduce((acc, s) => acc + (s.duration || 300), 0) / 3600;
        const sumRuns = 18482 + state.submissions.reduce((acc, s) => acc + (s.compilesCount || 5), 0);
        const ssoLogs = 412 + state.activityLogs.filter(l => l.eventType === 'LOGIN').length;

        const hoursEl = document.getElementById('admin-total-hours');
        const runsEl = document.getElementById('admin-total-runs');
        const authEl = document.getElementById('admin-auth-logs');
        if (hoursEl) hoursEl.textContent = Math.round(sumHours).toLocaleString() + ' hrs';
        if (runsEl) runsEl.textContent = sumRuns.toLocaleString();
        if (authEl) authEl.textContent = ssoLogs.toLocaleString();

        this.drawAdminDashboardCharts();
      }

      if (subpath === 'department') {
        const dStats = getDeptStats(state);
        const deptBody = document.getElementById('admin-dept-table-body');
        if (deptBody) {
          deptBody.innerHTML = `
            <tr>
              <td style="font-weight:600; color:white;">Computer Science (CS)</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${dStats.cs.avgEng}%</td>
              <td style="font-family:var(--font-mono);">${dStats.cs.totalHours + 2842} hrs</td>
              <td style="font-family:var(--font-mono);">${dStats.cs.subRate}%</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:#10b981;">${dStats.cs.avgImp}%</td>
            </tr>
            <tr>
              <td style="font-weight:600; color:white;">Electrical & Electronics (ECE)</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${dStats.ece.avgEng}%</td>
              <td style="font-family:var(--font-mono);">${dStats.ece.totalHours + 1289} hrs</td>
              <td style="font-family:var(--font-mono);">${dStats.ece.subRate}%</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:#10b981;">${dStats.ece.avgImp}%</td>
            </tr>
            <tr>
              <td style="font-weight:600; color:white;">Mechanical Engineering (ME)</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${dStats.me.avgEng}%</td>
              <td style="font-family:var(--font-mono);">${dStats.me.totalHours + 698} hrs</td>
              <td style="font-family:var(--font-mono);">${dStats.me.subRate}%</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:#10b981;">${dStats.me.avgImp}%</td>
            </tr>
          `;
        }

        this.drawAdminDeptCharts(dStats);
      }
    });
    cleanups.push(unsubscribeState);

    this.updateWSTickerFeed();

    if (subpath === 'dashboard') {
      this.drawAdminDashboardCharts();
      
      // Bind Policy Panel Controls
      document.getElementById('policy-toggle-simulator')?.addEventListener('change', (e) => {
        window.State.updateSystemConfig({ simulatorActive: e.target.checked });
        window.WebSocketBroker.emit('CONFIG_CHANGE', { user: 'Admin', details: `Traffic simulator toggled ${e.target.checked ? 'ON' : 'OFF'}` });
      });

      document.getElementById('policy-select-tickrate')?.addEventListener('change', (e) => {
        const seconds = parseInt(e.target.value);
        window.State.updateSystemConfig({ simulatorTickRateSeconds: seconds });
        window.WebSocketBroker.emit('CONFIG_CHANGE', { user: 'Admin', details: `Simulator tick frequency set to ${seconds}s` });
      });

      document.getElementById('policy-toggle-ai')?.addEventListener('change', (e) => {
        window.State.updateSystemConfig({ aiTutorEnabled: e.target.checked });
        window.WebSocketBroker.emit('CONFIG_CHANGE', { user: 'Admin', details: `Academic AI Tutor assistant toggled ${e.target.checked ? 'ON' : 'OFF'}` });
      });

      document.getElementById('policy-toggle-camera')?.addEventListener('change', (e) => {
        window.State.updateSystemConfig({ cameraMandateEnabled: e.target.checked });
        window.WebSocketBroker.emit('CONFIG_CHANGE', { user: 'Admin', details: `Webcam Proctor Monitoring mandate toggled ${e.target.checked ? 'ON' : 'OFF'}` });
      });

      document.getElementById('policy-toggle-compilation')?.addEventListener('change', (e) => {
        window.State.updateSystemConfig({ compilationEnabled: e.target.checked });
        window.WebSocketBroker.emit('CONFIG_CHANGE', { user: 'Admin', details: `Global compiler sandboxes toggled ${e.target.checked ? 'ON' : 'OFF'}` });
      });

      document.getElementById('policy-select-tabout')?.addEventListener('change', (e) => {
        const tolerance = parseInt(e.target.value);
        window.State.updateSystemConfig({ tabOutTolerance: tolerance });
        window.WebSocketBroker.emit('CONFIG_CHANGE', { user: 'Admin', details: `Proctoring tab-out tolerance adjusted to ${tolerance} exits` });
      });
    }

    if (subpath === 'department') {
      const dStats = getDeptStats(window.State.state);
      this.drawAdminDeptCharts(dStats);
    }

    if (subpath === 'funnel') {
      const selectedSkills = new Set();
      const skillValues = {};
      
      const slidersContainer = document.getElementById('funnel-sliders-container');
      const matchedBody = document.getElementById('funnel-matched-body');
      
      const filterCandidates = () => {
        const state = window.State.state;
        const matched = [];
        
        Object.entries(state.intelligenceMetrics).forEach(([name, m]) => {
          let matchesAll = true;
          selectedSkills.forEach(skill => {
            const candidateVal = m.skillsProfile[skill] || 50;
            const threshold = skillValues[skill] || 0;
            if (candidateVal < threshold) {
              matchesAll = false;
            }
          });
          
          if (matchesAll) {
            const roll = name === 'Alex Mercer' ? 'CS-2023-042' : name === 'Emily Watson' ? 'CS-2023-088' : name === 'Jonathan Vance' ? 'CS-2023-115' : name === 'Marcus Brody' ? 'EE-2024-012' : 'ME-2025-055';
            matched.push({ name, metrics: m, roll });
          }
        });

        if (matched.length === 0) {
          matchedBody.innerHTML = `
            <tr>
              <td colspan="5" style="text-align:center; color:var(--text-muted); padding:20px; font-size:0.8rem;">No student profiles match the configured skills thresholds.</td>
            </tr>
          `;
          return;
        }

        matchedBody.innerHTML = matched.map(cand => {
          const matchedSkillsList = Array.from(selectedSkills).map(s => {
            return `<span style="font-size:0.7rem; color:var(--accent-red); font-family:var(--font-mono); font-weight:600; display:inline-block; margin-right:8px;">${s}: ${cand.metrics.skillsProfile[s]}%</span>`;
          }).join('') || '<span style="color:var(--text-muted); font-size:0.7rem;">None selected</span>';
          
          const dept = cand.name === 'Marcus Brody' ? 'Electrical Engineering' : cand.name === 'Clara Oswald' ? 'Mechanical Engineering' : 'Computer Science';

          return `
            <tr class="animate-fade-in">
              <td style="font-weight:600; color:white;">${cand.name} <span style="font-size:0.7rem; color:var(--text-muted); font-family:var(--font-mono);">(${cand.roll})</span></td>
              <td>${dept}</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:var(--accent-red);">${cand.metrics.consistencyScore}%</td>
              <td style="font-family:var(--font-mono); font-weight:700; color:white;">${cand.metrics.engagementScore}%</td>
              <td>${matchedSkillsList}</td>
            </tr>
          `;
        }).join('');
      };

      const rebuildSliders = () => {
        if (selectedSkills.size === 0) {
          slidersContainer.innerHTML = `<div style="color:var(--text-muted); font-size:0.75rem; grid-column: span 2; text-align:center; padding:12px;">Select one or more skill tags above to enable query filters...</div>`;
          filterCandidates();
          return;
        }

        slidersContainer.innerHTML = Array.from(selectedSkills).map(skill => {
          const val = skillValues[skill] || 50;
          return `
            <div class="funnel-slider-item">
              <label><span>${skill} Threshold</span> <span style="color:var(--accent-red); font-family:var(--font-mono); font-weight:700;" id="slider-val-${skill.replace(' ', '-')}">${val}%</span></label>
              <input type="range" class="funnel-range-input funnel-slider" data-skill="${skill}" min="0" max="100" value="${val}">
            </div>
          `;
        }).join('');

        // Bind sliders events
        document.querySelectorAll('.funnel-slider').forEach(slider => {
          slider.addEventListener('input', (e) => {
            const skill = e.target.getAttribute('data-skill');
            const val = parseInt(e.target.value);
            skillValues[skill] = val;
            
            const labelVal = document.getElementById(`slider-val-${skill.replace(' ', '-')}`);
            if (labelVal) labelVal.textContent = val + '%';
            filterCandidates();
          });
        });

        filterCandidates();
      };

      document.querySelectorAll('.skill-tag-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
          const pillEl = e.currentTarget;
          const skill = pillEl.getAttribute('data-skill');
          
          pillEl.classList.toggle('selected');
          
          if (pillEl.classList.contains('selected')) {
            selectedSkills.add(skill);
            if (skillValues[skill] === undefined) {
              skillValues[skill] = 50;
            }
          } else {
            selectedSkills.delete(skill);
          }
          
          rebuildSliders();
        });
      });

      filterCandidates();

      document.getElementById('btn-funnel-export')?.addEventListener('click', () => {
        alert('SSO student capability matches compiled and exported securely to campus talent database.');
      });
    }

    if (subpath === 'competitions') {
      const activeComp = window.State.state.activeCompetition;
      
      if (activeComp && activeComp.active) {
        document.getElementById('btn-deactivate-hackathon')?.addEventListener('click', () => {
          window.State.endCompetition();
          router.navigateTo('/admin/competitions');
        });
      } else {
        document.getElementById('create-hackathon-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const title = document.getElementById('comp-title-input').value.trim();
          const duration = parseInt(document.getElementById('comp-duration-input').value) || 60;
          
          const checkBoxes = document.querySelectorAll('input[name="comp-problems"]:checked');
          const problemIds = Array.from(checkBoxes).map(cb => cb.value);
          
          if (problemIds.length === 0) {
            alert('You must select at least one coding challenge problem!');
            return;
          }
          
          window.State.startCompetition({ title, duration, problemIds });
          router.navigateTo('/admin/competitions');
        });
      }
    }
      
      cleanups.push(() => {
        if (window.AdminCharts) {
          Object.keys(window.AdminCharts).forEach(k => {
            try { window.AdminCharts[k].destroy(); } catch(e) {}
          });
          window.AdminCharts = {};
        }
      });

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

  drawAdminDashboardCharts() {
    if (typeof Chart === 'undefined') return;

    const darkChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#ffffff', font: { family: 'Inter', size: 10 } } }
      }
    };

    window.AdminCharts = window.AdminCharts || {};

    const ctxAdoption = document.getElementById('chart-admin-adoption')?.getContext('2d');
    if (ctxAdoption) {
      if (window.AdminCharts.adoption) window.AdminCharts.adoption.destroy();
      window.AdminCharts.adoption = new Chart(ctxAdoption, {
        type: 'line',
        data: {
          labels: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'],
          datasets: [
            {
              label: 'Allocated Seats',
              data: [300, 450, 750, 900, 1100, 1248],
              borderColor: '#ffffff',
              backgroundColor: 'rgba(255,255,255,0.01)',
              borderWidth: 2,
              tension: 0.3
            },
            {
              label: 'Sandbox Compiles (x10)',
              data: [420, 680, 1100, 950, 1420, 1848],
              borderColor: '#e11d48',
              backgroundColor: 'rgba(225, 29, 72, 0.04)',
              borderWidth: 2,
              tension: 0.3,
              fill: true
            }
          ]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#8a8a93', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#8a8a93', font: { size: 9 } } }
          }
        }
      });
    }
  },

  drawAdminDeptCharts(dStats) {
    if (typeof Chart === 'undefined') return;
    if (!dStats) {
      dStats = {
        cs: { avgEng: 92, totalHours: 0, subRate: 94.8 },
        ece: { avgEng: 78, totalHours: 0, subRate: 88.2 },
        me: { avgEng: 64, totalHours: 0, subRate: 81.0 }
      };
    }

    const darkChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#ffffff', font: { family: 'Inter', size: 10 } } }
      }
    };

    window.AdminCharts = window.AdminCharts || {};

    const ctxCompare = document.getElementById('chart-dept-compare')?.getContext('2d');
    if (ctxCompare) {
      if (window.AdminCharts.compare) window.AdminCharts.compare.destroy();
      window.AdminCharts.compare = new Chart(ctxCompare, {
        type: 'bar',
        data: {
          labels: ['CS Department', 'ECE Department', 'ME Department'],
          datasets: [
            {
              label: 'Engagement Score (%)',
              data: [dStats.cs.avgEng, dStats.ece.avgEng, dStats.me.avgEng],
              backgroundColor: '#e11d48',
              borderWidth: 0
            },
            {
              label: 'Submission Rate (%)',
              data: [dStats.cs.subRate, dStats.ece.subRate, dStats.me.subRate],
              backgroundColor: '#ffffff',
              borderWidth: 0
            }
          ]
        },
        options: {
          ...darkChartOptions,
          scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#8a8a93', font: { size: 9 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#8a8a93', font: { size: 9 } }, min: 0, max: 100 }
          }
        }
      });
    }

    const ctxHours = document.getElementById('chart-dept-hours')?.getContext('2d');
    if (ctxHours) {
      if (window.AdminCharts.hours) window.AdminCharts.hours.destroy();
      window.AdminCharts.hours = new Chart(ctxHours, {
        type: 'doughnut',
        data: {
          labels: ['Computer Science', 'Electrical Eng', 'Mechanical Eng'],
          datasets: [{
            data: [dStats.cs.totalHours + 2842, dStats.ece.totalHours + 1289, dStats.me.totalHours + 698],
            backgroundColor: ['#e11d48', 'rgba(255,255,255,0.7)', 'rgba(255,255,255,0.15)'],
            borderWidth: 0
          }]
        },
        options: {
          ...darkChartOptions
        }
      });
    }
  }
};

window.AdminView = AdminView;
