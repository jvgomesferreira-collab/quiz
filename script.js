const questions = [
    {
        question: "Qual é tag HTML utilizada para criar um link?",
        answers: [
            {id: 1, text: "<a>", correct: true},
            {id: 2, text: "<link>", correct: false},
            {id: 3, text: "<href>", correct: false},
            {id: 4, text: "<url>", correct: false}
        ]
    },
    {
        question: "Qual atributo é usado para especificar uma imagem em uma tag <img>?",
        answers: [
            {id: 1, text: "<href>", correct: false},
            {id: 2, text: "<src>", correct: true},
            {id: 3, text: "<alt>", correct: false},
            {id: 4, text: "<class>", correct: false}
        ]
    },
    {
        question: "Qual tag HTMl é usada para criar uma lista ordenada ?",
        answers: [
            {id: 1, text: "<ul>", correct: false},
            {id: 2, text: "<ol>", correct: true},
            {id: 3, text: "<li>", correct: false},
            {id: 4, text: "<dl>", correct: false}
        ]
    },
    {
        question: "Qual tag HTML é usada para criar uma tabela?",
        answers: [
            {id: 1, text: "<div>", correct: false},
            {id: 2, text: "<span>", correct: false},
            {id: 3, text: "<table>", correct: true},
            {id: 4, text: "<form>", correct: false}
        ]
    },
    {
        question: "Qual atributo é usado para adicionar um texto alternativo a uma imagem?",
        answers: [
            {id: 1, text: "src", correct: false},
            {id: 2, text: "<href>", correct: false},
            {id: 3, text: "<alt>", correct: true},
            {id: 4, text: "<class>", correct: false}
        ]
    },
    {
        question: "Qual propiedade CSS é usada para alterar a cor do texto?",
        answers: [
            {id: 1, text: "font-size", correct: false},
            {id: 2, text: "<color>", correct: false},
            {id: 3, text: "<background-color>", correct: true},
            {id: 4, text: "<text-align>", correct: false}
        ]
    },
    {
        question: "Qual propiedade CSS é usada para adicionar espaço entre elementos?",
        answers: [
            {id: 1, text: "padding", correct: false},
            {id: 2, text: "margin", correct: true},
            {id: 3, text: "border", correct: false},
            {id: 4, text: "width", correct: false}
        ]
    },
    {
        question: "Qual propiedade CSS é usada para alterar a fonte do texto?",
        answers: [
            {id: 1, text: "color", correct: false},
            {id: 2, text: "font-size", correct: false},
            {id: 3, text: "font-family", correct: true},
            {id: 4, text: "text-align", correct: false}
        ]
    },
    {
        question: "Qual propiedade CSS é usada para alterar a cor de fundo de um elemento?",
        answers: [
            {id: 1, text: "color", correct: false},
            {id: 2, text: "font-size", correct: false},
            {id: 3, text: "background-color", correct: true},
            {id: 4, text: "<url>", correct: false}
        ]
    },
    {
        question: "Como se seleciona todos os elementos <p> em CSS?",
        answers: [
            {id: 1, text: "p", correct: true},
            {id: 2, text: ".p", correct: false},
            {id: 3, text: "<#p>", correct: false},
            {id: 4, text: "<p {}>", correct: false}
        ]
    },
    {
        question: "Qual a função JavaScript é usada para exibir uma mensagem em um alerta?",
        answers: [
            {id: 1, text: "console.log()", correct: false},
            {id: 2, text: "alert()", correct: true},
            {id: 3, text: "<prompt()>", correct: false},
            {id: 4, text: "document.write()", correct: false}
        ]
    },
    {
        question: "Qual é tag HTML utilizada para criar um link?",
        answers: [
            {id: 1, text: "<a>", correct: true},
            {id: 2, text: "<link>", correct: false},
            {id: 3, text: "<href>", correct: false},
            {id: 4, text: "<url>", correct: false}
        ]
    },
    {
        question: "Qual é tag HTML utilizada para criar um link?",
        answers: [
            {id: 1, text: "<a>", correct: true},
            {id: 2, text: "<link>", correct: false},
            {id: 3, text: "<href>", correct: false},
            {id: 4, text: "<url>", correct: false}
        ]
    },
    {
        question: "Como se declara uma variável cujo valor pode ser alterado, em JavaScript?",
        answers: [
            {id: 1, text: "variable", correct: false},
            {id: 2, text: "var", correct: false},
            {id: 3, text: "let", correct: true},
            {id: 4, text: "const", correct: false}
        ]
    },
    {
        question: "Qual operador é usado para comparar se dois valores são iguais em JavaScript, quando a igualdade é solta?",
        answers: [
            {id: 1, text: "=", correct: false},
            {id: 2, text: "==", correct: true},
            {id: 3, text: "===", correct: false},
            {id: 4, text: "!=", correct: false}
        ]
    }
]

const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz") || document.body;

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerText = "Próximo";
    nextButton.style.display = "none";
    // remove previous results/chart if any
    const existingResults = document.getElementById("results");
    if (existingResults) existingResults.remove();
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (answersContainer.firstChild) {
        answersContainer.removeChild(answersContainer.firstChild);
    }
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    if (questionElement) questionElement.innerText = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.type = "button";
        button.addEventListener("click", selectAnswer);
        answersContainer.appendChild(button);
    });

    // show "Concluir" on last question
    if (currentQuestionIndex === questions.length - 1) {
        nextButton.innerText = "Concluir";
    } else {
        nextButton.innerText = "Próximo";
    }
}

function selectAnswer(e) {
    const selectedBtn = e.currentTarget;
    const currentAnswers = questions[currentQuestionIndex].answers;
    // suporte a múltiplas respostas corretas
    const correctIds = currentAnswers.filter(a => a.correct).map(a => String(a.id));
    const selectedId = selectedBtn.dataset.id;

    const isCorrect = correctIds.includes(selectedId);
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    // marcar as correta as respostas corretas visíveis
    Array.from(answersContainer.children).forEach((button) => {
        const id = button.dataset.id;
        if (correctIds.includes(id)) {
            button.classList.add("correct");
        }
        // desabilita todos os botões depois da seleção
        button.disabled = true;
    });

    nextButton.style.display = "inline-block";
}

nextButton.addEventListener("click", () => {
    // se foi último, mostrar resultados; caso contrário, avançar
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    // limpar área de perguntas/respostas
    resetState();
    if (questionElement) questionElement.innerText = "Resultado";

    const percent = Math.round((score / questions.length) * 100);

    // criar container de resultados
    const resultsDiv = document.createElement("div");
    resultsDiv.id = "results";
    resultsDiv.style.marginTop = "16px";
    resultsDiv.innerHTML = `<p>Você acertou ${score} de ${questions.length} (${percent}%)</p>`;

    // classificação por desempenho
    let classification = "";
    let color = "#000";
    if (percent >= 80) {
        classification = "Excelente";
        color = "#4caf50";
    } else if (percent > 50 && percent <= 79) {
        classification = "Bom desempenho";
        color = "#FFC107";
    } else {
        classification = "Precisa melhorar";
        color = "#f44336";
    }
    const perfP = document.createElement("p");
    perfP.innerText = classification;
    perfP.style.fontWeight = "bold";
    perfP.style.color = color;
    resultsDiv.appendChild(perfP);

    // criar canvas para gráfico
    const canvas = document.createElement("canvas");
    canvas.id = "resultsChart";
    canvas.width = 400;
    canvas.height = 200;
    resultsDiv.appendChild(canvas);

    // botão reiniciar
    const restartBtn = document.createElement("button");
    restartBtn.innerText = "Reiniciar";
    restartBtn.classList.add("btn");
    restartBtn.style.marginTop = "10px";
    restartBtn.addEventListener("click", startQuiz);
    resultsDiv.appendChild(restartBtn);

    quizContainer.appendChild(resultsDiv);

    // tentar carregar Chart.js dinamicamente e desenhar gráfico
    loadChartJs().then(() => {
        try {
            const ctx = canvas.getContext('2d');
            // eslint-disable-next-line no-undef
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Acertos', 'Erros'],
                    datasets: [{
                        data: [score, questions.length - score],
                        backgroundColor: ['#4caf50', '#f44336']
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'bottom' },
                        title: {
                            display: true,
                            text: 'Desempenho'
                        }
                    }
                }
            });
        } catch (err) {
            // fallback simples caso Chart.js falhe
            renderSimpleChartFallback(resultsDiv, score, questions.length - score);
        }
    }).catch(() => {
        // fallback simples caso não carregue
        renderSimpleChartFallback(resultsDiv, score, questions.length - score);
    });

    // esconder botão next já que terminou
    nextButton.style.display = "none";
}

function renderSimpleChartFallback(container, acertos, erros) {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.gap = "12px";
    wrapper.style.alignItems = "flex-end";
    wrapper.style.height = "120px";
    wrapper.style.marginTop = "8px";

    const total = acertos + erros || 1;
    const acertoBar = document.createElement("div");
    acertoBar.style.width = "100px";
    acertoBar.style.background = "#4caf50";
    acertoBar.style.height = `${(acertos / total) * 100}%`;
    acertoBar.title = `Acertos: ${acertos}`;

    const erroBar = document.createElement("div");
    erroBar.style.width = "100px";
    erroBar.style.background = "#f44336";
    erroBar.style.height = `${(erros / total) * 100}%`;
    erroBar.title = `Erros: ${erros}`;

    const labels = document.createElement("div");
    labels.style.display = "flex";
    labels.style.gap = "12px";
    labels.style.marginTop = "8px";
    labels.innerHTML = `<div style="width:100px;text-align:center">Acertos</div><div style="width:100px;text-align:center">Erros</div>`;

    wrapper.appendChild(acertoBar);
    wrapper.appendChild(erroBar);
    container.appendChild(wrapper);
    container.appendChild(labels);
}

function loadChartJs() {
    return new Promise((resolve, reject) => {
        // se já carregado
        if (window.Chart) return resolve();

        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/chart.js";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject();
        document.head.appendChild(script);
    });
}

// iniciar quiz automaticamente ao carregar o script
startQuiz();
