// SM-2 Spaced Repetition Algorithm (SuperMemo 2)
// Utilisé par Anki - l'algo d'apprentissage le plus efficace

class SM2 {
    constructor(ease = 2.5, interval = 1, repetitions = 0) {
        this.ease = ease; // Facteur de difficulté (2.5 par défaut)
        this.interval = interval; // Jours avant révision
        this.repetitions = repetitions; // Nombre de fois révues avec succès
    }

    // Mettre à jour selon la réponse
    // quality: 0-5 (0=oubli, 5=parfait)
    update(quality) {
        if (quality < 3) {
            // Mauvaise réponse - réinitialiser
            this.repetitions = 0;
            this.interval = 1;
        } else {
            // Bonne réponse
            this.repetitions++;

            if (this.repetitions === 1) {
                this.interval = 1; // 1 jour
            } else if (this.repetitions === 2) {
                this.interval = 3; // 3 jours
            } else {
                this.interval = Math.round(this.interval * this.ease);
            }
        }

        // Ajuster le facteur de difficulté
        this.ease = Math.max(
            1.3,
            this.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
        );

        return {
            ease: this.ease,
            interval: this.interval,
            repetitions: this.repetitions,
            nextReviewDate: this.getNextReviewDate()
        };
    }

    getNextReviewDate() {
        const now = new Date();
        const next = new Date(now.getTime() + this.interval * 24 * 60 * 60 * 1000);
        return next.toISOString().split('T')[0];
    }

    // Version AGRESSIVE (comme demandé)
    // 4h → 1 jour → 3 jours
    updateAggressive(quality) {
        if (quality < 3) {
            this.repetitions = 0;
            this.interval = 0.167; // ~4 heures
        } else {
            this.repetitions++;

            if (this.repetitions === 1) {
                this.interval = 0.167; // 4 heures
            } else if (this.repetitions === 2) {
                this.interval = 1; // 1 jour
            } else if (this.repetitions === 3) {
                this.interval = 3; // 3 jours
            } else {
                this.interval = Math.round(this.interval * this.ease);
            }
        }

        this.ease = Math.max(
            1.3,
            this.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
        );

        return {
            ease: this.ease,
            interval: this.interval,
            repetitions: this.repetitions,
            nextReviewDate: this.getNextReviewDateAggressive()
        };
    }

    getNextReviewDateAggressive() {
        const now = new Date();
        const hoursToAdd = this.interval * 24;
        const next = new Date(now.getTime() + hoursToAdd * 60 * 60 * 1000);
        return next.toISOString();
    }
}

// Storage Manager pour localStorage
class StorageManager {
    constructor() {
        this.prefix = 'hec_prep_';
    }

    setUser(username) {
        localStorage.setItem(this.prefix + 'user', username);
    }

    getUser() {
        return localStorage.getItem(this.prefix + 'user');
    }

    // Sauvegarder une question avec sa progression
    saveQuestion(questionId, data) {
        const key = this.prefix + 'q_' + questionId;
        localStorage.setItem(key, JSON.stringify({
            questionId,
            sm2: {
                ease: data.ease,
                interval: data.interval,
                repetitions: data.repetitions
            },
            lastReview: new Date().toISOString(),
            nextReview: data.nextReviewDate,
            attempts: data.attempts || 0,
            lastAttemptCorrect: data.lastAttemptCorrect || false,
            ...data
        }));
    }

    getQuestion(questionId) {
        const key = this.prefix + 'q_' + questionId;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    // Récupérer les questions à réviser (due date dépassée)
    getDueQuestions(questionIds) {
        const now = new Date().getTime();
        return questionIds.filter(id => {
            const q = this.getQuestion(id);
            if (!q) return true; // Nouvelles questions
            const nextReview = new Date(q.nextReview).getTime();
            return nextReview <= now;
        });
    }

    // Stats globales
    getStats() {
        const stats = {
            totalQuestions: 0,
            revisedToday: 0,
            correctToday: 0,
            streakDays: 0
        };

        const keys = Object.keys(localStorage);
        const questionRegex = new RegExp(`^${this.prefix}q_`);
        const today = new Date().toISOString().split('T')[0];

        keys.forEach(key => {
            if (questionRegex.test(key)) {
                const q = JSON.parse(localStorage.getItem(key));
                stats.totalQuestions++;

                if (q.lastReview && q.lastReview.startsWith(today)) {
                    stats.revisedToday++;
                    if (q.lastAttemptCorrect) {
                        stats.correctToday++;
                    }
                }
            }
        });

        return stats;
    }

    clearUser() {
        localStorage.removeItem(this.prefix + 'user');
    }
}

window.SM2 = SM2;
window.StorageManager = StorageManager;
