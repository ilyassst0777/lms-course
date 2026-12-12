const API = '/items';

const form = document.getElementById('course-form');
const formTitle = document.getElementById('form-title');
const idInput = document.getElementById('course-id');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const creditsInput = document.getElementById('credits');
const instructorInput = document.getElementById('instructor');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const messageEl = document.getElementById('message');
const tbody = document.getElementById('courses-body');
const emptyEl = document.getElementById('empty');

function showMessage(text, isError) {
  messageEl.textContent = text;
  messageEl.className = isError ? 'error' : 'ok';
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

function makeCell(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

function renderCourses(courses) {
  tbody.innerHTML = '';
  emptyEl.classList.toggle('hidden', courses.length > 0);

  courses.forEach(function (course) {
    const tr = document.createElement('tr');
    tr.appendChild(makeCell(course.title));
    tr.appendChild(makeCell(course.description || ''));
    tr.appendChild(makeCell(course.credits));
    tr.appendChild(makeCell(course.instructor || ''));

    const actions = document.createElement('td');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', function () { startEdit(course); });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'danger';
    deleteBtn.addEventListener('click', function () { deleteCourse(course); });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    tr.appendChild(actions);
    tbody.appendChild(tr);
  });
}

async function loadCourses() {
  try {
    const response = await fetch(API);
    const courses = await response.json();
    renderCourses(courses);
  } catch (e) {
    showMessage('Cannot load courses: ' + e.message, true);
  }
}

async function deleteCourse(course) {
  if (!confirm('Delete course "' + course.title + '"?')) {
    return;
  }
  try {
    const response = await fetch(API + '/' + course.id, { method: 'DELETE' });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Delete failed');
    }
    showMessage('Course deleted', false);
    loadCourses();
  } catch (e) {
    showMessage(e.message, true);
  }
}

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
    showMessage(editingId ? 'Course updated' : 'Course added', false);
    resetForm();
    loadCourses();
  } catch (e) {
    showMessage(e.message, true);
  }
});

cancelBtn.addEventListener('click', function () {
  resetForm();
  showMessage('', false);
});

loadCourses();