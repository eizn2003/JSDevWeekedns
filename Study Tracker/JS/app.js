document.title = "STracker -- Track your courses";

const logo = document.querySelector(".logo");
logo.addEventListener('click', (e) => {
    window.location.reload();
});

const themes = ["rose", "platinum", "coral", "charcoal", "peach"];
let currentIndex = 0;

const themeBtn = document.querySelector("#theme");

themeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    currentIndex++;
    if (currentIndex >= themes.length) {
        currentIndex = 0;
    };
    const nextTheme = themes[currentIndex];
    document.documentElement.setAttribute("data-theme", nextTheme);
    themeBtn.textContent = `Theme: ${nextTheme.toUpperCase()}`;
    localStorage.setItem("savedTheme", nextTheme);
});


const courseForm = document.getElementById("form");
const lesson = document.getElementById("lesson");
const courseDescription = document.getElementById("description");
const maxDays = document.getElementById("days");

let coursesArray = JSON.parse(localStorage.getItem("active-course")) || [];
let completedArray = JSON.parse(localStorage.getItem("completed-course")) || [];

courseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const courseObject = {
        lessonName: lesson.value,
        desc: courseDescription.value,
        days: maxDays.value,
    }

    coursesArray.push(courseObject);

    displayAllCourses();
    displayScore();

    localStorage.setItem("active-course", JSON.stringify(coursesArray));
    courseForm.reset();
})

function createElements(tagName) {
    let elements = document.createElement(tagName);
    return elements;
}

function addElements(parentConatiner, tagName, times, courseIndex) {
    let i = 0;
    while (i < times) {
        let newElement = createElements(tagName)

        if ((i === 0) && (tagName === 'button')) {
            newElement.classList.add("done");
            newElement.textContent = "✔";

            newElement.dataset.index = courseIndex;
            newElement.addEventListener('click', () => {
                const targetIndex = Number(newElement.dataset.index);
                const finishedCourse = coursesArray[targetIndex];
                completedArray.push(finishedCourse);
                coursesArray.splice(targetIndex, 1);
                localStorage.setItem("completed-course", JSON.stringify(completedArray));
                localStorage.setItem("active-course", JSON.stringify(coursesArray));
                displayAllCourses();
                displayScore();
            });
        } else if ((i === 1) && (tagName === 'button')) {
            newElement.classList.add("delete");
            newElement.textContent = "✘";

            newElement.dataset.index = courseIndex;
            newElement.addEventListener('click', () => {
                const targetIndex = Number(newElement.dataset.index);
                coursesArray.splice(targetIndex, 1);
                localStorage.setItem("active-course", JSON.stringify(coursesArray));
                displayAllCourses();
                displayScore();
            });
        }
        parentConatiner.appendChild(newElement);
        i++;
    }
}

const mainContainer = document.querySelector(".lessons1 > .active");
const doneCourses = document.querySelector(".lessons1 > .completed");

function displayAllCourses() {
    mainContainer.innerHTML = '<h4>Active Courses</h4>';
    doneCourses.innerHTML = '<h4>Completed Courses</h4>';

    coursesArray.forEach((course, index) => {

        const courseCard = createElements('div');
        courseCard.classList.add('lesson-data');

        const detailsWrapper = createElements('div')
        const titleTag = createElements('h3');
        const descTag = createElements('p');
        const daysTag = createElements('small');

        daysTag.textContent = `⏱ Target: ${course.days} Days`;
        daysTag.style.color = 'var(--secondarytext)';
        titleTag.textContent = course.lessonName;
        descTag.textContent = course.desc;

        detailsWrapper.appendChild(daysTag);
        detailsWrapper.appendChild(titleTag);
        detailsWrapper.appendChild(descTag);

        courseCard.appendChild(detailsWrapper);

        const buttonWrapper = createElements('div');
        buttonWrapper.classList.add('buttons');

        addElements(buttonWrapper, 'button', 2, index);
        courseCard.appendChild(buttonWrapper);

        mainContainer.appendChild(courseCard);
    });

    completedArray.forEach((course) => {
        const courseCard = createElements('div');
        courseCard.classList.add('lesson-data');

        const detailsWrapper = createElements('div');
        const titleTag = createElements('h3');
        const descTag = createElements('p');

        titleTag.textContent = course.lessonName;
        descTag.textContent = course.desc;

        detailsWrapper.appendChild(titleTag);
        detailsWrapper.appendChild(descTag);

        courseCard.appendChild(detailsWrapper);

        doneCourses.appendChild(courseCard);
    });

    if (mainContainer.children.length === 1) {
        const activeplaceHolder = createElements("h5");
        activeplaceHolder.textContent = "You have No Active courses.";
        activeplaceHolder.style.color = 'var(--secondarytext)';
        mainContainer.appendChild(activeplaceHolder);
    }

    if (doneCourses.children.length === 1) {
        const completedPlaceHolder = createElements("h5");
        completedPlaceHolder.textContent = "You have Not Completed any courses yet!";
        completedPlaceHolder.style.color = 'var(--secondarytext)';
        doneCourses.appendChild(completedPlaceHolder);
    }
}

displayAllCourses();

const cpltedCourses = document.querySelector(".score > strong .cplted");
const totalCourses = document.querySelector(".score > strong .total");

function displayScore() {
    if (cpltedCourses && totalCourses) {
        cpltedCourses.textContent = `${completedArray.length}`;
        totalCourses.textContent = `${completedArray.length + coursesArray.length}`;
    }
}

displayScore();

const savedTheme = localStorage.getItem("savedTheme");

if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    currentIndex = themes.indexOf(savedTheme);
    themeBtn.textContent = `Theme: ${savedTheme.toUpperCase()}`;
};



