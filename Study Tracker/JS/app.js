document.title = "STracker -- Track your courses";

const logo = document.querySelector(".logo");
logo.addEventListener('click', (e) => {
    window.location.reload();
});

const courseForm = document.getElementById("form");
const lesson = document.getElementById("lesson");
const courseDescription = document.getElementById("description");
const maxDays = document.getElementById("days");

let coursesArray = JSON.parse(localStorage.getItem("active-course")) || [];

courseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const courseObject = {
        lessonName: lesson.value,
        desc: courseDescription.value,
        days: maxDays.value,
        isDone: false
    }

    coursesArray.push(courseObject);

    displayAllCourses();

    localStorage.setItem("active-course", JSON.stringify(coursesArray));
    courseForm.reset();
})

function createElements(tagName) {
    let elements = document.createElement(tagName);
    return elements;
}

function addElements(parentConatiner, tagName, times) {
    let i = 0;
    while(i < times){
        let newElement = createElements(tagName)

        if((i === 0) && (tagName === 'button')){
            newElement.classList.add("done");
            newElement.textContent = "✔";
        }else if((i === 1) && (tagName === 'button')) {
            newElement.classList.add("delete");
            newElement.textContent = "✘";
        }

        parentConatiner.appendChild(newElement);
        i++;
    }   
}

const mainContainer = document.querySelector(".lessons1");

function displayAllCourses() {
    mainContainer.innerHTML = '<h4>Active Courses</h4>'; 

    coursesArray.forEach((course) => {
        
        const courseCard = createElements('div');
        courseCard.classList.add('lesson-data');

        const detailsWrapper = createElements('div')
        const titleTag = createElements('h3');
        const descTag = createElements('p');

        titleTag.textContent = course.lessonName;
        descTag.textContent = course.desc;

        detailsWrapper.appendChild(titleTag);
        detailsWrapper.appendChild(descTag);

        courseCard.appendChild(detailsWrapper);
        
        const buttonWrapper = createElements('div');
        buttonWrapper.classList.add('buttons');
        
        addElements(buttonWrapper, 'button', 2);
        courseCard.appendChild(buttonWrapper);    

        mainContainer.appendChild(courseCard);
    });
}

displayAllCourses();




