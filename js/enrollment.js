// ================================
// TCC ENROLLMENT – ENROLLMENT JS
// ================================

let currentStep = 1;
let selectedSubjects = [];

// Navigate between steps
function nextStep(step) {
  if (step === 3) {
    buildReview();
  }
  if (step === 4) {
    document.getElementById('submitTime').textContent = new Date().toLocaleString('en-PH', {
      month: 'long', day: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  // Hide current, show next
  document.getElementById('step' + currentStep).classList.add('hidden');
  document.getElementById('step' + step).classList.remove('hidden');

  // Update indicators
  document.querySelectorAll('.step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 < step) s.classList.add('done');
    if (i + 1 === step) s.classList.add('active');
  });

  // Update step num icons for done steps
  document.querySelectorAll('.step').forEach((s, i) => {
    const numEl = s.querySelector('.step-num');
    if (numEl) {
      if (i + 1 < step) numEl.textContent = '✓';
      else numEl.textContent = i + 1;
    }
  });

  currentStep = step;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update unit count
function updateUnits() {
  const checks = document.querySelectorAll('.subject-check:checked');
  let total = 0;
  selectedSubjects = [];

  checks.forEach(cb => {
    total += parseInt(cb.value);
    const row = cb.closest('tr');
    selectedSubjects.push({
      code: row.cells[1].textContent,
      title: row.cells[2].textContent,
      units: row.cells[3].textContent,
      instructor: row.cells[4].textContent,
      schedule: row.cells[5].textContent
    });
  });

  const counter = document.getElementById('unitCount');
  if (counter) {
    counter.textContent = total;
    counter.style.color = total > 25 ? 'var(--danger)' : total > 0 ? 'var(--success)' : 'var(--text-muted)';
  }
}

// Filter subjects
function filterSubjects() {
  const search = (document.getElementById('subjectSearch')?.value || '').toLowerCase();
  const dept = document.getElementById('deptFilter')?.value || '';
  const rows = document.querySelectorAll('#subjectsTable tbody tr');

  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const rowDept = row.dataset.dept || '';
    const matchSearch = !search || text.includes(search);
    const matchDept = !dept || rowDept === dept;
    row.style.display = (matchSearch && matchDept) ? '' : 'none';
  });
}

// Build review table
function buildReview() {
  const container = document.getElementById('reviewContent');
  if (!container) return;

  if (selectedSubjects.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:2rem;">No subjects selected. Please go back and select subjects.</p>';
    return;
  }

  let totalUnits = selectedSubjects.reduce((s, sub) => s + parseInt(sub.units), 0);

  let html = `
    <div style="background:#f0f4f8; border-radius:8px; padding:1rem; margin-bottom:1rem;">
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:1rem; font-size:0.88rem;">
        <div><div style="color:var(--text-muted); font-size:0.75rem; text-transform:uppercase; font-weight:600;">Student</div><strong>Juan B. dela Cruz</strong></div>
        <div><div style="color:var(--text-muted); font-size:0.75rem; text-transform:uppercase; font-weight:600;">Program</div><strong>BS Computer Science</strong></div>
        <div><div style="color:var(--text-muted); font-size:0.75rem; text-transform:uppercase; font-weight:600;">Total Units</div><strong>${totalUnits}</strong></div>
      </div>
    </div>
    <table class="mini-table">
      <thead><tr><th>Code</th><th>Subject</th><th>Units</th><th>Instructor</th><th>Schedule</th></tr></thead>
      <tbody>
  `;

  selectedSubjects.forEach(sub => {
    html += `<tr>
      <td>${sub.code}</td>
      <td>${sub.title}</td>
      <td>${sub.units}</td>
      <td>${sub.instructor}</td>
      <td>${sub.schedule}</td>
    </tr>`;
  });

  html += `</tbody></table>
    <div style="margin-top:1rem; padding:0.8rem; background:#fff3cd; border-radius:8px; font-size:0.85rem; color:#7c4a00;">
      ⚠️ Please review carefully. Once confirmed, changes may require dean's approval.
    </div>
  `;

  container.innerHTML = html;
}
