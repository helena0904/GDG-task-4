// Grade Calculator using else if statements

function calculateGrade(marks) {
    let grade;
    let gradeClass;

    if (marks >= 90 && marks <= 100) {
        grade = "A+";
        gradeClass = "grade-a";
    } else if (marks >= 85 && marks < 90) {
        grade = "A";
        gradeClass = "grade-a";
    } else if (marks >= 80 && marks < 85) {
        grade = "A-";
        gradeClass = "grade-a";
    } else if (marks >= 75 && marks < 80) {
        grade = "B+";
        gradeClass = "grade-b";
    } else if (marks >= 70 && marks < 75) {
        grade = "B";
        gradeClass = "grade-b";
    } else if (marks >= 65 && marks < 70) {
        grade = "B-";
        gradeClass = "grade-b";
    } else if (marks >= 60 && marks < 65) {
        grade = "C+";
        gradeClass = "grade-c";
    } else if (marks < 60) {
        grade = "F";
        gradeClass = "grade-f";
    }

    return { grade, gradeClass };
}

function displayResult(marks, grade, gradeClass) {
    const resultDiv = document.getElementById("result");
    

    resultDiv.classList.remove("grade-a", "grade-b", "grade-c", "grade-f", "error");
    
    resultDiv.classList.add(gradeClass, "show");
    
    resultDiv.innerHTML = `
        <div class="grade-display">${grade}</div>
        <div class="marks-display">Your marks: ${marks}/100</div>
    `;
}

function displayError(message) {
    const resultDiv = document.getElementById("result");
    

    resultDiv.classList.remove("grade-a", "grade-b", "grade-c", "grade-f");
  
    resultDiv.classList.add("error", "show");
    
    resultDiv.innerHTML = `
        <div class="grade-display">!</div>
        <div class="marks-display">${message}</div>
    `;
}


document.getElementById("calculateBtn").addEventListener("click", function() {
    const marksInput = document.getElementById("marks");
    const marks = parseFloat(marksInput.value);

    if (isNaN(marks)) {
        displayError("Please enter a valid number");
        return;
    }

    if (marks < 0 || marks > 100) {
        displayError("Marks must be between 0 and 100");
        return;
    }

    const { grade, gradeClass } = calculateGrade(marks);
    displayResult(marks, grade, gradeClass);
});

document.getElementById("marks").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        document.getElementById("calculateBtn").click();
    }
});
