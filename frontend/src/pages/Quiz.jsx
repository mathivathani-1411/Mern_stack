import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [course, setCourse] = useState(null);

  const getCourseQuiz = (courseTitle) => {
    const title = courseTitle?.toLowerCase() || "";
    
    if (title.includes("react") || title.includes("javascript") || title.includes("web")) {
      return {
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        questions: [
          { question: "What is React?", options: ["A library", "A framework", "A language", "A database"], correctAnswer: 0 },
          { question: "What is JSX?", options: ["JavaScript XML", "Java Syntax", "JSON Extension", "JavaScript Extension"], correctAnswer: 0 },
          { question: "What is a React component?", options: ["A function", "A class", "Both", "Neither"], correctAnswer: 2 },
          { question: "What hook is used for state?", options: ["useEffect", "useState", "useContext", "useReducer"], correctAnswer: 1 },
          { question: "What is Virtual DOM?", options: ["Real DOM", "JavaScript object", "HTML element", "CSS property"], correctAnswer: 1 },
          { question: "How do you pass data to components?", options: ["Props", "State", "Context", "All of above"], correctAnswer: 0 },
          { question: "What is useEffect used for?", options: ["State management", "Side effects", "Rendering", "Styling"], correctAnswer: 1 },
          { question: "What is the correct way to update state?", options: ["Direct mutation", "setState function", "Both", "Neither"], correctAnswer: 1 },
          { question: "What is React Router used for?", options: ["State management", "Navigation", "Styling", "API calls"], correctAnswer: 1 },
          { question: "What is the key prop used for?", options: ["Styling", "Identification", "State", "Props"], correctAnswer: 1 }
        ]
      };
    } else if (title.includes("python")) {
      return {
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        questions: [
          { question: "What is Python?", options: ["Compiled language", "Interpreted language", "Assembly language", "Machine language"], correctAnswer: 1 },
          { question: "Which is correct Python syntax?", options: ["print('Hello')", "print 'Hello'", "echo 'Hello'", "console.log('Hello')"], correctAnswer: 0 },
          { question: "What is a list in Python?", options: ["Immutable sequence", "Mutable sequence", "Dictionary", "Set"], correctAnswer: 1 },
          { question: "How do you define a function?", options: ["function name()", "def name():", "func name()", "define name()"], correctAnswer: 1 },
          { question: "What is indentation used for?", options: ["Styling", "Code blocks", "Comments", "Variables"], correctAnswer: 1 },
          { question: "Which is a Python data type?", options: ["int", "str", "list", "All of above"], correctAnswer: 3 },
          { question: "What does 'len()' function do?", options: ["Length of object", "Last element", "First element", "Type of object"], correctAnswer: 0 },
          { question: "How do you create a dictionary?", options: ["{}", "[]", "()", "''"], correctAnswer: 0 },
          { question: "What is a module in Python?", options: ["A file with code", "A function", "A variable", "A class"], correctAnswer: 0 },
          { question: "Which keyword is used for loops?", options: ["loop", "for", "repeat", "iterate"], correctAnswer: 1 }
        ]
      };
    } else if (title.includes("node") || title.includes("backend") || title.includes("mern")) {
      return {
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        questions: [
          { question: "What is Node.js?", options: ["JavaScript runtime", "Web browser", "Database", "Framework"], correctAnswer: 0 },
          { question: "What is npm?", options: ["Node package manager", "Node programming method", "Node process manager", "Node project manager"], correctAnswer: 0 },
          { question: "What is Express.js?", options: ["Database", "Web framework", "Testing tool", "Package manager"], correctAnswer: 1 },
          { question: "How do you create a server?", options: ["http.createServer()", "server.create()", "new Server()", "express.server()"], correctAnswer: 0 },
          { question: "What is middleware?", options: ["Database layer", "Function between request/response", "Frontend framework", "Testing tool"], correctAnswer: 1 },
          { question: "What is MongoDB?", options: ["SQL database", "NoSQL database", "Web server", "Framework"], correctAnswer: 1 },
          { question: "What is REST API?", options: ["Database type", "Architectural style", "Programming language", "Web browser"], correctAnswer: 1 },
          { question: "What is JSON?", options: ["JavaScript Object Notation", "Java Standard Object Notation", "JavaScript Online Notation", "Java Script Object Network"], correctAnswer: 0 },
          { question: "What is async/await?", options: ["Synchronous code", "Asynchronous code handling", "Database query", "Server setup"], correctAnswer: 1 },
          { question: "What is CORS?", options: ["Cross-Origin Resource Sharing", "Cross-Object Resource Sharing", "Core Object Resource System", "Cross-Origin Request System"], correctAnswer: 0 }
        ]
      };
    } else if (title.includes("java")) {
      return {
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        questions: [
          { question: "What is Java?", options: ["Interpreted language", "Compiled language", "Both", "Neither"], correctAnswer: 2 },
          { question: "What is JVM?", options: ["Java Virtual Machine", "Java Variable Method", "Java Version Manager", "Java Visual Manager"], correctAnswer: 0 },
          { question: "What is a class in Java?", options: ["Function", "Blueprint for objects", "Variable", "Package"], correctAnswer: 1 },
          { question: "What is inheritance?", options: ["Creating objects", "Acquiring properties from parent", "Defining methods", "Importing packages"], correctAnswer: 1 },
          { question: "What is polymorphism?", options: ["One form", "Many forms", "No form", "Single form"], correctAnswer: 1 },
          { question: "What is encapsulation?", options: ["Data hiding", "Data sharing", "Data copying", "Data deleting"], correctAnswer: 0 },
          { question: "What is an interface?", options: ["Class", "Contract", "Object", "Method"], correctAnswer: 1 },
          { question: "What is ArrayList?", options: ["Fixed size array", "Dynamic array", "Static array", "Constant array"], correctAnswer: 1 },
          { question: "What is exception handling?", options: ["Error prevention", "Error handling", "Error creation", "Error deletion"], correctAnswer: 1 },
          { question: "What is multithreading?", options: ["Single execution", "Multiple executions", "No execution", "Parallel execution"], correctAnswer: 3 }
        ]
      };
    } else {
      return {
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        questions: [
          { question: "What is programming?", options: ["Writing code", "Playing games", "Watching videos", "Reading books"], correctAnswer: 0 },
          { question: "What is a variable?", options: ["Constant value", "Storage location", "Function", "Loop"], correctAnswer: 1 },
          { question: "What is an algorithm?", options: ["Programming language", "Step-by-step procedure", "Variable", "Function"], correctAnswer: 1 },
          { question: "What is debugging?", options: ["Writing code", "Finding errors", "Running code", "Deleting code"], correctAnswer: 1 },
          { question: "What is a loop?", options: ["Repeated execution", "Variable", "Function", "Error"], correctAnswer: 0 },
          { question: "What is a function?", options: ["Variable", "Reusable code block", "Error", "Loop"], correctAnswer: 1 },
          { question: "What is syntax?", options: ["Code meaning", "Code rules", "Code speed", "Code memory"], correctAnswer: 1 },
          { question: "What is an IDE?", options: ["Programming language", "Development environment", "Error type", "Data structure"], correctAnswer: 1 },
          { question: "What is compilation?", options: ["Running code", "Converting code", "Writing code", "Debugging code"], correctAnswer: 1 },
          { question: "What is software?", options: ["Hardware", "Computer programs", "Internet", "Monitor"], correctAnswer: 1 }
        ]
      };
    }
  };

  useEffect(() => {
    api.get(`/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error("Error:", err));
  }, [id]);

  useEffect(() => {
    api.get(`/courses/quiz/${id}`)
      .then(res => setQuiz(res.data))
      .catch(err => {
        console.error("Error:", err);
        if (course) {
          const courseQuiz = getCourseQuiz(course.title);
          setQuiz(courseQuiz.questions);
        }
      });
  }, [id, course]);

  const submitQuiz = () => {
    let correctCount = 0;
    quiz.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    
    if (correctCount === quiz.length) {
      const userName = localStorage.getItem('userName');
      localStorage.setItem(`quiz_completed_${userName}_${id}`, 'true');
    }
  };

  const progress = (Object.keys(answers).length / quiz.length) * 100;
  const isComplete = Object.keys(answers).length === quiz.length;
  const courseQuiz = getCourseQuiz(course?.title);

  if (!course) {
    return (
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🧠</div>
          <p>Loading quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      background: courseQuiz.gradient,
      minHeight: '100vh',
      color: 'white'
    }}>
      {/* Header */}
      <div style={{
        padding: '30px 20px',
        backgroundColor: 'rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <button 
            onClick={() => navigate(`/courses/${id}/player`)}
            style={{
              padding: '12px 24px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '25px',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              marginBottom: '25px'
            }}
          >
            ← Back to Lesson
          </button>
          
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '10px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            🧠 Knowledge Quiz
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            Test your understanding of {course.title}
          </p>
          
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '20px',
            borderRadius: '15px',
            marginTop: '20px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span>Progress: {Object.keys(answers).length} of {quiz.length} questions</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div style={{
              width: '100%',
              height: '10px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              borderRadius: '5px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #4CAF50, #45a049)',
                borderRadius: '5px',
                transition: 'width 0.3s ease'
              }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Questions */}
      <div style={{ padding: '30px 20px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {quiz.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📚</div>
              <p style={{ fontSize: '1.2rem' }}>Loading quiz questions...</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {quiz.map((q, index) => (
                <div key={index} style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '15px',
                  padding: '30px',
                  backdropFilter: 'blur(10px)',
                  border: answers[index] !== undefined ? '2px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.2)'
                }}>
                  <div style={{ marginBottom: '20px' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      borderRadius: '50%',
                      textAlign: 'center',
                      lineHeight: '40px',
                      marginRight: '15px',
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}>
                      {index + 1}
                    </span>
                    <span style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{q.question}</span>
                  </div>

                  <div style={{ display: 'grid', gap: '12px' }}>
                    {q.options.map((opt, optIndex) => (
                      <label 
                        key={optIndex} 
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '15px',
                          backgroundColor: answers[index] === optIndex ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          border: answers[index] === optIndex ? '2px solid rgba(255,255,255,0.4)' : '1px solid rgba(255,255,255,0.1)',
                          transition: 'all 0.3s'
                        }}
                      >
                        <input
                          type="radio"
                          name={`question-${index}`}
                          checked={answers[index] === optIndex}
                          onChange={() => setAnswers(prev => ({ ...prev, [index]: optIndex }))}
                          style={{ marginRight: '15px', transform: 'scale(1.2)' }}
                        />
                        <span style={{
                          display: 'inline-block',
                          width: '30px',
                          height: '30px',
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          borderRadius: '50%',
                          textAlign: 'center',
                          lineHeight: '30px',
                          marginRight: '15px',
                          fontSize: '14px',
                          fontWeight: 'bold'
                        }}>
                          {String.fromCharCode(65 + optIndex)}
                        </span>
                        <span style={{ fontSize: '1.1rem' }}>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {score === null && quiz.length > 0 && (
            <div style={{ 
              textAlign: 'center', 
              marginTop: '40px',
              padding: '30px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '15px',
              backdropFilter: 'blur(10px)'
            }}>
              <p style={{ marginBottom: '25px', fontSize: '1.2rem' }}>
                {isComplete ? 
                  '✅ All questions answered! Ready to submit your quiz.' : 
                  `📝 Please answer all ${quiz.length} questions to continue.`
                }
              </p>
              <button
                onClick={submitQuiz}
                disabled={!isComplete}
                style={{
                  padding: '15px 40px',
                  backgroundColor: isComplete ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                  color: isComplete ? 'white' : 'rgba(255,255,255,0.5)',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderRadius: '50px',
                  fontSize: '1.2rem',
                  cursor: isComplete ? 'pointer' : 'not-allowed',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s'
                }}
              >
                🚀 Submit Quiz
              </button>
            </div>
          )}

          {score !== null && (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              marginTop: '40px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{
                display: 'inline-block',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                backgroundColor: score === quiz.length ? '#4CAF50' : '#ff9800',
                color: 'white',
                lineHeight: '120px',
                fontSize: '2.5rem',
                marginBottom: '25px',
                fontWeight: 'bold',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }}>
                {score}/{quiz.length}
              </div>
              
              <h2 style={{ fontSize: '2rem', marginBottom: '15px' }}>
                {score === quiz.length ? '🎉 Perfect Score!' : '💪 Keep Learning!'}
              </h2>
              <p style={{ fontSize: '1.3rem', marginBottom: '30px', opacity: 0.9 }}>
                You scored {Math.round((score / quiz.length) * 100)}% on this {course.title} quiz
              </p>

              <div>
                {score === quiz.length ? (
                  <>
                    <button
                      onClick={() => navigate(`/certificate/${localStorage.getItem("userName")}/${id}`)}
                      style={{
                        padding: '15px 40px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50px',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        boxShadow: '0 5px 15px rgba(76,175,80,0.4)',
                        transition: 'all 0.3s'
                      }}
                    >
                      🏆 Claim Your Certificate
                    </button>
                    <p style={{ marginTop: '15px', fontSize: '1.1rem' }}>
                      ✨ Congratulations! You've mastered {course.title}.
                    </p>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={() => {
                        setScore(null);
                        setAnswers({});
                      }}
                      style={{
                        padding: '15px 40px',
                        backgroundColor: '#ff9800',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50px',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        boxShadow: '0 5px 15px rgba(255,152,0,0.4)',
                        transition: 'all 0.3s'
                      }}
                    >
                      🔄 Try Again
                    </button>
                    <p style={{ marginTop: '15px', fontSize: '1.1rem' }}>
                      📚 Review the {course.title} lessons and try again to earn your certificate.
                    </p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}