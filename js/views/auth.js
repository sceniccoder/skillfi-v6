// Skillfi Authentication Component - Split-Screen V1 Pilot

const AuthView = {
  render(mode = 'login', defaultRole = 'student') {
    const isLogin = mode === 'login';
    
    return `
      <div class="animate-fade-in" style="display:flex; min-height: calc(100vh - var(--header-height)); width: 100%;">
        
        <!-- Left Column: SkillFi Branding & Visual Storytelling -->
        <div style="flex:1; background:linear-gradient(135deg, #050505 0%, #0c0204 100%); border-right:1px solid var(--border-color); display:flex; flex-direction:column; justify-content:center; padding:48px; position:relative; overflow:hidden;" class="auth-branding-col">
          <!-- Background glow leak -->
          <div style="position:absolute; top:-10%; left:-10%; width:60%; height:60%; border-radius:50%; background:radial-gradient(circle, rgba(225,29,72,0.06) 0%, transparent 70%); filter:blur(40px); z-index:0; pointer-events:none;"></div>
          
          <div style="position:relative; z-index:1; max-width:480px; margin:0 auto;">
            <div style="display:flex; align-items:center; gap:12px; margin-bottom:24px;">
              <div class="logo-icon"></div>
              <span style="font-weight:800; font-size:1.5rem; letter-spacing:-0.5px; color:white;">SkillFi.</span>
            </div>
            
            <h2 style="font-size:2rem; font-weight:800; line-height:1.25; margin-bottom:16px; color:white;">
              Verify Practical Intelligence.<br>
              Accelerate Student Placement.
            </h2>
            <p style="color:var(--text-secondary); margin-bottom:32px; font-size:0.95rem;">
              Deploying a standardized operating system for academic engineering courses to record key-stroke telemetry, track routine consistency, and construct secure capability vectors.
            </p>

            <div style="display:flex; flex-direction:column; gap:16px;">
              <div style="display:flex; gap:12px; align-items:flex-start;">
                <i data-lucide="shield-check" style="color:var(--accent-red); margin-top:2px;"></i>
                <div>
                  <strong style="color:white; font-size:0.85rem; display:block;">Telemetry Integrity Check</strong>
                  <p style="font-size:0.8rem; color:var(--text-secondary);">Practice metrics track compiles, while proctored runs record focus losses to prevent plagiarism.</p>
                </div>
              </div>
              <div style="display:flex; gap:12px; align-items:flex-start;">
                <i data-lucide="flame" style="color:var(--accent-red); margin-top:2px;"></i>
                <div>
                  <strong style="color:white; font-size:0.85rem; display:block;">Consistency Habits</strong>
                  <p style="font-size:0.8rem; color:var(--text-secondary);">Streaks and active hours log student routine behaviors, rewarding deliberate practice.</p>
                </div>
              </div>
              <div style="display:flex; gap:12px; align-items:flex-start;">
                <i data-lucide="award" style="color:var(--accent-red); margin-top:2px;"></i>
                <div>
                  <strong style="color:white; font-size:0.85rem; display:block;">Skill Profile Network</strong>
                  <p style="font-size:0.8rem; color:var(--text-secondary);">Telemetry evaluations feed future recruiter placement readiness rankings securely.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Authentication Card -->
        <div style="flex:1; display:flex; align-items:center; justify-content:center; padding:48px;" class="auth-form-col">
          <div class="card auth-card" style="width: 100%; max-width: 400px; background:transparent; border:none; box-shadow:none;">
            <div class="auth-header" style="text-align:left; margin-bottom:24px;">
              <h2 style="font-size:1.5rem; font-weight:700;">${isLogin ? 'Sign in to platform' : 'Setup pilot profile'}</h2>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:4px;">
                ${isLogin ? 'Select your dashboard profile seat access.' : 'Provide verification details to initialize seat.'}
              </p>
            </div>

            <!-- Role Toggle Tabs -->
            <div class="role-tabs" id="auth-role-tabs">
              <button class="role-tab ${defaultRole === 'student' ? 'active' : ''}" data-role="student">Student</button>
              <button class="role-tab ${defaultRole === 'teacher' ? 'active' : ''}" data-role="teacher">Faculty</button>
            </div>

            <form id="auth-form">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" id="auth-name" class="form-input" placeholder="e.g. Alex Mercer" required value="${isLogin ? 'Alex Mercer' : ''}">
              </div>

              <!-- Role-Specific Fields Container -->
              <div id="role-fields">
                <!-- Rendered dynamically by script -->
              </div>

              <button type="submit" class="btn btn-accent" style="width: 100%; margin-top: 16px; padding: 10px;">
                ${isLogin ? 'Enter Portal Workspace' : 'Initialize Seat Profile'}
              </button>
            </form>

            <div class="auth-footer" style="text-align:left; margin-top:24px; border-top:1px solid var(--border-color); padding-top:16px;">
              <span>${isLogin ? "Need a pilot account?" : 'Already initialized?'}</span>
              <a href="#" id="toggle-auth-mode" style="font-weight:600;">${isLogin ? 'Create profile here' : 'Login to dashboard'}</a>
            </div>
          </div>
        </div>

      </div>

      <!-- CSS styles for responsive Split-screen -->
      <style>
        @media (max-width: 768px) {
          .auth-branding-col {
            display: none !important;
          }
        }
      </style>
    `;
  },

  renderRoleFields(role, isLogin) {
    const container = document.getElementById('role-fields');
    if (!container) return;

    let html = '';
    if (role === 'student') {
      if (isLogin) {
        html = `
          <div class="form-group">
            <label class="form-label">Roll Number</label>
            <input type="text" id="auth-roll" class="form-input" placeholder="CS-2023-042" required value="CS-2023-042">
          </div>
        `;
      } else {
        html = `
          <div class="form-group">
            <label class="form-label">Roll Number</label>
            <input type="text" id="auth-roll" class="form-input" placeholder="e.g. CS-2023-042" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Department</label>
              <select id="auth-dept" class="form-select">
                <option value="Computer Science">Computer Science</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Batch</label>
              <input type="text" id="auth-batch" class="form-input" placeholder="e.g. 2026" required>
            </div>
          </div>
        `;
      }
    } else if (role === 'teacher') {
      if (isLogin) {
        html = `
          <div class="form-group">
            <label class="form-label">Faculty ID</label>
            <input type="text" id="auth-faculty" class="form-input" placeholder="FAC-781" required value="FAC-781">
          </div>
        `;
      } else {
        html = `
          <div class="form-group">
            <label class="form-label">Faculty ID</label>
            <input type="text" id="auth-faculty" class="form-input" placeholder="e.g. FAC-781" required>
          </div>
          <div class="form-group">
            <label class="form-label">Department</label>
            <select id="auth-dept" class="form-select">
              <option value="Computer Science">Computer Science</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
            </select>
          </div>
        `;
      }
    }

    container.innerHTML = html;
  },

  bindEvents(router, currentMode = 'login', currentRole = 'student') {
    let mode = currentMode;
    let role = currentRole;

    this.renderRoleFields(role, mode === 'login');

    const tabs = document.querySelectorAll('.role-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        tabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        role = e.target.getAttribute('data-role');
        
        const nameInput = document.getElementById('auth-name');
        if (mode === 'login') {
          if (role === 'student') nameInput.value = 'Alex Mercer';
          else if (role === 'teacher') nameInput.value = 'Dr. Evelyn Carter';
        } else {
          nameInput.value = '';
        }

        this.renderRoleFields(role, mode === 'login');
      });
    });

    document.getElementById('toggle-auth-mode')?.addEventListener('click', (e) => {
      e.preventDefault();
      mode = mode === 'login' ? 'signup' : 'login';
      router.navigateTo(mode === 'login' ? '/login' : '/signup');
    });

    document.getElementById('auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('auth-name').value.trim();
      let department = 'Computer Science';
      let extra = {};

      if (role === 'student') {
        const roll = document.getElementById('auth-roll')?.value || 'CS-2023-001';
        department = document.getElementById('auth-dept')?.value || 'Computer Science';
        const batch = document.getElementById('auth-batch')?.value || '2026';
        extra = { roll, batch };
      } else if (role === 'teacher') {
        const facultyId = document.getElementById('auth-faculty')?.value || 'FAC-100';
        department = document.getElementById('auth-dept')?.value || 'Computer Science';
        extra = { facultyId };
      }

      window.State.login(name, role, department, extra);

      if (role === 'student') {
        router.navigateTo('/student/dashboard');
      } else if (role === 'teacher') {
        router.navigateTo('/teacher/dashboard');
      }
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
};

window.AuthView = AuthView;
