// Total students

const totalStudents = 6;


// Counters

let presentCount = 0;

let absentCount = 0;


// Mark Attendance

function markAttendance(studentId, status) {

    let studentStatus =
        document.getElementById(
            "status" + studentId
        );


    // Get previous status

    let oldStatus =
        studentStatus.innerText;


    // If same button is clicked again

    if (oldStatus === status) {
        return;
    }


    // Remove old count

    if (oldStatus === "Present") {

        presentCount--;

    }

    if (oldStatus === "Absent") {

        absentCount--;

    }


    // Add new count

    if (status === "Present") {

        presentCount++;

    }

    if (status === "Absent") {

        absentCount++;

    }


    // Change student status

    studentStatus.innerText = status;


    // Remove old CSS classes

    studentStatus.classList.remove(
        "present",
        "absent",
        "not-marked"
    );


    // Add new CSS class

    if (status === "Present") {

        studentStatus.classList.add(
            "present"
        );

    }
    else {

        studentStatus.classList.add(
            "absent"
        );

    }


    // Update dashboard

    updateDashboard();
}


// Update Dashboard

function updateDashboard() {

    document.getElementById(
        "present"
    ).innerText = presentCount;


    document.getElementById(
        "absent"
    ).innerText = absentCount;


    // Calculate percentage

    let percentage =
        (presentCount / totalStudents) * 100;


    document.getElementById(
        "percentage"
    ).innerText =
        percentage.toFixed(1) + "%";
}


// Search student

function searchTable() {

    let input =
        document.getElementById(
            "tableSearch"
        ).value.toLowerCase();


    let rows =
        document.querySelectorAll(
            "#studentTable tbody tr"
        );


    rows.forEach(function(row) {

        let name =
            row.cells[1]
            .innerText
            .toLowerCase();


        if (name.includes(input)) {

            row.style.display = "";

        }
        else {

            row.style.display = "none";

        }

    });
}


// Header Search

function searchStudent() {

    let input =
        document.getElementById(
            "search"
        ).value.toLowerCase();


    let rows =
        document.querySelectorAll(
            "#studentTable tbody tr"
        );


    rows.forEach(function(row) {

        let name =
            row.cells[1]
            .innerText
            .toLowerCase();


        if (name.includes(input)) {

            row.style.display = "";

        }
        else {

            row.style.display = "none";

        }

    });
}


// Set today's date

let today =
    new Date()
    .toISOString()
    .split("T")[0];


document.getElementById(
    "date"
).value = today;