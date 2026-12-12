// Frontend logic for the Course Manager page.
// It talks to the Node.js REST API (server.js) using fetch().
const API = '/items';

let allCourses = [];

const form = document.getElementById('course-form');
const formTitle = document.getElementById('form-title');
const idInput = document.getElementById('course-id');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const creditsInput = document.getElementById('credits');
const instructorInput = document.getElementById('instructor');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search');
const grid = document.getElementById('courses');
const emptyEl = document.getElementById('empty');
const statCount = document.getElementById('stat-count');
const statCredits = document.getElementById('stat-credits');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(text, isError) {
  toastEl.textContent = text;
  toastEl.className = 'show' + (isError ? ' error' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.className = ''; }, 3000);
}

function resetForm() {
  form.reset();
  idInput.value = '';
  creditsInput.value = 3;
  formTitle.textContent = 'Add new course';
  saveBtn.textContent = 'Add course';
  cancelBtn.classList.add('hidden');
}

function startEdit(course) {
  idInput.value = course.id;
  titleInput.value = course.title;
  descriptionInput.value = course.description || '';
  creditsInput.value = course.credits;
  instructorInput.value = course.instructor || '';
  formTitle.textContent = 'Edit course';
  saveBtn.textContent = 'Save changes';
  cancelBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function makeButton(text, className, onClick) {
  const btn = document.createElement('button');
  btn.textContent = text;
  btn.className = 'btn small ' + className;
  btn.addEventListener('click', onClick);
  return btn;
}

function makeCard(course) {
  const card = document.createElement('div');
  card.className = 'card';

  const top = document.createElement('div');
  top.className = 'card-top';

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = course.title.trim().charAt(0).toUpperCase();

  const credits = document.createElement('span');
  credits.className = 'credits';
  credits.textContent = course.credits + ' credits';

  top.appendChild(avatar);
  top.appendChild(credits);

  const title = document.createElement('h3');
  title.textContent = course.title;

  const desc = document.createElement('p');
  desc.className = 'desc';
  desc.textContent = course.description || 'No description';

  const instructor = document.createElement('div');
  instructor.className = 'instructor';
  instructor.textContent = 'Instructor: ' + (course.instructor || 'not assigned');

  const actions = document.createElement('div');
  actions.className = 'card-actions';
  actions.appendChild(makeButton('Edit', 'ghost', function () { startEdit(course); }));
  actions.appendChild(makeButton('Delete', 'danger', function () { deleteCourse(course); }));

  card.appendChild(top);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(instructor);
  card.appendChild(actions);
  return card;
}

function renderStats() {
  statCount.textContent = allCourses.length;
  statCredits.textContent = allCourses.reduce(function (sum, c) { return sum + c.credits; }, 0);
}

function renderCourses() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = allCourses.filter(function (c) {
    return c.title.toLowerCase().includes(query) ||
           (c.instructor || '').toLowerCase().includes(query);
  });

  grid.innerHTML = '';
  visible.forEach(function (course) { grid.appendChild(makeCard(course)); });
  emptyEl.classList.toggle('hidden', visible.length > 0);
  renderStats();
}

// ===== READ: GET /items =====
async function loadCourses() {
  try {
    const response = await fetch(API);
    if (!response.ok) {
      throw new Error('Server error (HTTP ' + response.status + ')');
    }
    allCourses = await response.json();
    renderCourses();
  } catch (e) {
    showToast('Cannot load courses: ' + e.message, true);
  }
}

// ===== DELETE: DELETE /items/:id =====
async function deleteCourse(course) {
  if (!confirm('Delete course "' + course.title + '"?')) {
    return;
  }
  try {
    const response = await fetch(API + '/' + course.id, { method: 'DELETE' });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Delete failed');
    }
    showToast('Course deleted (HTTP ' + response.status + ')', false);
    loadCourses();
  } catch (e) {
    showToast(e.message, true);
  }
}

// ===== CREATE: POST /items   and   UPDATE: PUT /items/:id =====
form.addEventListener('submit', async function (event) {
  event.preventDefault();

  const payload = {
    title: titleInput.value,
    description: descriptionInput.value,
    credits: Number(creditsInput.value),
    instructor: instructorInput.value
  };

  const editingId = idInput.value;
  const url = editingId ? API + '/' + editingId : API;
  const method = editingId ? 'PUT' : 'POST';

  try {
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Save failed');
    }
    showToast((editingId ? 'Course updated' : 'Course added') + ' (HTTP ' + response.status + ')', false);
    resetForm();
    loadCourses();
  } catch (e) {
    showToast(e.message, true);
  }
});

cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', renderCourses);

loadCourses();