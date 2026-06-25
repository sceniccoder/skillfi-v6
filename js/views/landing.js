// Skillfi Landing Page Component - Professional Production Version
 
const LandingView = {
  render() {
    return `
      <!-- Hero Section -->
      <section class="landing-hero animate-fade-in">
        <span class="badge badge-accent">PRODUCTION PILOT LIVE</span>
        <h1 class="landing-title">
          Standardizing Practical<br>
          <span>Computer Science Education.</span>
        </h1>
        <p class="landing-desc">
          High-fidelity learning telemetry that helps students build authentic code consistency while giving faculty real-time diagnostics on cohort progress.
        </p>
        <div class="landing-ctas">
          <button class="btn btn-accent btn-lg" id="btn-hero-student">
            <i data-lucide="terminal" style="width:16px;height:16px;margin-right:6px;display:inline-block;vertical-align:middle;margin-top:-2px;"></i>
            Student Portal
          </button>
          <button class="btn btn-secondary btn-lg" id="btn-hero-faculty">
            <i data-lucide="graduation-cap" style="width:16px;height:16px;margin-right:6px;display:inline-block;vertical-align:middle;margin-top:-2px;"></i>
            Faculty Portal
          </button>
        </div>
        
        <!-- Telemetry Diagnostics Preview Board -->
        <div class="card card-glowing" style="width: 100%; max-width: 800px; margin-top: 40px; text-align: left; border: 1px solid var(--border-color); background: rgba(5, 5, 6, 0.6); backdrop-filter: blur(12px);">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid var(--border-color); padding-bottom:12px; margin-bottom:16px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:10px; height:10px; border-radius:50%; background:#ef4444;"></div>
              <div style="width:10px; height:10px; border-radius:50%; background:#f59e0b;"></div>
              <div style="width:10px; height:10px; border-radius:50%; background:#10b981;"></div>
              <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--text-secondary); margin-left:12px;">skillfi-cluster-diagnostics</span>
            </div>
            <span class="badge badge-accent" style="font-size:0.55rem; padding: 2px 6px;">Active Nodes: 24/24</span>
          </div>
          
          <div class="dash-grid-4" style="margin-bottom:16px;">
            <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:4px; padding:12px;">
              <div style="font-size:0.6rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Avg Consistency</div>
              <div style="font-size:1.3rem; font-weight:700; color:white; font-family:var(--font-mono); margin-top:4px;">91.4%</div>
            </div>
            <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:4px; padding:12px;">
              <div style="font-size:0.6rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Compiles Logged</div>
              <div style="font-size:1.3rem; font-weight:700; color:white; font-family:var(--font-mono); margin-top:4px;">14,892</div>
            </div>
            <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:4px; padding:12px;">
              <div style="font-size:0.6rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Active Sandboxes</div>
              <div style="font-size:1.3rem; font-weight:700; color:white; font-family:var(--font-mono); margin-top:4px;">842</div>
            </div>
            <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:4px; padding:12px;">
              <div style="font-size:0.6rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Code Integrity</div>
              <div style="font-size:1.3rem; font-weight:700; color:var(--accent-red); font-family:var(--font-mono); margin-top:4px;">99.2%</div>
            </div>
          </div>
        </div>
      </section>
 
      <!-- Practical Learning Gaps -->
      <section class="landing-section" id="features">
        <div class="section-header">
          <span class="badge">The Practical Challenge</span>
          <h2 class="section-title" style="margin-top:10px;">The Practical Learning Gap</h2>
        </div>
        <div class="features-grid">
          <div class="card" style="border-left: 3px solid var(--accent-red); background:rgba(255,255,255,0.01); padding: 24px;">
            <div style="font-size: 2.2rem; font-weight: 800; color: white; font-family: var(--font-mono); margin-bottom: 8px;">84%</div>
            <strong style="margin-bottom:8px; font-size:0.95rem; display:block; color:white;">Diagnostic Blindspot</strong>
            <p style="font-size:0.8rem; color:var(--text-secondary); line-height: 1.5;">Traditional programming assignments hide telemetry. Instructors only see the final code, leaving them blind to student struggle cycles and compile iteration blocks.</p>
          </div>
          <div class="card" style="border-left: 3px solid var(--accent-red); background:rgba(255,255,255,0.01); padding: 24px;">
            <div style="font-size: 2.2rem; font-weight: 800; color: white; font-family: var(--font-mono); margin-bottom: 8px;">12%</div>
            <strong style="margin-bottom:8px; font-size:0.95rem; display:block; color:white;">Low Practical Consistency</strong>
            <p style="font-size:0.8rem; color:var(--text-secondary); line-height: 1.5;">Students average fewer than 3 hours of active keyboard coding per week, resulting in a failure to build muscle memory for core syntax and basic data structures.</p>
          </div>
          <div class="card" style="border-left: 3px solid var(--accent-red); background:rgba(255,255,255,0.01); padding: 24px;">
            <div style="font-size: 2.2rem; font-weight: 800; color: white; font-family: var(--font-mono); margin-bottom: 8px;">72%</div>
            <strong style="margin-bottom:8px; font-size:0.95rem; display:block; color:white;">Placement Readiness Index</strong>
            <p style="font-size:0.8rem; color:var(--text-secondary); line-height: 1.5;">Engineering graduates struggle with live whiteboard execution. A secure placement score index based on verified learning histories bridges this validation gap.</p>
          </div>
        </div>
      </section>
 
      <!-- Product Ecosystem (Dual Perspectives) -->
      <section class="landing-section">
        <div class="section-header">
          <span class="badge">Platform Ecosystem</span>
          <h2 class="section-title" style="margin-top:10px;">The SkillFi Dual Loop</h2>
        </div>
        <div class="features-grid" style="grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));">
          <!-- Student Perspective -->
          <div class="card" style="padding: 28px; background: rgba(5,5,6,0.3); border: 1px solid var(--border-color); display:flex; flex-direction:column; gap:16px;">
            <div style="background:rgba(225,29,72,0.08); width:40px; height:40px; border-radius:6px; display:flex; align-items:center; justify-content:center;">
              <i data-lucide="terminal" style="width:20px;height:20px;color:var(--accent-red);"></i>
            </div>
            <div>
              <h3 style="font-size:1.1rem; font-weight:700; color:white; margin-bottom:8px;">Student Workspace</h3>
              <p style="font-size:0.85rem; color:var(--text-secondary); line-height: 1.5; margin-bottom:12px;">
                Write and compile code inside a structured sandboxed workspace. Gain guided progress recommendations based on personalized learning velocity, streaking habits, and error reviews without shortcuts.
              </p>
              <ul style="display:flex; flex-direction:column; gap:6px; font-size:0.8rem; color:var(--text-muted); list-style:none; padding:0;">
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--accent-red);"></i> Interactive roadmap & capsules</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--accent-red);"></i> Real-time AI mentor debugger</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--accent-red);"></i> Integrated Practice Arenas</li>
              </ul>
            </div>
          </div>
          
          <!-- Faculty Perspective -->
          <div class="card" style="padding: 28px; background: rgba(5,5,6,0.3); border: 1px solid var(--border-color); display:flex; flex-direction:column; gap:16px;">
            <div style="background:rgba(225,29,72,0.08); width:40px; height:40px; border-radius:6px; display:flex; align-items:center; justify-content:center;">
              <i data-lucide="graduation-cap" style="width:20px;height:20px;color:var(--accent-red);"></i>
            </div>
            <div>
              <h3 style="font-size:1.1rem; font-weight:700; color:white; margin-bottom:8px;">Faculty Control Room</h3>
              <p style="font-size:0.85rem; color:var(--text-secondary); line-height: 1.5; margin-bottom:12px;">
                Design structured curriculum assignments, monitor classroom code runs, view automated student-level diagnostics, and get alerts for students stuck in error slope loops.
              </p>
              <ul style="display:flex; flex-direction:column; gap:6px; font-size:0.8rem; color:var(--text-muted); list-style:none; padding:0;">
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--accent-red);"></i> Custom assignment builder</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--accent-red);"></i> Code integrity & copy-paste logs</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--accent-red);"></i> Telemetry-driven student profiles</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
 
      <!-- Animated Metrics Section -->
      <section class="landing-section">
        <div class="section-header">
          <span class="badge">Platform Vitals</span>
          <h2 class="section-title" style="margin-top:10px;">Platform Adoption Metrics</h2>
        </div>
        <div class="dash-grid-4">
          <div class="card" style="text-align:center; padding: 20px;">
            <div style="font-size:0.65rem; color:var(--text-secondary); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px;">Coding Hours Logged</div>
            <div class="card-value" style="color:white; font-family:var(--font-mono); font-size:2rem;" id="metric-hours">4,820</div>
            <div style="font-size:0.6rem; color:var(--text-muted); margin-top:4px;">Active compile sessions</div>
          </div>
          <div class="card" style="text-align:center; padding: 20px;">
            <div style="font-size:0.65rem; color:var(--text-secondary); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px;">Assignments Completed</div>
            <div class="card-value" style="color:white; font-family:var(--font-mono); font-size:2rem;" id="metric-completed">1,842</div>
            <div style="font-size:0.6rem; color:var(--text-muted); margin-top:4px;">Auto-graded compiler runs</div>
          </div>
          <div class="card" style="text-align:center; padding: 20px;">
            <div style="font-size:0.65rem; color:var(--text-secondary); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px;">Active Users</div>
            <div class="card-value" style="color:white; font-family:var(--font-mono); font-size:2rem;" id="metric-students">912</div>
            <div style="font-size:0.6rem; color:var(--text-muted); margin-top:4px;">Students matching streaks</div>
          </div>
          <div class="card" style="text-align:center; padding: 20px;">
            <div style="font-size:0.65rem; color:var(--text-secondary); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px;">Skill Growth Index</div>
            <div class="card-value" style="color:var(--accent-red); font-family:var(--font-mono); font-size:2rem;" id="metric-growth">+38.4%</div>
            <div style="font-size:0.6rem; color:var(--text-muted); margin-top:4px;">Classroom mastery gains</div>
          </div>
        </div>
      </section>
 
      <!-- Pricing Section -->
      <section class="landing-section" id="pricing">
        <div class="section-header">
          <span class="badge">Pricing plans</span>
          <h2 class="section-title" style="margin-top:10px;">Transparent Academic Models</h2>
        </div>
        <div class="pricing-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); max-width: 760px; margin: 0 auto;">
          <!-- Institution Pilot Plan -->
          <div class="card pricing-card premium" style="padding:28px; background: rgba(5,5,6,0.3); border:1px solid var(--accent-red);">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--accent-red); text-transform:uppercase; margin-bottom:8px; letter-spacing: 0.05em;">Institution Pilot</div>
              <div style="display:flex; align-items:baseline; gap:4px; margin-bottom:16px;">
                <span style="font-size:2.2rem; font-weight:800; color:white; font-family:var(--font-mono)">$4</span>
                <span style="color:var(--text-muted); font-size:0.8rem;">/ student / mo</span>
              </div>
              <p style="font-size:0.8rem; margin-bottom:20px; color:var(--text-secondary); line-height: 1.5;">Deploy SkillFi within an academic department or cohort. Full access to sandbox compilers, custom rosters, and classroom analytics dashboards.</p>
              <ul style="display:flex; flex-direction:column; gap:8px; font-size:0.78rem; color:var(--text-secondary); list-style:none; padding:0; margin-bottom:24px;">
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:13px; height:13px; color:var(--accent-red);"></i> Proctored Mode integrity tracking</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:13px; height:13px; color:var(--accent-red);"></i> Full classroom analytics & telemetry</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:13px; height:13px; color:var(--accent-red);"></i> Interactive student skill signatures</li>
              </ul>
            </div>
            <button class="btn btn-accent w-full" id="btn-pricing-pilot">Initialize Cohort Pilot</button>
          </div>
 
          <!-- Student Support Model -->
          <div class="card pricing-card" style="padding:28px; background: rgba(5,5,6,0.3); border:1px solid var(--border-color);">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-secondary); text-transform:uppercase; margin-bottom:8px; letter-spacing: 0.05em;">Student Self-Paced</div>
              <div style="display:flex; align-items:baseline; gap:4px; margin-bottom:16px;">
                <span style="font-size:2.2rem; font-weight:800; color:white; font-family:var(--font-mono)">$0</span>
                <span style="color:var(--text-muted); font-size:0.8rem;">/ month</span>
              </div>
              <p style="font-size:0.8rem; margin-bottom:20px; color:var(--text-secondary); line-height: 1.5;">Free access for students using self-paced compilers to complete homework tasks, match streak routines, and solve practice problems.</p>
              <ul style="display:flex; flex-direction:column; gap:8px; font-size:0.78rem; color:var(--text-secondary); list-style:none; padding:0; margin-bottom:24px;">
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:13px; height:13px; color:var(--accent-red);"></i> Standard coding sandbox compiler</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:13px; height:13px; color:var(--accent-red);"></i> Weekly Consistency Score summaries</li>
                <li style="display:flex; align-items:center; gap:8px;"><i data-lucide="check" style="width:13px; height:13px; color:var(--accent-red);"></i> Base AI debugging assistant hints</li>
              </ul>
            </div>
            <button class="btn btn-secondary w-full" id="btn-pricing-student">Self-Paced Registration</button>
          </div>
        </div>
      </section>
 
      <!-- Footer -->
      <footer style="background:rgba(4,4,5,0.9); border-top:1px solid var(--border-color); padding:40px 24px; font-size:0.78rem; color:var(--text-secondary);">
        <div style="max-width:1100px; margin:0 auto; display:flex; justify-content:between; align-items:center; flex-wrap:wrap; gap:24px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div class="logo-icon"></div>
            <span style="font-weight:700; color:white;">SkillFi.</span>
            <span>© 2026 SkillFi Learning. Pilot Version 1.0</span>
          </div>
          <div style="display:flex; gap:24px; margin-left:auto;">
            <a style="color:var(--text-secondary); text-decoration:none; cursor:pointer;" class="footer-btn">About</a>
            <a style="color:var(--text-secondary); text-decoration:none; cursor:pointer;" class="footer-btn">Contact</a>
            <a style="color:var(--text-secondary); text-decoration:none; cursor:pointer;" class="footer-btn">Privacy</a>
            <a style="color:var(--text-secondary); text-decoration:none; cursor:pointer;" class="footer-btn">Terms</a>
            <a href="https://linkedin.com" target="_blank" style="color:var(--text-secondary); text-decoration:none; display:flex; align-items:center; gap:4px;">
              <i data-lucide="linkedin" style="width:14px;height:14px;"></i> LinkedIn
            </a>
          </div>
        </div>
      </footer>
    `;
  },
 
  bindEvents(router) {
    document.getElementById('btn-hero-student')?.addEventListener('click', () => {
      router.navigateTo('/login');
    });
 
    document.getElementById('btn-hero-faculty')?.addEventListener('click', () => {
      router.navigateTo('/login');
    });
 
    document.getElementById('btn-pricing-pilot')?.addEventListener('click', () => {
      router.navigateTo('/signup');
    });
 
    document.getElementById('btn-pricing-student')?.addEventListener('click', () => {
      router.navigateTo('/signup');
    });
 
    document.querySelectorAll('.footer-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        alert(`${e.target.textContent} policy documentation matches FERPA, GDPR, and academic safety frameworks.`);
      });
    });
 
    // Animate metrics counter values
    this.animateMetrics();
 
    if (window.lucide) {
      window.lucide.createIcons();
    }
  },
 
  animateMetrics() {
    const hoursEl = document.getElementById('metric-hours');
    const compEl = document.getElementById('metric-completed');
    const studEl = document.getElementById('metric-students');
 
    const animateValue = (el, start, end, duration, prefix = '', suffix = '') => {
      if (!el) return;
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        el.innerHTML = prefix + Math.floor(progress * (end - start) + start).toLocaleString() + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };
 
    setTimeout(() => {
      animateValue(hoursEl, 1000, 4829, 1500, '', ' hrs');
      animateValue(compEl, 200, 1848, 1500);
      animateValue(studEl, 100, 912, 1500);
    }, 100);
  }
};
 
window.LandingView = LandingView;
