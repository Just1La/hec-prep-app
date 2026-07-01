// HEC Prep App - Apprentissage Adaptatif
// Avec algorithme SM-2 et révision espacée agressive

class HECPrepApp {
    constructor() {
        this.storage = new StorageManager();
        this.user = this.storage.getUser();
        this.currentQuestion = null;
        this.currentSubject = null;
        this.currentQuestionIndex = 0;
        this.dueQuestions = [];
        this.questionAttempts = 0;
        this.questionHintsShown = 0;
        this.screen = this.user ? 'dashboard' : 'login';
        this.init();
    }

    init() {
        this.render();
        window.addEventListener('resize', () => this.render());
    }

    // === SCREENS ===

    showLoginScreen() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="login-screen">
                <div class="login-card fade-in">
                    <h1>HEC Prep</h1>
                    <div id="loginError" class="error-msg" style="display:none;"></div>
                    <div class="form-group">
                        <label>Pseudo</label>
                        <input type="text" id="loginUsername" placeholder="Votre pseudo" />
                    </div>
                    <div class="form-group">
                        <label>Mot de passe</label>
                        <input type="password" id="loginPassword" placeholder="Mot de passe" />
                    </div>
                    <button class="btn" onclick="app.login()">Se connecter</button>
                    <div style="margin-top: 20px; text-align: center; color: #a0a0a0; font-size: 14px;">
                        Pas de compte ? <button style="background: none; border: none; color: #00d4ff; cursor: pointer; text-decoration: underline;" onclick="app.toggleCreateAccount()">Créer un compte</button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('loginUsername').focus();
        document.getElementById('loginPassword').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.login();
        });
    }

    showDashboard() {
        const stats = this.storage.getStats();
        const subjects = ['Géopolitique', 'Mathématiques'];

        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="dashboard fade-in">
                <div class="header">
                    <div>
                        <h1>Bienvenue, ${this.user}</h1>
                        <div class="user-info">Apprentissage adaptatif avec répétition espacée</div>
                    </div>
                    <button class="btn-logout" onclick="app.logout()">Déconnexion</button>
                </div>

                <div>
                    <h2 style="margin-bottom: 20px;">Sélectionnez une matière</h2>
                    <div class="subjects-grid">
                        ${subjects.map(subject => {
                            const subjectQuestions = QUESTIONS.filter(q => q.subject === subject);
                            const dueCount = this.storage.getDueQuestions(subjectQuestions.map(q => q.id)).length;
                            return `
                                <div class="subject-card" onclick="app.startQuiz('${subject}')">
                                    <h3>${subject}</h3>
                                    <div class="count">${dueCount}/${subjectQuestions.length} à réviser</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div style="margin-top: 40px;">
                    <h2 style="margin-bottom: 20px;">Statistiques</h2>
                    <div class="stats">
                        <div class="stat-box">
                            <div class="value">${stats.totalQuestions}</div>
                            <div class="label">Questions Totales</div>
                        </div>
                        <div class="stat-box">
                            <div class="value">${stats.revisedToday}</div>
                            <div class="label">Révisées Aujourd'hui</div>
                        </div>
                        <div class="stat-box">
                            <div class="value">${stats.correctToday}/${stats.revisedToday > 0 ? stats.revisedToday : 1}</div>
                            <div class="label">Réussite Aujourd'hui</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showQuizScreen() {
        const app = document.getElementById('app');

        if (!this.currentQuestion) {
            app.innerHTML = `
                <div class="quiz-screen">
                    <div style="text-align: center; flex: 1; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                        <h2 style="margin-bottom: 20px;">Chargement des questions...</h2>
                        <button class="btn-secondary" onclick="app.backToDashboard()">Retour</button>
                    </div>
                </div>
            `;
            return;
        }

        const q = this.currentQuestion;
        const progress = ((this.currentQuestionIndex + 1) / this.dueQuestions.length) * 100;
        const isAnswered = this.questionAttempts > 0;
        const hasExceededAttempts = this.questionAttempts >= 3;
        const shouldShowHints = this.questionAttempts > 0 && !hasExceededAttempts;
        const shouldShowAnswer = hasExceededAttempts;

        app.innerHTML = `
            <div class="quiz-screen fade-in">
                <div class="quiz-header">
                    <h2>${this.currentSubject}</h2>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <div style="margin-top: 10px; font-size: 12px; color: #a0a0a0;">
                        Question ${this.currentQuestionIndex + 1} / ${this.dueQuestions.length}
                    </div>
                </div>

                <div class="question-box">
                    <div class="question-type">${q.type === 'qcm' ? 'QCM' : 'Réponse texte'}</div>
                    <div class="question-text">${q.question}</div>

                    <div id="answerZone">
                        ${this.renderAnswerZone(q, isAnswered)}
                    </div>

                    ${isAnswered && this.lastAnswerCorrect !== undefined ? `
                        <div style="margin-bottom: 15px;">
                            <div class="feedback ${this.lastAnswerCorrect ? 'correct' : 'incorrect'}">
                                ${this.lastAnswerCorrect ? '✅ Excellente réponse !' : `❌ Pas tout à fait. ${this.questionAttempts < 3 ? 'Tentez à nouveau !' : ''}`}
                            </div>
                        </div>
                    ` : ''}

                    ${isAnswered ? `
                        <div class="attempts">
                            ${Array.from({length: Math.max(3, this.questionAttempts)}).map((_, i) => {
                                const isFinal = i === this.questionAttempts - 1;
                                const status = (isFinal && this.lastAnswerCorrect) ? 'success' : (i < this.questionAttempts ? 'failed' : '');
                                return `
                                    <div class="attempt ${status}">
                                        ${i + 1}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : ''}

                    ${shouldShowHints ? `
                        <div class="hints-section">
                            <h3 style="font-size: 14px; margin-bottom: 10px; color: #3b82f6;">💡 Indices</h3>
                            ${q.hints.slice(0, Math.min(this.questionAttempts, 2)).map(hint => `
                                <div class="hint">${hint}</div>
                            `).join('')}
                        </div>
                    ` : ''}

                    ${shouldShowAnswer ? `
                        <div class="answer-reveal">
                            <strong>Réponse:</strong> ${q.type === 'qcm' ? q.options[q.correctAnswer] : q.correctAnswer}
                            <br><br>
                            <strong>Explication:</strong> ${q.explanation}
                        </div>
                    ` : ''}
                </div>

                <div class="button-group">
                    ${!isAnswered ? `
                        <button class="btn-primary" onclick="app.submitAnswer()">Soumettre</button>
                    ` : (this.lastAnswerCorrect || hasExceededAttempts) ? `
                        <button class="btn-primary" onclick="app.nextQuestion()">Question Suivante</button>
                    ` : `
                        <button class="btn-primary" onclick="app.submitAnswer()">Nouvelle Tentative</button>
                    `}
                    <button class="btn-secondary" onclick="app.backToDashboard()">Quitter</button>
                </div>
            </div>
        `;

        setTimeout(() => this.focusAnswerInput(), 100);
    }

    renderAnswerZone(q, isAnswered = false) {
        if (q.type === 'qcm') {
            return `
                <div class="options">
                    ${q.options.map((option, idx) => {
                        let optionClass = 'option';
                        if (isAnswered) {
                            if (idx === q.correctAnswer) {
                                optionClass += ' correct';
                            } else if (idx === this.selectedOption && idx !== q.correctAnswer) {
                                optionClass += ' incorrect';
                            }
                        }
                        const isQuestionAnsweredCorrectly = isAnswered && this.lastAnswerCorrect;
                        const clickHandler = isQuestionAnsweredCorrectly ? '' : `onclick="app.selectOption(${idx})"`;
                        const selectedClass = idx === this.selectedOption ? ' selected' : '';
                        return `
                            <div class="${optionClass}${selectedClass}" ${clickHandler} id="option-${idx}">
                                ${option}
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        } else {
            const isQuestionAnsweredCorrectly = isAnswered && this.lastAnswerCorrect;
            return `
                <div class="input-zone">
                    <input type="text" class="answer-input" id="textAnswer" placeholder="Tapez votre réponse..." ${isQuestionAnsweredCorrectly ? 'disabled' : ''} />
                </div>
            `;
        }
    }

    // === EVENTS ===

    login() {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value.trim();

        if (!username || !password) {
            this.showError('Veuillez remplir tous les champs');
            return;
        }

        if (username.length < 3) {
            this.showError('Le pseudo doit avoir au moins 3 caractères');
            return;
        }

        this.user = username;
        this.storage.setUser(username);
        this.screen = 'dashboard';
        this.render();
    }

    logout() {
        if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
            this.user = null;
            this.storage.clearUser();
            this.screen = 'login';
            this.currentSubject = null;
            this.render();
        }
    }

    startQuiz(subject) {
        this.currentSubject = subject;
        const subjectQuestions = QUESTIONS.filter(q => q.subject === subject);
        this.dueQuestions = this.storage.getDueQuestions(subjectQuestions.map(q => q.id));

        if (this.dueQuestions.length === 0) {
            // Toutes les questions sont complétées, montrer toutes les questions
            this.dueQuestions = subjectQuestions.map(q => q.id);
        }

        this.currentQuestionIndex = 0;
        this.loadQuestion();
        this.screen = 'quiz';
        this.render();
    }

    loadQuestion() {
        if (this.currentQuestionIndex >= this.dueQuestions.length) {
            this.backToDashboard();
            return;
        }

        const questionId = this.dueQuestions[this.currentQuestionIndex];
        this.currentQuestion = QUESTIONS.find(q => q.id === questionId);
        this.questionAttempts = 0;
        this.questionHintsShown = 0;
        this.selectedOption = undefined;
    }

    selectOption(idx) {
        const options = document.querySelectorAll('.option');
        options.forEach((opt, i) => {
            opt.classList.remove('selected');
            if (i === idx) opt.classList.add('selected');
        });
        this.selectedOption = idx;
    }

    // Détection intelligente pour réponses texte libre
    checkTextAnswer(q) {
        const userInput = document.getElementById('textAnswer').value.trim().toLowerCase();
        const correctAnswer = q.correctAnswer.toLowerCase();

        // Normalise une string (minuscule, espaces, accents)
        const normalize = (str) => {
            return str
                .toLowerCase()
                .replace(/\s+/g, ' ')
                .trim()
                .replace(/é|è|ê/g, 'e')
                .replace(/à|â/g, 'a')
                .replace(/ï|î/g, 'i')
                .replace(/ô|ö/g, 'o')
                .replace(/ù|û/g, 'u');
        };

        const normalizedUser = normalize(userInput);
        const normalizedCorrect = normalize(correctAnswer);

        // Cas 1: Match exact ou contenant
        if (normalizedUser === normalizedCorrect || normalizedCorrect.includes(normalizedUser) || normalizedUser.includes(normalizedCorrect)) {
            return true;
        }

        // Cas 2: Réponses multiples (séparées par virgules)
        // Ex: "Lituanie, Lettonie, Estonie" ou "x = 3, y = 2"
        const userElements = normalizedUser.split(',').map(s => s.trim()).filter(s => s);
        const correctElements = normalizedCorrect.split(',').map(s => s.trim()).filter(s => s);

        if (userElements.length > 1 || correctElements.length > 1) {
            let matches = 0;

            // Compte combien d'éléments corrects sont présents
            correctElements.forEach(correctElem => {
                if (userElements.some(userElem =>
                    userElem.includes(correctElem) || correctElem.includes(userElem) || userElem === correctElem
                )) {
                    matches++;
                }
            });

            // Accepte si 60% des éléments attendus sont présents
            const matchPercentage = (matches / correctElements.length);
            if (matchPercentage >= 0.6) {
                return true;
            }
        }

        // Cas 3: Vérifier mots clés séparés par "ou"
        if (correctAnswer.includes(' ou ')) {
            const alternatives = correctAnswer.split(' ou ').map(s => normalize(s.trim()));
            return alternatives.some(alt => normalizedUser === alt || normalizedUser.includes(alt) || alt.includes(normalizedUser));
        }

        return false;
    }

    submitAnswer() {
        const q = this.currentQuestion;
        let isCorrect = false;

        if (q.type === 'qcm') {
            if (this.selectedOption === undefined) {
                alert('Sélectionnez une option');
                return;
            }
            isCorrect = this.selectedOption === q.correctAnswer;
        } else {
            isCorrect = this.checkTextAnswer(q);
        }

        this.questionAttempts++;
        this.lastAnswerCorrect = isCorrect;

        if (isCorrect) {
            // Bonne réponse - mettre à jour avec SM-2
            const sm2 = new SM2();
            const update = sm2.updateAggressive(5); // Quality = 5 (parfait)
            this.storage.saveQuestion(q.id, {
                ease: update.ease,
                interval: update.interval,
                repetitions: update.repetitions,
                nextReviewDate: update.nextReviewDate,
                lastAttemptCorrect: true,
                attempts: this.questionAttempts
            });
        } else if (this.questionAttempts >= 3) {
            // 3 tentatives échouées - réinitialiser avec SM-2
            const sm2 = new SM2();
            const update = sm2.updateAggressive(1); // Quality = 1 (mauvais)
            this.storage.saveQuestion(q.id, {
                ease: update.ease,
                interval: update.interval,
                repetitions: update.repetitions,
                nextReviewDate: update.nextReviewDate,
                lastAttemptCorrect: false,
                attempts: this.questionAttempts
            });
        }

        this.render();
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < this.dueQuestions.length) {
            this.loadQuestion();
            this.render();
        } else {
            this.backToDashboard();
        }
    }

    backToDashboard() {
        this.screen = 'dashboard';
        this.currentSubject = null;
        this.currentQuestion = null;
        this.render();
    }

    focusAnswerInput() {
        const input = document.getElementById('textAnswer');
        if (input) {
            input.focus();
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.submitAnswer();
            });
        }
    }

    showError(msg) {
        const errorDiv = document.getElementById('loginError');
        if (errorDiv) {
            errorDiv.style.display = 'block';
            errorDiv.textContent = msg;
        }
    }

    toggleCreateAccount() {
        // Pour la démo, on crée simplement le compte lors du login
        alert('Vous créerez un compte automatiquement à la première connexion');
    }

    // === RENDER ===
    render() {
        switch (this.screen) {
            case 'login':
                this.showLoginScreen();
                break;
            case 'dashboard':
                this.showDashboard();
                break;
            case 'quiz':
                this.showQuizScreen();
                break;
        }
    }
}

// Initialiser l'app
const app = new HECPrepApp();
