class Student {

    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("Please enter student name.");
        }

        this.#name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {

        if (value === "") {
            throw new Error("Subject 1 grade is required.");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Subject 1 grade must be between 0 and 100.");
        }

        this.#grade1 = grade;
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {

        if (value === "") {
            throw new Error("Subject 2 grade is required.");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Subject 2 grade must be between 0 and 100.");
        }

        this.#grade2 = grade;
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {

        if (value === "") {
            throw new Error("Subject 3 grade is required.");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Subject 3 grade must be between 0 and 100.");
        }

        this.#grade3 = grade;
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {

        if (value === "") {
            throw new Error("Attendance is required.");
        }

        const attendanceValue = Number(value);

        if (
            !Number.isFinite(attendanceValue) ||
            attendanceValue < 0 ||
            attendanceValue > 100
        ) {
            throw new Error("Attendance must be between 0 and 100.");
        }

        this.#attendance = attendanceValue;
    }

    get attendance() {
        return this.#attendance;
    }

    get name() {
        return this.#name;
    }

    getAverage() {
        return (
            this.#grade1 +
            this.#grade2 +
            this.#grade3
        ) / 3;
    }

}


const studentsList = [];



const studentNameInput = document.getElementById("studentName");

const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");

const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsContainer = document.getElementById("studentsList");
const reportBox = document.getElementById("reportBox");



function displayStudents() {

    if (studentsList.length === 0) {

        studentsContainer.innerHTML =
            '<p class="empty-message">No students added yet.</p>';

        return;
    }

    studentsContainer.innerHTML = studentsList.map((student, index) => {

        return `
            <div class="student-item">

                <h5>${student.name}</h5>

                <p>Subject 1: ${student.grade1}</p>

                <p>Subject 2: ${student.grade2}</p>

                <p>Subject 3: ${student.grade3}</p>

                <p>Attendance: ${student.attendance}%</p>

                <p>
                    <strong>
                        Average: ${student.getAverage().toFixed(2)}
                    </strong>
                </p>

            </div>
        `;

    }).join("");

}


addStudentBtn.onclick = function() {

    try {

        errorBox.textContent = "";
        errorBox.classList.add("d-none");

        const name = studentNameInput.value;

        const grade1 = grade1Input.value;
        const grade2 = grade2Input.value;
        const grade3 = grade3Input.value;

        const attendance = attendanceInput.value;

        const newStudent = new Student(
            name,
            grade1,
            grade2,
            grade3,
            attendance
        );

        studentsList.push(newStudent);

        displayStudents();

        document.getElementById("studentForm").reset();

        reportBox.innerHTML = `
            <p class="empty-message">
                Click Activate Mercy Committee to generate the report.
            </p>
        `;

    }

    catch(error) {

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }

};



mercyBtn.onclick = function() {

    errorBox.textContent = "";
    errorBox.classList.add("d-none");

    const strugglingStudents = studentsList.filter(student => {

        const average = student.getAverage();

        return average >= 40 && average <= 49;

    });

    if (strugglingStudents.length === 0) {

        reportBox.innerHTML = `
            <div class="report-content">

                <h5>No Struggling Students Found</h5>

                <p>Number of Struggling Students: 0</p>

                <p>General Average After Mercy: 0</p>

            </div>
        `;

        return;
    }

    const updatedStudents = strugglingStudents.map(student => {

        return {

            name: student.name,

            oldAverage: student.getAverage(),

            newAverage: student.getAverage() + 5

        };

    });

    const totalAverage = updatedStudents.reduce(
        (total, student) => total + student.newAverage,
        0
    );


    const generalAverage = updatedStudents.length > 0
        ? totalAverage / updatedStudents.length
        : 0;


    const studentsHTML = updatedStudents.map(student => {

        return `
            <div class="report-student">

                <strong>${student.name}</strong>

                <p>
                    Original Average:
                    ${student.oldAverage.toFixed(2)}
                </p>

                <p>
                    New Average:
                    ${student.newAverage.toFixed(2)}
                </p>

            </div>
        `;

    }).join("");

    reportBox.innerHTML = `

        <div class="report-content">

            <h5>Mercy Committee Report</h5>

            <p>
                <strong>Number of Struggling Students:</strong>
                ${updatedStudents.length}
            </p>

            <hr>

            <h5>Students Details</h5>

            ${studentsHTML}

            <hr>

            <h5>
                General Average After Mercy:
                ${generalAverage.toFixed(2)}
            </h5>

        </div>

    `;

};
