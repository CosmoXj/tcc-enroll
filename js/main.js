// ================================
// TCC ENROLLMENT – MAIN JS
// ================================

// Toggle sidebar on mobile
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('open');
}

// Toggle password visibility on login
function togglePassword() {
  const pwInput = document.querySelector('input[type="password"]');
  if (!pwInput) return;
  pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
}

// Login form handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('studentId').value.trim();
    const pw = document.getElementById('password').value;
    if (id && pw) {
      window.location.href = 'dashboard.html';
    }
  });
}

// Set current time for confirmation
const submitTimeEl = document.getElementById('submitTime');
if (submitTimeEl) {
  submitTimeEl.textContent = new Date().toLocaleString('en-PH', {
    month: 'long', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

// Close sidebar when clicking outside
document.addEventListener('click', function(e) {
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.querySelector('.menu-toggle');
  if (sidebar && sidebar.classList.contains('open')) {
    if (!sidebar.contains(e.target) && menuToggle && !menuToggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  }
});

// Handle broken images – show placeholder background
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    this.style.background = '#1a3a5c';
    this.style.opacity = '0.3';
  });
});

// Animate stat cards on load
window.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.stat-card, .dash-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(16px)';
    card.style.transition = `opacity 0.4s ease ${i * 0.07}s, transform 0.4s ease ${i * 0.07}s`;
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 50);
  });
});
