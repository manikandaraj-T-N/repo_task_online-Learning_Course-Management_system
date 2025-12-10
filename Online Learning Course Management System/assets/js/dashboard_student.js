// =====================================================
// AUTHENTICATE USER
// =====================================================
const _userJson = localStorage.getItem("activeUser");
if (!_userJson) {
    location.href = 'login.html';
} else {
    try {
        const user = JSON.parse(_userJson);
        if (!user || !user.name) throw new Error('Invalid user');
        document.getElementById("studentName").textContent = user.name;
    } catch (e) {
        localStorage.removeItem('activeUser');
        location.href = 'login.html';
    }
}

// =====================================================
// SIDEBAR TOGGLE (Mobile)
// =====================================================
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.sidebar') && !e.target.closest('.menu-toggle')) {
        sidebar.classList.remove('open');
    }
});

// =====================================================
// DUMMY DATA
// =====================================================
let courses = [
    { title: "Full Stack Web Development", progress: 80 },
    { title: "Java Programming Masterclass", progress: 45 },
    { title: "Data Structures & Algorithms", progress: 60 }
];

let classes = [
    { course: "Java Programming", date: "Feb 20, 2025", time: "10:00 AM" },
    { course: "Full Stack Development", date: "Feb 22, 2025", time: "2:00 PM" }
];

// =====================================================
// LOAD COURSES (using DocumentFragment)
// =====================================================
function loadCourses() {
    const courseList = document.getElementById("courseList");
    courseList.innerHTML = "";

    if (courses.length === 0) {
        courseList.innerHTML = '<div class="empty-state">No enrolled courses yet.</div>';
        return;
    }

    const fragment = document.createDocumentFragment();
    courses.forEach(c => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <h4>${c.title}</h4>
            <p>Progress: <strong>${c.progress}%</strong></p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${c.progress}%"></div>
            </div>
        `;
        fragment.appendChild(card);
    });
    courseList.appendChild(fragment);
}

// =====================================================
// LOAD CLASSES (using DocumentFragment)
// =====================================================
function loadClasses() {
    const classList = document.getElementById("classList");
    classList.innerHTML = "";

    if (classes.length === 0) {
        classList.innerHTML = '<div class="empty-state">No upcoming classes.</div>';
        return;
    }

    const fragment = document.createDocumentFragment();
    classes.forEach(c => {
        const card = document.createElement('div');
        card.className = 'class-card';
        card.innerHTML = `
            <h4>${c.course}</h4>
            <p>Date: <span>${c.date}</span></p>
            <p>Time: <span>${c.time}</span></p>
        `;
        fragment.appendChild(card);
    });
    classList.appendChild(fragment);
}

// =====================================================
// LOGOUT
// =====================================================
function logout() {
    localStorage.removeItem('activeUser');
    window.location.href = 'login.html';
}

// =====================================================
// INITIALIZE
// =====================================================
loadCourses();
loadClasses();
