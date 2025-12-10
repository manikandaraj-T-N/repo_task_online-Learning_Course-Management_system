// Read saved course data
let course = JSON.parse(localStorage.getItem("selectedCourse"));

if (course) {
    document.getElementById("courseTitle").textContent = course.title;
    document.getElementById("courseInstructor").textContent = "Instructor: " + course.instructor;
    document.getElementById("courseCategory").textContent = "Category: " + course.category;
    document.getElementById("coursePrice").textContent = "Price: ₹" + course.price;
    document.getElementById("courseDescription").textContent = course.description;
    document.getElementById("courseImage").src = course.image;

    // Load modules
    let moduleList = document.getElementById("courseModules");
    course.modules.forEach(m => {
        let li = document.createElement("li");
        li.textContent = m;
        moduleList.appendChild(li);
    });
}
