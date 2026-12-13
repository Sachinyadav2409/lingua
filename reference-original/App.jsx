 
import { useEffect, useState } from "react";
import "./App.css";

const initialData = {
  xp: 0,
  gems: 500,
  hearts: 5,
  streak: 0,
  completed: [],
  words: [],
  mistakes: [],
  lastStudy: "",
  dailyXP: 0,
};

const lessons = [
  {
    id: 1,
    title: "Basic Greetings",
    subtitle: "Say hello and goodbye",
    icon: "👋",
    questions: [
      { type: "choice", prompt: "How do you say HELLO in Spanish?", answer: "Hola", options: ["Hola", "Adiós", "Gracias", "Agua"], translation: "Hello = Hola" },
      { type: "tiles", prompt: "Build: Thank you", answer: ["Gracias"], words: ["Gracias", "Hola", "Adiós", "Agua"], translation: "Gracias means Thank you." },
      { type: "choice", prompt: "What does ADIÓS mean?", answer: "Goodbye", options: ["Hello", "Please", "Goodbye", "Good morning"], translation: "Adiós means Goodbye." },
      { type: "listen", prompt: "Listen and choose the Spanish word", answer: "Hola", options: ["Hola", "Gracias", "Adiós", "Por favor"], audio: "Hola", translation: "Hola means Hello." },
      { type: "choice", prompt: "How do you say GOOD MORNING?", answer: "Buenos días", options: ["Buenas noches", "Buenos días", "Adiós", "Gracias"], translation: "Buenos días means Good morning." },
      { type: "tiles", prompt: "Build: How are you?", answer: ["Cómo", "estás"], words: ["estás", "Cómo", "Hola", "Gracias", "Adiós"], translation: "¿Cómo estás? means How are you?" },
      { type: "choice", prompt: "What does GRACIAS mean?", answer: "Thank you", options: ["Goodbye", "Thank you", "Hello", "Good night"], translation: "Gracias means Thank you." },
      { type: "choice", prompt: "Choose the Spanish translation of PLEASE", answer: "Por favor", options: ["Por favor", "De nada", "Buenas tardes", "Hasta luego"], translation: "Por favor means Please." },
    ],
  },
  {
    id: 2,
    title: "Introducing Yourself",
    subtitle: "Names and introductions",
    icon: "🙋",
    questions: [
      { type: "choice", prompt: "How do you say MY NAME IS?", answer: "Me llamo", options: ["Me llamo", "Gracias", "Adiós", "Tengo"], translation: "Me llamo means My name is." },
      { type: "tiles", prompt: "Build: My name is Ana", answer: ["Me", "llamo", "Ana"], words: ["Ana", "Me", "llamo", "Hola", "Gracias"], translation: "Me llamo Ana." },
      { type: "choice", prompt: "What does ¿Cómo te llamas? mean?", answer: "What is your name?", options: ["How are you?", "What is your name?", "Where are you?", "Good morning"], translation: "¿Cómo te llamas? = What is your name?" },
      { type: "choice", prompt: "Translate: Soy estudiante", answer: "I am a student", options: ["I am happy", "I am a student", "I am hungry", "I am here"], translation: "Soy estudiante means I am a student." },
    ],
  },
  {
    id: 3,
    title: "Everyday Words",
    subtitle: "Useful words for daily life",
    icon: "📚",
    questions: [
      { type: "choice", prompt: "How do you say WATER?", answer: "Agua", options: ["Agua", "Casa", "Perro", "Libro"], translation: "Agua means Water." },
      { type: "choice", prompt: "What does CASA mean?", answer: "House", options: ["Book", "House", "Food", "Water"], translation: "Casa means House." },
      { type: "choice", prompt: "Translate: Libro", answer: "Book", options: ["House", "Dog", "Book", "Food"], translation: "Libro means Book." },
      { type: "choice", prompt: "How do you say DOG?", answer: "Perro", options: ["Gato", "Perro", "Agua", "Casa"], translation: "Perro means Dog." },
    ],
  },
  {
    id: 4,
    title: "Food and Drinks",
    subtitle: "Order something delicious",
    icon: "🍎",
    questions: [
      { type: "choice", prompt: "How do you say APPLE?", answer: "Manzana", options: ["Manzana", "Leche", "Pan", "Agua"], translation: "Manzana means Apple." },
      { type: "choice", prompt: "What does LECHE mean?", answer: "Milk", options: ["Bread", "Milk", "Apple", "Coffee"], translation: "Leche means Milk." },
      { type: "choice", prompt: "Translate: Café", answer: "Coffee", options: ["Tea", "Water", "Coffee", "Juice"], translation: "Café means Coffee." },
    ],
  },
];

const navItems = [
  { id: "Learn", icon: "🏠" },
  { id: "Practice", icon: "📚" },
  { id: "Leaderboard", icon: "🏆" },
  { id: "Quests", icon: "🎯" },
  { id: "Profile", icon: "👤" },
];

function loadData() {
  try {
    return { ...initialData, ...JSON.parse(localStorage.getItem("lingua-data") || "{}") };
  } catch {
    return initialData;
  }
}

function speak(text, lang = "es-ES") {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export default function App() {
  const [data, setData] = useState(loadData);
  const [page, setPage] = useState("Learn");
  const [lessonId, setLessonId] = useState(1);
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [tileAnswer, setTileAnswer] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [sessionXP, setSessionXP] = useState(0);
  const [sessionMistakes, setSessionMistakes] = useState([]);
  const [dark, setDark] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    localStorage.setItem("lingua-data", JSON.stringify(data));
  }, [data]);

  const lesson = lessons.find((l) => l.id === lessonId) || lessons[0];
  const question = lesson.questions[qIndex];
  const totalQuestions = lesson.questions.length;
  const progress = ((qIndex + (feedback ? 1 : 0)) / totalQuestions) * 100;

  function updateData(changes) {
    setData((old) => ({ ...old, ...changes }));
  }

  function startLesson(id) {
    if (data.hearts <= 0) {
      setNotice("You are out of hearts. Practice or wait for hearts to recover.");
      return;
    }
    setLessonId(id);
    setQIndex(0);
    setAnswer("");
    setTileAnswer([]);
    setFeedback("");
    setSessionXP(0);
    setSessionMistakes([]);
    setPage("Lesson");
    setNotice("");
  }

  function selectedAnswer() {
  return question.type === "tiles"
    ? tileAnswer.map((tile) => tile.word).join(" ")
    : answer;
}

  function checkAnswer() {
    if (!selectedAnswer().trim() || feedback) return;

    const correct = selectedAnswer().trim().toLowerCase() ===
      (Array.isArray(question.answer) ? question.answer.join(" ") : question.answer).toLowerCase();

    if (correct) {
      setFeedback("correct");
      setSessionXP((x) => x + 10);
      updateData({ words: [...new Set([...data.words, selectedAnswer()])] });
    } else {
      setFeedback("wrong");
      setSessionMistakes((old) => [...old, {
        prompt: question.prompt,
        answer: Array.isArray(question.answer) ? question.answer.join(" ") : question.answer,
      }]);
      updateData({ hearts: Math.max(0, data.hearts - 1) });
    }
  }

  function continueLesson() {
    if (qIndex + 1 < totalQuestions) {
      setQIndex((x) => x + 1);
      setAnswer("");
      setTileAnswer([]);
      setFeedback("");
      return;
    }

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const newStreak = data.lastStudy === today
      ? data.streak
      : data.lastStudy === yesterday ? data.streak + 1 : 1;

    updateData({
      xp: data.xp + sessionXP,
      dailyXP: data.lastStudy === today ? data.dailyXP + sessionXP : sessionXP,
      streak: newStreak,
      lastStudy: today,
      gems: data.gems + Math.floor(sessionXP / 20),
      completed: [...new Set([...data.completed, lessonId])],
      mistakes: [...data.mistakes, ...sessionMistakes],
    });
    setPage("Complete");
  }

  function chooseTile(word, index) {
    if (feedback) return;
    setTileAnswer((old) => [...old, { word, index }]);
  }

  function removeTile(index) {
    if (feedback) return;
    setTileAnswer((old) => old.filter((_, i) => i !== index));
  }

   

  function listenAnswer() {
    if (question.audio) speak(question.audio);
  }

  function startSpeaking() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setNotice("Speech recognition is not supported in this browser. Try Chrome.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.onresult = (event) => {
      setAnswer(event.results[0][0].transcript);
    };
    recognition.onerror = () => setNotice("Microphone recognition failed. Check microphone permissions.");
    recognition.start();
  }

  function resetProgress() {
    if (!window.confirm("Delete all Lingua progress? This cannot be undone.")) return;
    localStorage.removeItem("lingua-data");
    setData(initialData);
    setPage("Learn");
  }

  const completedCount = data.completed.length;

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      {page !== "Lesson" && (
        <header className="topbar">
          <div className="brand" onClick={() => setPage("Learn")}>lingua<span>.</span></div>
          <div className="top-stats">
            <div title="Daily streak">🔥 {data.streak}</div>
            <div title="Gems">💎 {data.gems}</div>
            <div title="Hearts">❤️ {data.hearts}</div>
            <div title="Experience">⭐ {data.xp}</div>
          </div>
        </header>
      )}

      {notice && (
        <div className="notice">
          {notice}
          <button onClick={() => setNotice("")}>✕</button>
        </div>
      )}

      {page === "Learn" && (
        <main className="layout">
          <section className="main-column">
            <div className="hero">
              <div>
                <span className="eyebrow light">YOUR SPANISH JOURNEY</span>
                <h1>¡Hola! 👋</h1>
                <p>Every word brings you closer to fluency.</p>
                <div className="hero-tags"><span>🇬🇧 English</span><b>→</b><span>🇪🇸 Spanish</span></div>
              </div>
              <div className="hero-mascot">🦊</div>
            </div>

            <div className="daily-card">
              <div className="card-heading">
                <div><h3>Daily goal</h3><p>Small steps, big progress.</p></div>
                <strong>{Math.min(data.dailyXP, 50)} / 50 XP</strong>
              </div>
              <div className="bar"><div style={{ width: `${Math.min(data.dailyXP / 50 * 100, 100)}%` }} /></div>
              <small>{data.dailyXP >= 50 ? "Daily goal completed! 🎉" : `${50 - Math.min(data.dailyXP, 50)} XP left to reach your goal`}</small>
            </div>

            <div className="section-title">
              <div><span className="eyebrow">YOUR LEARNING PATH</span><h2>Spanish course 🇪🇸</h2></div>
              <span className="level-tag">A1 BEGINNER</span>
            </div>

            {lessons.map((item, i) => {
              const done = data.completed.includes(item.id);
              const unlocked = i === 0 || data.completed.includes(lessons[i - 1].id);
              return (
                <div className="unit-card" key={item.id}>
                  <div className="unit-top">
                    <div className="unit-icon">{item.icon}</div>
                    <div className="unit-copy">
                      <span>UNIT {item.id}</span>
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                    </div>
                    {done && <span className="done-tag">✓ DONE</span>}
                  </div>
                  <div className="unit-bottom">
                    <span>{item.questions.length} exercises · {item.questions.length * 10} XP</span>
                    <button disabled={!unlocked} onClick={() => startLesson(item.id)}>
                      {!unlocked ? "🔒 LOCKED" : done ? "PRACTICE AGAIN" : "START LESSON"}
                    </button>
                  </div>
                </div>
              );
            })}
          </section>

          <aside className="side-column">
            <div className="side-card">
              <h3>YOUR PROGRESS</h3>
              <div className="big-stat">{data.xp} <small>XP</small></div>
              <p>Total experience</p>
              <div className="side-divider" />
              <div className="stat-row"><span>🔥 Streak</span><b>{data.streak} days</b></div>
              <div className="stat-row"><span>📚 Lessons</span><b>{completedCount}</b></div>
              <div className="stat-row"><span>🧠 Words saved</span><b>{data.words.length}</b></div>
            </div>
            <div className="side-card challenge">
              <span className="challenge-icon">🎯</span>
              <h3>Daily challenge</h3>
              <p>Earn 50 XP today and keep your Spanish journey alive.</p>
              <div className="bar"><div style={{ width: `${Math.min(data.dailyXP / 50 * 100, 100)}%` }} /></div>
            </div>
            <div className="side-card">
              <h3>LEARNING TIP</h3>
              <p>💡 Say every new Spanish word aloud. Listening and speaking help you remember vocabulary.</p>
            </div>
          </aside>
        </main>
      )}

      {page === "Lesson" && (
        <div className="lesson-page">
          <div className="lesson-header">
            <button className="exit" onClick={() => setPage("Learn")}>✕</button>
            <div className="lesson-progress"><div style={{ width: `${progress}%` }} /></div>
            <strong>❤️ {data.hearts}</strong>
          </div>
          <main className="exercise">
            <span className="eyebrow">UNIT {lesson.id} · {lesson.title.toUpperCase()}</span>
            <h1>{question.prompt}</h1>

            {(question.type === "choice" || question.type === "listen") && (
              <div className="prompt-panel">
                <div className="prompt-character">🦊</div>
                {question.type === "listen" ? (
                  <button className="audio-button" onClick={listenAnswer}>🔊 PLAY AUDIO</button>
                ) : <div className="prompt-word">{question.prompt.includes("HELLO") ? "Hello" : question.prompt.includes("GOOD MORNING") ? "Good morning" : "Choose the correct translation"}</div>}
              </div>
            )}

            {question.type === "choice" || question.type === "listen" ? (
              <div className="answer-grid">
                {question.options.map((option) => (
                  <button key={option} disabled={!!feedback}
                    className={`answer-option ${answer === option ? "picked" : ""} ${feedback && option === question.answer ? "right" : ""} ${feedback === "wrong" && answer === option ? "incorrect" : ""}`}
                    onClick={() => setAnswer(option)}>
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <div className="tile-exercise">
                <div className="tile-answer">
                  {tileAnswer.map((tile, i) => <button key={i} onClick={() => removeTile(i)}>{tile.word}</button>)}
                </div>
                <div className="tile-bank">
                  {question.words.map((word, i) => (
                    <button key={`${word}-${i}`} disabled={tileAnswer.some((t) => t.index === i) || !!feedback}
                      onClick={() => chooseTile(word, i)}>{word}</button>
                  ))}
                </div>
              </div>
            )}

            {question.type === "choice" && (
              <button className="listen-small" onClick={() => speak(question.answer)}>🔊 Hear the Spanish answer</button>
            )}

            {feedback && (
              <div className={`feedback ${feedback}`}>
                <h3>{feedback === "correct" ? "¡Excelente! 🎉" : "Good try! 💙"}</h3>
                <p>{feedback === "correct" ? question.translation : `Correct answer: ${Array.isArray(question.answer) ? question.answer.join(" ") : question.answer}`}</p>
              </div>
            )}
          </main>
          <footer className={`lesson-footer ${feedback || ""}`}>
            <div><b>{feedback === "correct" ? "Correct answer!" : feedback === "wrong" ? "Keep practicing!" : "Choose your answer"}</b><small>{feedback ? question.translation : "Take your time. You can do it!"}</small></div>
            <button disabled={!selectedAnswer().trim() && !feedback} onClick={feedback ? continueLesson : checkAnswer}>
              {feedback ? qIndex === totalQuestions - 1 ? "FINISH" : "CONTINUE" : "CHECK ANSWER"}
            </button>
          </footer>
        </div>
      )}

      {page === "Complete" && (
        <main className="result-page">
          <div className="trophy">🏆</div>
          <span className="eyebrow">LESSON COMPLETED</span>
          <h1>¡Excelente!</h1>
          <p>You made progress on your Spanish journey.</p>
          <div className="reward-grid">
            <div><span>⭐</span><b>+{sessionXP}</b><small>XP earned</small></div>
            <div><span>💎</span><b>+{Math.floor(sessionXP / 20)}</b><small>Gems earned</small></div>
            <div><span>🔥</span><b>{data.streak}</b><small>Day streak</small></div>
          </div>
          <div className="review-box">
            <h3>Lesson summary</h3>
            <p>✓ {totalQuestions - sessionMistakes.length} correct answers</p>
            <p>✎ {sessionMistakes.length} mistakes to review</p>
          </div>
          <button className="primary-button" onClick={() => setPage("Learn")}>CONTINUE LEARNING</button>
          <button className="text-button" onClick={() => startLesson(lessonId)}>PRACTICE AGAIN</button>
        </main>
      )}

      {page === "Practice" && (
        <main className="content-page">
          <span className="eyebrow">IMPROVE YOUR SKILLS</span>
          <h1>Practice hub 📚</h1>
          <p>Revisit words and strengthen your Spanish.</p>
          <div className="feature-grid">
            <button onClick={() => startLesson(1)}><span>🧠</span><b>Quick practice</b><small>Review basic greetings</small></button>
            <button onClick={() => speak("Hola. Gracias. Buenos días. ¿Cómo estás?")}><span>🔊</span><b>Listening practice</b><small>Hear Spanish words</small></button>
            <button onClick={startSpeaking}><span>🎤</span><b>Speaking practice</b><small>Try Spanish pronunciation</small></button>
            <button onClick={() => setPage("Words")}><span>📖</span><b>My vocabulary</b><small>{data.words.length} saved answers</small></button>
          </div>
          <h2>Words you've learned</h2>
          <div className="word-list">
            {data.words.length ? data.words.map((word, i) => <div key={i}>🇪🇸 {word}</div>) : <p>Complete lessons to build your vocabulary collection.</p>}
          </div>
        </main>
      )}

      {page === "Leaderboard" && (
        <main className="content-page">
          <span className="eyebrow">COMPETE AND LEARN</span>
          <h1>Leaderboard 🏆</h1>
          <p>Your local demo league. Real friends and online rankings need a backend.</p>
          <div className="leader-list">
            {[
              ["🥇", "Sofia", 1250], ["🥈", "Mateo", 980], ["🥉", "Lucia", 760],
              ["4", "Daniel", 540], ["5", "You", data.xp],
            ].sort((a, b) => b[2] - a[2]).map((person, i) => (
              <div key={person[1]} className="leader-row"><b>{i + 1}</b><span>{person[0]}</span><strong>{person[1]}</strong><small>{person[2]} XP</small></div>
            ))}
          </div>
        </main>
      )}

      {page === "Quests" && (
        <main className="content-page">
          <span className="eyebrow">YOUR DAILY MISSIONS</span>
          <h1>Daily quests 🎯</h1>
          {[
            ["⭐", "Earn 50 XP", `${Math.min(data.dailyXP, 50)}/50`, data.dailyXP >= 50],
            ["📚", "Complete 1 lesson", `${completedCount > 0 ? 1 : 0}/1`, completedCount > 0],
            ["🧠", "Learn 5 vocabulary items", `${Math.min(data.words.length, 5)}/5`, data.words.length >= 5],
          ].map((q) => <div className="quest-row" key={q[1]}><span>{q[0]}</span><div><b>{q[1]}</b><small>{q[2]}</small></div><strong>{q[3] ? "✓" : "○"}</strong></div>)}
        </main>
      )}

      {page === "Profile" && (
        <main className="content-page">
          <div className="profile-header"><div className="avatar">🦊</div><div><span className="eyebrow">SPANISH LEARNER</span><h1>My Profile</h1><p>English → Spanish · A1 Beginner</p></div></div>
          <div className="profile-stats">
            <div><b>{data.xp}</b><small>Total XP</small></div>
            <div><b>{data.streak}</b><small>Day streak</small></div>
            <div><b>{completedCount}</b><small>Lessons</small></div>
          </div>
          <h2>Achievements</h2>
          <div className="feature-grid">
            <div className="achievement"><span>🔥</span><b>First steps</b><small>Start your journey</small></div>
            <div className="achievement"><span>⭐</span><b>XP collector</b><small>Earn experience</small></div>
            <div className="achievement"><span>📚</span><b>Word explorer</b><small>Learn new vocabulary</small></div>
            <div className="achievement"><span>🏆</span><b>Lesson master</b><small>Complete a lesson</small></div>
          </div>
          <button className="settings-button" onClick={() => setDark(!dark)}>🌙 {dark ? "Light mode" : "Dark mode"}</button>
          <button className="settings-button" onClick={() => setData((old) => ({ ...old, hearts: 5 }))}>❤️ Restore demo hearts</button>
          <button className="settings-button danger" onClick={resetProgress}>Reset all progress</button>
        </main>
      )}

      {page === "Words" && (
        <main className="content-page">
          <h1>My vocabulary 📖</h1>
          <p>Words saved from your lessons.</p>
          {data.words.map((word, i) => <div className="quest-row" key={i}>{word}</div>)}
          <button className="primary-button" onClick={() => setPage("Practice")}>BACK TO PRACTICE</button>
        </main>
      )}

      {page !== "Lesson" && (
        <nav className="bottom-nav">
          {navItems.map((item) => (
            <button key={item.id} className={page === item.id || (page === "Words" && item.id === "Practice") ? "active" : ""} onClick={() => setPage(item.id)}>
              <span>{item.icon}</span><small>{item.id}</small>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
