let params = new URLSearchParams(location.search);
let id = params.get("id");

let course = courses.find(c => c.id == id);

document.getElementById("courseTitle").textContent = course.title;

let lessonList = document.getElementById("lessonList");

course.lessons.forEach((lesson, index) => {
    let li = document.createElement("li");
    li.innerHTML = `<a href="#" onclick="play(${index})">${lesson}</a>`;
    lessonList.appendChild(li);
});

function play(i) {
    document.getElementById("videoSource").src = course.video;
    document.getElementById("videoPlayer").load();
    document.getElementById("videoPlayer").play();
}
