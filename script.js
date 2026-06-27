let currentTest = null;

const homePage = document.getElementById("homePage");
const testPage = document.getElementById("testPage");
const submittedPage = document.getElementById("submittedPage");
const questionsContainer = document.getElementById("questionsContainer");
const testTitle = document.getElementById("testTitle");
const testForm = document.getElementById("testForm");

function openTest(testName) {

    currentTest = tests[testName];

    if (!currentTest) return;

    homePage.classList.add("hidden");
    submittedPage.classList.add("hidden");
    testPage.classList.remove("hidden");

    testTitle.innerText = currentTest.title;

    questionsContainer.innerHTML = "";

    currentTest.questions.forEach((q, index) => {

        const questionDiv = document.createElement("div");
        questionDiv.className = "question";

        questionDiv.innerHTML = `
            <h3>${q.question}</h3>

            <textarea
                id="answer${index}"
                placeholder="Write your answer here..."
            ></textarea>
        `;

        questionsContainer.appendChild(questionDiv);

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

testForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let fileContent = "";

    fileContent += "=============================================\n";
    fileContent += currentTest.title + "\n";
    fileContent += "=============================================\n\n";

    fileContent += "Submission Date : " + new Date().toLocaleString() + "\n";
    fileContent += "Total Questions : " + currentTest.questions.length + "\n\n";

    currentTest.questions.forEach((q, index) => {

        const answer = document
            .getElementById(`answer${index}`)
            .value
            .trim();

        fileContent += "------------------------------------------------------------\n";
        fileContent += q.question + "\n";
        fileContent += "------------------------------------------------------------\n\n";

        fileContent += "Student Answer:\n";

        if (answer === "") {
            fileContent += "[ NOT ATTEMPTED ]\n\n";
        } else {
            fileContent += answer + "\n\n";
        }

        fileContent += "Correct Answer:\n";
        fileContent += q.answer + "\n\n";

    });

    fileContent += "================== END OF TEST ==================\n";

    const blob = new Blob([fileContent], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = currentTest.fileName;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);

    testPage.classList.add("hidden");
    submittedPage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});