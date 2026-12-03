let allProjects = []

// create 
function createProject(name){
   let newProject = {
        name , 
        tickites : []
   };

   allProjects.push(newProject);
}

// validate input 
function validateInput(input){
    // TODO
}

// dom

let projectList = document.querySelector(".projects");
let projectNameInput = document.querySelector(".project-name");
let createProjectBtn = document.querySelector(".create-project");

// create a project node 

function createProjectNode(name){
    let projectNode = document.createElement("li");
    projectNode.innerText = name;
    return projectNode;
}

// render projects
function renderProjects(name){
    let projectNode = createProjectNode(name);
    projectList.appendChild(projectNode);
}

createProjectBtn.addEventListener('click' , () => {
    let projectName = projectNameInput.value;
    createProject(projectName);

    console.log(allProjects);

    renderProjects(projectName)
})

let createTicketModalFlag = false;

let createTicketModal = document.querySelector(".create-ticket-modal");
let closeModalBtn = document.querySelector(".close-modal-btn");
let openModalBtn = document.querySelector(".open-modal-btn")


openModalBtn.addEventListener("click" , () => {
    console.log("button clicked");
    console.log(createTicketModal.classList);

    createTicketModal.classList.remove("close-modal");

    console.log(createTicketModal.classList);
})

closeModalBtn.addEventListener("click" , () => {
    console.log("button clicked");
    console.log(createTicketModal.classList);

    createTicketModal.classList.add("close-modal");

    console.log(createTicketModal.classList);
})


let ticketInfo = document.querySelector(".ticket-input-form");
let createTicketBtn = document.querySelector(".create-ticket");


ticketInfo.addEventListener("submit" , (e) => {
    e.preventDefault();
    const formData = new FormData(ticketInfo);
    // console.log(formData);
    const ticketData = Object.fromEntries(formData);
    console.log(ticketData);
});

// createTicketBtn.addEventListener("click" , () => {
//     console.log("button clicked")
//     console.log(ticketInfo);
//     const formData = new FormData(ticketInfo);
//     console.log(formData);
// })