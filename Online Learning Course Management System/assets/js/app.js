let list = document.getElementById("courseList");

courses.forEach(c => {
    let card = document.createElement("div");
    card.className = "course-card";

    card.innerHTML = `
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <p><b>Instructor:</b> ${c.instructor}</p>
      <p><b>Category:</b> ${c.category}</p>
      <a class="btn" href="course-details.html?id=${c.id}">View Details</a>
    `;

    list.appendChild(card);
});
