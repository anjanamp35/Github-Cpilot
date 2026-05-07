const courses = [
  {
    title: 'Modern Art History',
    code: 'ART 314',
    students: 26,
    status: 'Open',
    progress: 'Syllabus complete',
  },
  {
    title: 'Data Structures',
    code: 'CS 210',
    students: 48,
    status: 'In session',
    progress: 'Project 1 grading',
  },
  {
    title: 'Quantum Mechanics',
    code: 'PHYS 410',
    students: 32,
    status: 'Open',
    progress: 'Lab schedule posted',
  },
  {
    title: 'Educational Psychology',
    code: 'PSY 201',
    students: 22,
    status: 'Closed',
    progress: 'Final review available',
  },
];

const schedule = [
  { time: '09:30 AM', className: 'Office hours', location: 'Room 214' },
  { time: '11:00 AM', className: 'Data Structures', location: 'Lecture Hall B' },
  { time: '01:30 PM', className: 'Quantum Mechanics Lab', location: 'Physics Lab 2' },
  { time: '03:15 PM', className: 'Faculty meeting', location: 'Conference Room' },
];

const announcements = [
  {
    title: 'Reminder: grading deadline',
    message: 'Submit midterm grades by Friday before 5 PM.',
  },
  {
    title: 'Guest lecture published',
    message: 'Dr. Nguyen will join Modern Art History next Tuesday.',
  },
  {
    title: 'New discussion board',
    message: 'Please review the syllabus and open the discussion forum.',
  },
];

const courseCountEl = document.getElementById('courseCount');
const studentCountEl = document.getElementById('studentCount');
const assignmentCountEl = document.getElementById('assignmentCount');
const messageCountEl = document.getElementById('messageCount');
const courseListEl = document.getElementById('courseList');
const scheduleListEl = document.getElementById('scheduleList');
const announcementFeedEl = document.getElementById('announcementFeed');
const searchCoursesEl = document.getElementById('searchCourses');
const themeToggleEl = document.getElementById('themeToggle');

function renderSummary() {
  courseCountEl.textContent = courses.length;
  studentCountEl.textContent = courses.reduce((sum, course) => sum + course.students, 0);
  assignmentCountEl.textContent = 7;
  messageCountEl.textContent = 14;
}

function createCourseCard(course) {
  const card = document.createElement('div');
  card.className = 'course-card';
  card.innerHTML = `
    <div class="course-info">
      <span class="badge">${course.status}</span>
      <h4>${course.title}</h4>
      <p>${course.code} • ${course.students} students</p>
    </div>
    <div class="course-meta">
      <p>${course.progress}</p>
    </div>
  `;
  return card;
}

function renderCourses(filter = '') {
  courseListEl.innerHTML = '';
  const normalizedFilter = filter.toLowerCase().trim();
  const filtered = courses.filter(course => {
    return (
      course.title.toLowerCase().includes(normalizedFilter) ||
      course.code.toLowerCase().includes(normalizedFilter) ||
      course.status.toLowerCase().includes(normalizedFilter)
    );
  });

  if (filtered.length === 0) {
    courseListEl.innerHTML = '<p class="no-results">No courses found.</p>';
    return;
  }

  filtered.forEach(course => {
    courseListEl.appendChild(createCourseCard(course));
  });
}

function renderSchedule() {
  scheduleListEl.innerHTML = '';
  schedule.forEach(item => {
    const li = document.createElement('li');
    li.className = 'schedule-item';
    li.innerHTML = `
      <time>${item.time}</time>
      <strong>${item.className}</strong>
      <p>${item.location}</p>
    `;
    scheduleListEl.appendChild(li);
  });
}

function renderAnnouncements() {
  announcementFeedEl.innerHTML = '';
  announcements.forEach(item => {
    const card = document.createElement('div');
    card.className = 'announcement-item';
    card.innerHTML = `
      <h4>${item.title}</h4>
      <p>${item.message}</p>
    `;
    announcementFeedEl.appendChild(card);
  });
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggleEl.textContent = isDark ? 'Light mode' : 'Toggle Dark';
}

searchCoursesEl.addEventListener('input', event => {
  renderCourses(event.target.value);
});

themeToggleEl.addEventListener('click', toggleTheme);

renderSummary();
renderCourses();
renderSchedule();
renderAnnouncements();
