// Skillfi Main Orchestration & SPA Router

class AppRouter {
  constructor() {
    this.routes = {};
    window.addEventListener('hashchange', () => this.handleRoute());
    this.setupCommandPalette();
  }

  // Navigate programmatically
  navigateTo(path) {
    if (path === '/' || path === '') {
      window.location.href = 'index.html';
    } else if (path.startsWith('/login')) {
      window.location.href = 'login.html';
    } else if (path.startsWith('/signup')) {
      window.location.href = 'signup.html';
    } else if (path.startsWith('/student')) {
      const parts = path.split('/');
      const sub = parts[2] || 'dashboard';
      if (window.location.pathname.endsWith('student.html')) {
        window.location.hash = sub;
      } else {
        window.location.href = `student.html#${sub}`;
      }
    } else if (path.startsWith('/teacher')) {
      const parts = path.split('/');
      const sub = parts[2] || 'dashboard';
      if (window.location.pathname.endsWith('teacher.html')) {
        window.location.hash = sub;
      } else {
        window.location.href = `teacher.html#${sub}`;
      }
    } else if (path.startsWith('/admin')) {
      const parts = path.split('/');
      const sub = parts[2] || 'dashboard';
      if (window.location.pathname.endsWith('admin.html')) {
        window.location.hash = sub;
      } else {
        window.location.href = `admin.html#${sub}`;
      }
    } else {
      window.location.href = 'index.html';
    }
  }

  // Handle matching and injection based on current page
  handleRoute() {
    const pathname = window.location.pathname;
    let viewName = 'landing';
    if (pathname.endsWith('student.html')) viewName = 'student';
    else if (pathname.endsWith('teacher.html')) viewName = 'teacher';
    else if (pathname.endsWith('admin.html')) viewName = 'admin';
    else if (pathname.endsWith('login.html')) viewName = 'login';
    else if (pathname.endsWith('signup.html')) viewName = 'signup';
    else if (pathname.endsWith('index.html') || pathname.endsWith('/')) viewName = 'landing';
    
    // Extract subview from hash (e.g. #analytics?id=123)
    let rawHash = window.location.hash.slice(1) || '';
    let subpath = rawHash;
    
    // Separate search query params if present in hash (e.g., #assignment?id=asg-1)
    let queryParams = {};
    const queryIndex = rawHash.indexOf('?');
    if (queryIndex !== -1) {
      const queryString = rawHash.slice(queryIndex + 1);
      subpath = rawHash.slice(0, queryIndex);
      const urlParams = new URLSearchParams(queryString);
      queryParams = Object.fromEntries(urlParams.entries());
    }

    if (!subpath && ['student', 'teacher', 'admin'].includes(viewName)) {
       subpath = 'dashboard';
    }

    console.log(`[Router] Loading View: ${viewName}, Subpath: ${subpath}`, queryParams);

    // Auth access checks
    const currentUser = window.State.getCurrentUser();
    
    // Redirect logic
    if (['student', 'teacher', 'admin'].includes(viewName)) {
      if (!currentUser) {
        console.warn('Unauthorized portal access. Redirecting to login.');
        this.navigateTo('/login');
        return;
      }

      // Role access blocks
      if (viewName === 'student' && currentUser.role !== 'student') {
        this.navigateTo(`/${currentUser.role}/dashboard`);
        return;
      }
      if (viewName === 'teacher' && currentUser.role !== 'teacher') {
        this.navigateTo(`/${currentUser.role}/dashboard`);
        return;
      }
      if (viewName === 'admin' && currentUser.role !== 'admin') {
        this.navigateTo(`/${currentUser.role}/dashboard`);
        return;
      }
    }

    // Paint layout header
    this.renderHeader(currentUser);

    // Inject View component
    const appBody = document.getElementById('app-body');
    if (appBody) {
      if (viewName === 'student') {
        appBody.innerHTML = window.StudentView.render(subpath, queryParams);
        window.StudentView.bindEvents(this, subpath, queryParams);
      } else if (viewName === 'teacher') {
        appBody.innerHTML = window.TeacherView.render(subpath, queryParams);
        window.TeacherView.bindEvents(this, subpath, queryParams);
      } else if (viewName === 'admin') {
        appBody.innerHTML = window.AdminView.render(subpath, queryParams);
        window.AdminView.bindEvents(this, subpath, queryParams);
      } else if (viewName === 'login') {
        appBody.innerHTML = window.AuthView.render('login', 'student');
        window.AuthView.bindEvents(this, 'login', 'student');
      } else if (viewName === 'signup') {
        appBody.innerHTML = window.AuthView.render('signup', 'student');
        window.AuthView.bindEvents(this, 'signup', 'student');
      } else {
        // landing
        appBody.innerHTML = window.LandingView.render();
        window.LandingView.bindEvents(this);
      }
    }

    // Refresh Lucide icon renderings
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Paint top navigation bar depending on user login state
  renderHeader(user) {
    const header = document.getElementById('app-navbar');
    if (!header) return;

    let navLinksHtml = '';
    let actionButtonsHtml = '';

    if (user) {
      // Logged-in header
      navLinksHtml = `
        <a class="nav-link" id="nav-goto-dashboard">Dashboard</a>
      `;
      actionButtonsHtml = `
        <span style="font-size:0.8rem; color:var(--text-secondary); font-family:var(--font-mono); margin-right: 8px;">${user.name}</span>
        <button class="btn btn-secondary btn-sm" id="btn-nav-logout">Logout</button>
      `;
    } else {
      // Logged-out header
      navLinksHtml = `
        <a class="nav-link" id="nav-link-landing">Platform</a>
        <a class="nav-link" href="#features">Features</a>
        <a class="nav-link" href="#pricing">Pricing</a>
      `;
      actionButtonsHtml = `
        <button class="btn btn-secondary btn-sm" id="btn-nav-login">Sign In</button>
        <button class="btn btn-accent btn-sm" id="btn-nav-signup">Request Access</button>
      `;
    }

    header.innerHTML = `
      <div class="logo-container" id="logo-nav-home">
        <div class="logo-icon"></div>
        <span>Skillfi.</span>
      </div>
      <nav class="nav-links">
        ${navLinksHtml}
      </nav>
      <div class="nav-actions">
        ${actionButtonsHtml}
      </div>
    `;

    // Re-bind navbar events
    document.getElementById('logo-nav-home')?.addEventListener('click', () => {
      if (user) {
        this.navigateTo(`/${user.role}/dashboard`);
      } else {
        this.navigateTo('/');
      }
    });

    document.getElementById('nav-link-landing')?.addEventListener('click', () => this.navigateTo('/'));
    document.getElementById('nav-goto-dashboard')?.addEventListener('click', () => this.navigateTo(`/${user.role}/dashboard`));

    document.getElementById('btn-nav-login')?.addEventListener('click', () => this.navigateTo('/login'));
    document.getElementById('btn-nav-signup')?.addEventListener('click', () => this.navigateTo('/signup'));
    document.getElementById('btn-nav-logout')?.addEventListener('click', () => {
      window.State.logout();
      this.navigateTo('/');
    });
  }

  // Orchestrate OS Command Palette HUD
  setupCommandPalette() {
    const overlay = document.createElement('div');
    overlay.className = 'cmd-overlay';
    overlay.id = 'system-cmd-palette';
    overlay.innerHTML = `
      <div class="cmd-box">
        <div class="cmd-input-container">
          <i data-lucide="terminal" style="width:16px;height:16px;color:var(--accent-red)"></i>
          <input type="text" class="cmd-input" id="cmd-palette-input" placeholder="Type a command or route... (e.g. /goto student)">
          <span class="cmd-shortcut">ESC</span>
        </div>
        <div class="cmd-results" id="cmd-palette-results"></div>
        <div class="cmd-footer">
          <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate, <kbd>Enter</kbd> to select</span>
          <span>Skillfi OS v1.0</span>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById('cmd-palette-input');
    const resultsContainer = document.getElementById('cmd-palette-results');
    
    const commands = [
      { name: 'Go to Platform Landing', desc: 'Navigate to public landing', action: () => this.navigateTo('/') },
      { name: 'Go to Student Dashboard', desc: 'Open Student Console', action: () => this.navigateTo('/student/dashboard') },
      { name: 'Go to Student Analytics', desc: 'Open Student Telemetry Metrics', action: () => this.navigateTo('/student/analytics') },
      { name: 'Go to Student AI Assistant', desc: 'Open Academic Copilot', action: () => this.navigateTo('/student/ai-assistant') },
      { name: 'Go to Faculty Dashboard', desc: 'Open Faculty Controls Roster', action: () => this.navigateTo('/teacher/dashboard') },
      { name: 'Go to Faculty Analytics', desc: 'Open Classroom Performance charts', action: () => this.navigateTo('/teacher/analytics') },
      { name: 'Go to Faculty Create Assignment', desc: 'Configure learning sandbox', action: () => this.navigateTo('/teacher/create-assignment') },
      { name: 'Toggle Theme: Dark Vercel', desc: 'Switch accent red color to black primary', action: () => document.body.classList.remove('theme-crimson') },
      { name: 'Toggle Theme: Crimson Blood', desc: 'Switch accent red color to deep crimson', action: () => document.body.classList.add('theme-crimson') },
      { name: 'System Diagnostics: Run health audit', desc: 'Perform cluster telemetry check', action: () => {
        const stats = window.State.state.clusterStats || { cpuLoad: 18, latencyMs: 14, activeSandboxes: 4 };
        alert(`Skillfi Cluster Diagnostics Audit:\n  • Sandbox Containers: ${stats.activeSandboxes} Active (CPU Load: ${stats.cpuLoad}%)\n  • Database Status: Connected & Syncing (localStorage persistence)\n  • Telemetry Logs: ${window.State.state.activityLogs.length} records active\n  • Average Latency: ${stats.latencyMs}ms\n  • Verdict: HEALTHY`);
      }},
      { name: 'System Logs: Clear activity logs', desc: 'Reset logging stack index', action: () => {
        window.State.state.activityLogs = [];
        window.State.save();
        alert('All telemetry activity logs cleared.');
      }},
      { name: 'Database reset to default settings', desc: 'Purge custom local configurations', action: () => {
        window.State.reset();
        window.location.reload();
      }}
    ];

    let selectedIndex = 0;
    let filteredCommands = [...commands];

    const renderResults = () => {
      resultsContainer.innerHTML = filteredCommands.map((cmd, idx) => {
        const selClass = idx === selectedIndex ? 'selected' : '';
        return `
          <div class="cmd-item ${selClass}" data-index="${idx}">
            <div>
              <strong style="color:white;display:block;">${cmd.name}</strong>
              <span style="color:var(--text-muted);font-size:0.7rem;">${cmd.desc}</span>
            </div>
            <span class="cmd-shortcut">Enter</span>
          </div>
        `;
      }).join('');

      document.querySelectorAll('.cmd-item').forEach(item => {
        item.addEventListener('click', (e) => {
          const idx = parseInt(e.currentTarget.getAttribute('data-index'));
          filteredCommands[idx].action();
          togglePalette(false);
        });
      });
    };

    const togglePalette = (show) => {
      if (show) {
        overlay.classList.add('show');
        input.value = '';
        selectedIndex = 0;
        filteredCommands = [...commands];
        renderResults();
        setTimeout(() => input.focus(), 50);
      } else {
        overlay.classList.remove('show');
        input.blur();
      }
    };

    input.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      filteredCommands = commands.filter(cmd => 
        cmd.name.toLowerCase().includes(term) || 
        cmd.desc.toLowerCase().includes(term)
      );
      selectedIndex = 0;
      renderResults();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % filteredCommands.length;
        renderResults();
        resultsContainer.children[selectedIndex]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + filteredCommands.length) % filteredCommands.length;
        renderResults();
        resultsContainer.children[selectedIndex]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          togglePalette(false);
        }
      } else if (e.key === 'Escape') {
        togglePalette(false);
      }
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const isOpen = overlay.classList.contains('show');
        togglePalette(!isOpen);
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        togglePalette(true);
      }
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) togglePalette(false);
    });
  }
}

// Bootstrapper
function initializeApp() {
  const router = new AppRouter();
  window.Router = router;

  // Initial load logic based on MPA architecture
  router.handleRoute();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
