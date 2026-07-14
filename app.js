let questions = [
    {
        text: "Enter your name",
        type: "text",
        id: "name"
    },
    {
        text: "Enter your age",
        type: "number",
        id: "age"
    },
    {
        text: "Enter your gender",
        type: "select",
        id: "gender",
        options: ["Male", "Female"]
    },
    {
        text: "Enter your height (cm)",
        type: "number",
        id: "height"
    },
    {
        text: "Enter your weight (kg)",
        type: "number",
        id: "weight"
    },
    {
        text: "Activity Level",
        type: "select",
        id: "activity",
        options: ["Sedentary", "Light", "Moderate", "Active"]
    },
    {
        text: "Goal",
        type: "select",
        id: "goal",
        options: ["Lose Weight", "Maintain Weight", "Gain Weight"]
    }
];

let answers = {};
let index = 0;

let question = document.getElementById("question");
let nextBtn = document.getElementById("nextBtn");

showQuestion();

function showQuestion() {

    let q = questions[index];

    if (q.type == "text" || q.type == "number") {

        question.innerHTML = `
            <label>${q.text}</label>
            <input type="${q.type}" id="answer">
        `;

    } else {

        let options = "";

        for (let i = 0; i < q.options.length; i++) {
            options += `<option>${q.options[i]}</option>`;
        }

        question.innerHTML = `
            <label>${q.text}</label>
            <select id="answer">
                ${options}
            </select>
        `;
    }
}

nextBtn.onclick = function () {

    let value = document.getElementById("answer").value;

    answers[questions[index].id] = value;

    index++;

    if (index < questions.length) {

        showQuestion();

    } else {

        let height = answers.height / 100;
        let weight = Number(answers.weight);

        let bmi = weight / (height * height);

        let result = "";

        if (bmi < 18.5) {
            result = "Underweight";
        } else if (bmi < 25) {
            result = "Normal";
        } else if (bmi < 30) {
            result = "Overweight";
        } else {
            result = "Obese";
        }

        question.innerHTML = `
            <h3>Hello ${answers.name}</h3>

            <p><b>Age:</b> ${answers.age}</p>

            <p><b>Gender:</b> ${answers.gender}</p>

            <p><b>Height:</b> ${answers.height} cm</p>

            <p><b>Weight:</b> ${answers.weight} kg</p>

            <p><b>BMI:</b> ${bmi.toFixed(2)}</p>

            <p><b>Result:</b> ${result}</p>
        `;

        nextBtn.style.display = "none";
    }

};
