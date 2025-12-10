// SAMPLE COURSE DATA (normally from API)
const courses = [
    {
        id: 1,
        title: "Fullstack Web Development",
        category: "Web Development",
        price: 499,
        instructor: "Arun Kumar",
        img: "assets/img/course1.jpg",
        desc: "Learn HTML, CSS, JS & backend"
    },
    {
        id: 2,
        title: "Java Programming Mastery",
        category: "Programming",
        price: 299,
        instructor: "Priya S",
        img: "assets/img/course2.jpg",
        desc: "OOP, Collections, Projects"
    },
    {
        id: 3,
        title: "Python for Data Science",
        category: "Data Science",
        price: 599,
        instructor: "Raghav",
        img: "assets/img/course3.jpg",
        desc: "Pandas, NumPy, ML basics"
    },
    {
        id: 4,
        title: "React Frontend Development",
        category: "Web Development",
        price: 399,
        instructor: "Shalini",
        img: "assets/img/course4.jpg",
        desc: "Components, Hooks, API"
    }
];

// =====================================================
// DISPLAY COURSES (using DOM methods, not innerHTML +=)
// =====================================================
function loadCourses(list) {
    const grid = document.getElementById("courseGrid");
    grid.innerHTML = "";

    if (list.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'no-results';
        empty.textContent = 'No courses found. Try adjusting your search or filter.';
        grid.appendChild(empty);
        return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.role = 'button';
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `${course.title} by ${course.instructor}`);
        card.innerHTML = `
            <img src="${course.img}" alt="${course.title}">
            <h3>${course.title}</h3>
            <p>${course.desc}</p>
            <p><b>₹${course.price.toLocaleString('en-IN')}</b></p>
            <p>👨‍🏫 ${course.instructor}</p>
        `;
        card.addEventListener('click', () => openCourse(course.id));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openCourse(course.id);
            }
        });
        fragment.appendChild(card);
    });
    grid.appendChild(fragment);
}

loadCourses(courses);

// =====================================================
// SEARCH + FILTER (combined logic)
// =====================================================
function applyFilters() {
    const searchText = document.getElementById('searchBox').value.toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter').value;

    let filtered = courses.filter(c => {
        const matchesSearch = c.title.toLowerCase().includes(searchText) ||
                             c.desc.toLowerCase().includes(searchText) ||
                             c.instructor.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    loadCourses(filtered);
}

document.getElementById('searchBox').addEventListener('input', applyFilters);
document.getElementById('categoryFilter').addEventListener('change', applyFilters);

// =====================================================
// OPEN COURSE DETAILS PAGE
// =====================================================
function openCourse(id) {
    if (!id) {
        console.warn('Invalid course ID');
        return;
    }
    localStorage.setItem('selectedCourse', String(id));
    location.href = 'course-details.html';
}
