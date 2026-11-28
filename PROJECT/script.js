// HOSTELCARE MAINTENANCE REPORTING SYSTEM

// Load saved reports from browser storage
let reports = JSON.parse(localStorage.getItem("hostelReports")) || [];

let selectedPhoto = "";

// Save reports
function saveReports() {
    localStorage.setItem("hostelReports", JSON.stringify(reports));
}

// Display different pages
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    displayReports();
    updateDashboard();
}

// Submit maintenance report
document.getElementById("reportForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let report = {
        id: "HC-" + (1001 + reports.length),
        student: document.getElementById("studentName").value,
        hostel: document.getElementById("hostel").value,
        room: document.getElementById("room").value,
        category: document.getElementById("category").value,
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        status: "Pending",
        photo: selectedPhoto,
        date: new Date().toLocaleDateString()
    };

    reports.push(report);

    saveReports();

    alert("Report submitted successfully! Your Report ID is " + report.id);

    this.reset();
    selectedPhoto = "";

    displayReports();
    updateDashboard();

    showPage("reports");
});

// Upload and preview a photograph
document.getElementById("photo").addEventListener("change", function(event) {

    let file = event.target.files[0];

    if (!file) {
        selectedPhoto = "";
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        this.value = "";
        return;
    }

    if (file.size > 1200000) {
        alert("Please select an image smaller than 1.2 MB.");
        this.value = "";
        return;
    }

    let reader = new FileReader();

    reader.onload = function() {
        selectedPhoto = reader.result;
    };

    reader.readAsDataURL(file);
});

// Display all submitted reports
function displayReports() {

    let reportList = document.getElementById("reportList");
    let recentReports = document.getElementById("recentReports");
    let staffList = document.getElementById("staffList");

    let html = "";

    if (reports.length === 0) {
        html = "<p>No maintenance reports available.</p>";
    }

    reports.forEach(function(report) {

        let statusClass = report.status.replace(" ", "-");

        html += `
            <div class="report-item">

                <h3>${report.title}</h3>

                <p><strong>Report ID:</strong> ${report.id}</p>

                <p><strong>Student:</strong> ${report.student}</p>

                <p><strong>Hostel:</strong> ${report.hostel}</p>

                <p><strong>Room:</strong> ${report.room}</p>

                <p><strong>Category:</strong> ${report.category}</p>

                <p><strong>Description:</strong> ${report.description}</p>

                <p><strong>Date:</strong> ${report.date}</p>

                <span class="status ${statusClass}">
                    ${report.status}
                </span>

                ${report.photo ? `<img src="${report.photo}" alt="Maintenance issue photo">` : ""}

            </div>
        `;
    });

    reportList.innerHTML = html;

    recentReports.innerHTML = html;

    // Display reports in staff panel
    let staffHTML = "";

    if (reports.length === 0) {
        staffHTML = "<p>No reports available.</p>";
    }

    reports.forEach(function(report, index) {

        staffHTML += `
            <div class="report-item">

                <h3>${report.title}</h3>

                <p>Report ID: ${report.id}</p>

                <p>Current Status: ${report.status}</p>

                <label>Update Status</label>

                <select class="staff-select"
                    onchange="updateStatus(${index}, this.value)">

                    <option value="Pending"
                        ${report.status === "Pending" ? "selected" : ""}>
                        Pending
                    </option>

                    <option value="In Progress"
                        ${report.status === "In Progress" ? "selected" : ""}>
                        In Progress
                    </option>

                    <option value="Resolved"
                        ${report.status === "Resolved" ? "selected" : ""}>
                        Resolved
                    </option>

                </select>

            </div>
        `;
    });

    staffList.innerHTML = staffHTML;
}

// Update maintenance report status
function updateStatus(index, newStatus) {

    reports[index].status = newStatus;

    saveReports();

    displayReports();
    updateDashboard();

    alert("Report status updated successfully.");
}

// Update dashboard statistics
function updateDashboard() {

    document.getElementById("total").textContent = reports.length;

    document.getElementById("pending").textContent =
        reports.filter(r => r.status === "Pending").length;

    document.getElementById("progress").textContent =
        reports.filter(r => r.status === "In Progress").length;

    document.getElementById("resolved").textContent =
        reports.filter(r => r.status === "Resolved").length;
}

// Track report progress
function trackReport() {

    let reportId = document.getElementById("trackId").value.trim().toUpperCase();

    let result = document.getElementById("trackResult");

    let report = reports.find(r => r.id.toUpperCase() === reportId);

    if (report) {

        result.innerHTML = `
            <h3>Report Found!</h3>

            <p><strong>Report ID:</strong> ${report.id}</p>

            <p><strong>Problem:</strong> ${report.title}</p>

            <p><strong>Hostel:</strong> ${report.hostel}</p>

            <p><strong>Room:</strong> ${report.room}</p>

            <p><strong>Current Status:</strong>
                <span class="status ${report.status.replace(" ", "-")}">
                    ${report.status}
                </span>
            </p>

            <p><strong>Description:</strong> ${report.description}</p>
        `;

    } else {

        result.innerHTML = "<p>No report found. Please check your Report ID.</p>";

    }
}

// Search maintenance reports
document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let filteredReports = reports.filter(function(report) {

        return (
            report.title.toLowerCase().includes(searchValue) ||
            report.hostel.toLowerCase().includes(searchValue) ||
            report.id.toLowerCase().includes(searchValue)
        );

    });

    let reportList = document.getElementById("reportList");

    if (filteredReports.length === 0) {
        reportList.innerHTML = "<p>No matching reports found.</p>";
        return;
    }

    reportList.innerHTML = filteredReports.map(function(report) {

        return `
            <div class="report-item">
                <h3>${report.title}</h3>
                <p>Report ID: ${report.id}</p>
                <p>Hostel: ${report.hostel}</p>
                <p>Room: ${report.room}</p>
                <p>Status: ${report.status}</p>
            </div>
        `;

    }).join("");

});

// Load data when website opens
displayReports();
updateDashboard();