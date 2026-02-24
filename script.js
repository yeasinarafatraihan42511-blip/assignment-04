var jobs = [

    {
        id: 1,
        company: "Mobile First Corp ",
        position: "React Native Developer",
        location: "Remote",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        description: "Build cross-platform mobile applications using React Native for global users.",
        status: "all"
    },

    {
        id: 2,
        company: "WebFlow Agency",
        position: "Web Designer & Developer",
        location: "Los Angeles, CA",
        type: "Part-time",
        salary: "$80,000 - $120,000",
        description: "Create modern web experiences for high-profile clients.",
        status: "all"
    },

    {
        id: 3,
        company: "DataViz Solutions",
        position: "Data Visualization Specialist",
        location: "Boston, MA",
        type: "Full-time",
        salary: "$125,000 - $165,000",
        description: "Transform complex datasets into clear visual dashboards.",
        status: "all"
    },

    {
        id: 4,
        company: "CloudFirst Inc",
        position: "Backend Developer",
        location: "Seattle, WA",
        type: "Full-time",
        salary: "$140,000 - $190,000",
        description: "Maintain scalable backend systems using Python and AWS.",
        status: "all"
    },

    {
        id: 5,
        company: "Innovation Labs",
        position: "UI/UX Engineer",
        location: "Austin, TX",
        type: "Full-time",
        salary: "$110,000 - $150,000",
        description: "Design intuitive interfaces and enhance user experience.",
        status: "all"
    },

    {
        id: 6,
        company: "MegaCorp Solutions",
        position: "JavaScript Developer",
        location: "New York, NY",
        type: "Full-time",
        salary: "$130,000 - $170,000",
        description: "Build enterprise applications using modern JavaScript frameworks.",
        status: "all"
    },

    {
        id: 7,
        company: "StartupXYZ",
        position: "Full Stack Engineer",
        location: "Remote",
        type: "Full-time",
        salary: "$120,000 - $160,000",
        description: "Work with Node.js and React to build scalable systems.",
        status: "all"
    },

    {
        id: 8,
        company: "TechCorp Industries",
        position: "Senior Frontend Developer",
        location: "San Francisco, CA",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        description: "Develop advanced React and TypeScript applications.",
        status: "all"
    }

];

var currentTab = "all";
var container = document.getElementById("cardContainer");
var noJobCard = document.getElementById("noJobCard");




function renderJobs() {

    container.innerHTML = "";

    var visibleCount = 0;
    var interviewCount = 0;
    var rejectedCount = 0;

    for (var i = 0; i < jobs.length; i++) {

        if (jobs[i].status === "interview") interviewCount++;
        if (jobs[i].status === "rejected") rejectedCount++;

        if (currentTab === "all" && jobs[i].status !== "all") continue;
        if (currentTab === "interview" && jobs[i].status !== "interview") continue;
        if (currentTab === "rejected" && jobs[i].status !== "rejected") continue;

        visibleCount++;

        var card = document.createElement("div");
        card.className = "bg-white p-6 rounded shadow border transition duration-300 hover:border-red-500 relative";

        card.innerHTML = `
            <button onclick="deleteJob(${jobs[i].id})"
                class="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-lg">🗑</button>

            <h3 class="font-bold text-lg text-blue-900">${jobs[i].company}</h3>
            <p class="text-gray-600">${jobs[i].position}</p>

            <p class="text-sm text-gray-500 mt-1">
                ${jobs[i].location} • ${jobs[i].type} • ${jobs[i].salary}
            </p>

            <p class="mt-3 text-sm font-medium text-blue-950">
                
                <span class=" w-50 px-4 py-2 border rounded bg-blue-300 ${getStatusColor(jobs[i].status)}">
                    ${jobs[i].status === "all" ? "NOT APPLIED" : jobs[i].status}
                </span>
            </p>

            <p class="mt-3 text-sm text-gray-700">${jobs[i].description}</p>

            

            <div class="mt-4 space-x-2">
                <button onclick="setStatus(${jobs[i].id},'interview')"
                    class="px-4 py-2 border rounded border-amber-400 hover:bg-green-100">
                   INTERVIEW
                </button>

                <button onclick="setStatus(${jobs[i].id},'rejected')"
                    class="px-4 py-2 border rounded border-red-600 text-red-600 text-amber-800 hover:bg-red-100">
                   REJECTED
                </button>
            </div>
        `;

        container.appendChild(card);
    }

    document.getElementById("totalCount").innerText = jobs.length;
    document.getElementById("interviewCount").innerText = interviewCount;
    document.getElementById("rejectedCount").innerText = rejectedCount;
    document.getElementById("jobCountText").innerText = visibleCount + " jobs";

    if (visibleCount === 0) {
        noJobCard.style.display = "block";
    } else {
        noJobCard.style.display = "none";
    }
}




function setStatus(id, status) {

    for (var i = 0; i < jobs.length; i++) {

        if (jobs[i].id === id) {

            if (jobs[i].status === status) {
                jobs[i].status = "all";
            } else {
                jobs[i].status = status;
            }
        }
    }

    renderJobs();
}



function deleteJob(id) {

    for (var i = 0; i < jobs.length; i++) {

        if (jobs[i].id === id) {
            jobs.splice(i, 1);
            break;
        }
    }

    renderJobs();
}



document.getElementById("allBtn").onclick = function () {
    currentTab = "all";
    setActive("allBtn");
    renderJobs();
};

document.getElementById("interviewBtn").onclick = function () {
    currentTab = "interview";
    setActive("interviewBtn");
    renderJobs();
};

document.getElementById("rejectedBtn").onclick = function () {
    currentTab = "rejected";
    setActive("rejectedBtn");
    renderJobs();
};

function setActive(activeId) {

    document.getElementById("allBtn").className =
        "px-4 py-2 bg-white border rounded hover:bg-blue-100";

    document.getElementById("interviewBtn").className =
        "px-4 py-2 bg-white border rounded hover:bg-blue-100";

    document.getElementById("rejectedBtn").className =
        "px-4 py-2 bg-white border rounded hover:bg-blue-100";

    document.getElementById(activeId).className =
        "px-4 py-2 bg-blue-600 text-white rounded";
}




function getStatusColor(status) {

    if (status === "interview") {
        return "text-green-600";
    }

    if (status === "rejected") {
        return "text-red-600";
    }

    return "text-gray-600";
}



renderJobs();