let allProjects = []
let activeProject = null;
let ticketId = 1;

// create
function createProject(name) {
    let newProject = {
        name,
        tickites: []
    };

    allProjects.push(newProject);
    return newProject;
}

// validate input
function validateInput(input) {
    // TODO: Validate empty inputs, spaces and length.
}

// dom
let projectList = document.querySelector(".projects");
let projectNameInput = document.querySelector(".project-name");
let createProjectBtn = document.querySelector(".create-project");
let activeProjectName = document.querySelector(".active-project-name");
let ticketList = document.querySelector(".tickets");
let ticketCount = document.querySelector(".ticket-count");
let emptyState = document.querySelector(".empty-state");

let createTicketModalFlag = false;
let createTicketModal = document.querySelector(".create-ticket-modal");
let closeModalBtn = document.querySelector(".close-modal-btn");
let openModalBtn = document.querySelector(".open-modal-btn");
let ticketInfo = document.querySelector(".ticket-input-form");
let createTicketBtn = document.querySelector(".create-ticket");

// create a project node
function createProjectNode(name) {
    let projectNode = document.createElement("li");
    let projectButton = document.createElement("button");
    projectButton.type = "button";
    projectButton.innerText = name;
    projectButton.setAttribute("aria-pressed", "false");
    projectNode.appendChild(projectButton);
    return projectNode;
}

// render projects
function renderProjects(name, project) {
    let projectNode = createProjectNode(name);
    projectList.appendChild(projectNode);

    projectNode.addEventListener("click", () => {
        selectProject(project, projectNode);
    });
}

createProjectBtn.addEventListener("click", () => {
    let projectName = projectNameInput.value.trim();
    if (projectName === "") return;

    let newProject = createProject(projectName);
    console.log(allProjects);
    renderProjects(projectName, newProject);
    projectNameInput.value = "";
});

// select the active project
function selectProject(project, projectNode) {
    activeProject = project;
    activeProjectName.innerText = activeProject.name;
    openModalBtn.disabled = false;

    let allProjectNodes = document.querySelectorAll(".projects li");
    allProjectNodes.forEach((node) => {
        node.classList.remove("active-project");
        node.querySelector("button").setAttribute("aria-pressed", "false");
    });

    projectNode.classList.add("active-project");
    projectNode.querySelector("button").setAttribute("aria-pressed", "true");
    renderTickets();
}

// open and close modal
function openModal() {
    if (activeProject === null) return;
    createTicketModal.classList.remove("close-modal");
    createTicketModalFlag = true;
    ticketInfo.querySelector("[name='title']").focus();
}

function closeModal() {
    createTicketModal.classList.add("close-modal");
    createTicketModalFlag = false;
    ticketInfo.reset();
    openModalBtn.focus();
}

openModalBtn.addEventListener("click", () => {
    openModal();
});

closeModalBtn.addEventListener("click", () => {
    closeModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && createTicketModalFlag) {
        closeModal();
    }
});

// create ticket inside active project
function createTicket(ticketData) {
    if (activeProject === null) return;

    let newTicket = {
        id: ticketId,
        title: ticketData.title,
        description: ticketData.description,
        priority: ticketData.priority
    };

    ticketId++;
    activeProject.tickites.push(newTicket);
}

ticketInfo.addEventListener("submit", (e) => {
    e.preventDefault();
    if (activeProject === null) return;

    const formData = new FormData(ticketInfo);
    const ticketData = Object.fromEntries(formData);
    createTicket(ticketData);
    console.log(allProjects);
    renderTickets();
    closeModal();
});

// create a ticket node
function createTicketNode(ticket) {
    let ticketNode = document.createElement("div");
    ticketNode.classList.add("ticket-card", "priority-" + ticket.priority);

    // Only static HTML here. Add user input using innerText.
    ticketNode.innerHTML = `
        <div class="ticket-header">
            <span class="ticket-id"></span>
            <span class="ticket-priority"></span>
        </div>
        <h3 class="ticket-title"></h3>
        <p class="ticket-description"></p>
        <div class="ticket-actions">
            <button class="edit-ticket-btn secondary-btn" type="button">Edit</button>
            <button class="delete-ticket-btn" type="button">Delete</button>
        </div>
    `;

    ticketNode.querySelector(".ticket-id").innerText = "Ticket #" + ticket.id;
    ticketNode.querySelector(".ticket-title").innerText = ticket.title;
    ticketNode.querySelector(".ticket-description").innerText = ticket.description;
    ticketNode.querySelector(".ticket-priority").innerText = ticket.priority;

    let editTicketBtn = ticketNode.querySelector(".edit-ticket-btn");
    let deleteTicketBtn = ticketNode.querySelector(".delete-ticket-btn");

    editTicketBtn.addEventListener("click", () => {
        editTicket(ticket.id);
    });

    deleteTicketBtn.addEventListener("click", () => {
        deleteTicket(ticket.id);
    });

    return ticketNode;
}

// render tickets of the active project only
function renderTickets() {
    ticketList.innerHTML = "";
    if (activeProject === null) return;

    ticketCount.innerText = activeProject.tickites.length + " ticket(s)";
    emptyState.innerText = "No tickets in this project. Create your first ticket!";
    emptyState.hidden = activeProject.tickites.length !== 0;

    activeProject.tickites.forEach((ticket) => {
        let ticketNode = createTicketNode(ticket);
        ticketList.appendChild(ticketNode);
    });
}

function editTicket(id) {
    // TODO: Find the ticket in activeProject.tickites using its id.
    // TODO: Open the modal and prefill title, description and priority.
    // TODO: Update the existing object instead of creating a new ticket.
    // TODO: Render tickets again.
    console.log("TODO: Edit ticket", id);
}

function deleteTicket(id) {
    // TODO: Remove the ticket with the given id from activeProject.tickites.
    // TODO: Render tickets again.
    console.log("TODO: Delete ticket", id);
}
