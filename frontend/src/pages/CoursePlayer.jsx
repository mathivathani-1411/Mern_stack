import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function CoursePlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [watched, setWatched] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState("");
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [videoProgress, setVideoProgress] = useState(0);
  const [course, setCourse] = useState(null);
  
  // Get course-specific lessons and videos
  const getCourseContent = (courseTitle) => {
    const title = courseTitle?.toLowerCase() || "";
    
    if (title.includes("react") || title.includes("javascript") || title.includes("web")) {
      return {
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        lessons: [
          { 
            id: 1, 
            title: "Introduction to React", 
            duration: "45 min", 
            videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8",
            topics: ["What is React?", "Virtual DOM", "Setting up React", "JSX basics"]
          },
          { 
            id: 2, 
            title: "Components & Props", 
            duration: "60 min", 
            videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0",
            topics: ["Functional components", "Props passing", "Component composition", "Reusability"]
          },
          { 
            id: 3, 
            title: "State & Hooks", 
            duration: "75 min", 
            videoUrl: "https://www.youtube.com/embed/4UZrsTqkcW4",
            topics: ["useState Hook", "Event handling", "State updates", "Effect Hook"]
          },
          { 
            id: 4, 
            title: "Building React App", 
            duration: "90 min", 
            videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8",
            topics: ["Project structure", "Component architecture", "Styling", "Deployment"]
          }
        ]
      };
    } else if (title.includes("python")) {
      return {
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        lessons: [
          { 
            id: 1, 
            title: "Python Basics", 
            duration: "50 min", 
            videoUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc",
            topics: ["Python syntax", "Variables", "Data types", "Basic operations"]
          },
          { 
            id: 2, 
            title: "Control Structures", 
            duration: "65 min", 
            videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw",
            topics: ["If statements", "Loops", "Functions", "Error handling"]
          },
          { 
            id: 3, 
            title: "Data Structures", 
            duration: "80 min", 
            videoUrl: "https://www.youtube.com/embed/R-HLU9Fl5ug",
            topics: ["Lists", "Dictionaries", "Sets", "Tuples"]
          },
          { 
            id: 4, 
            title: "Python Projects", 
            duration: "95 min", 
            videoUrl: "https://www.youtube.com/embed/8ext9G7xspg",
            topics: ["File handling", "Web scraping", "APIs", "Project deployment"]
          }
        ]
      };
    } else if (title.includes("node") || title.includes("backend") || title.includes("mern")) {
      return {
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        lessons: [
          { 
            id: 1, 
            title: "Node.js Fundamentals", 
            duration: "55 min", 
            videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4",
            topics: ["Node.js basics", "NPM", "Modules", "File system"]
          },
          { 
            id: 2, 
            title: "Express Framework", 
            duration: "70 min", 
            videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE",
            topics: ["Express setup", "Routing", "Middleware", "Request handling"]
          },
          { 
            id: 3, 
            title: "Database & MongoDB", 
            duration: "85 min", 
            videoUrl: "https://www.youtube.com/embed/ExcRbA7fy_A",
            topics: ["MongoDB setup", "Mongoose", "CRUD operations", "Data modeling"]
          },
          { 
            id: 4, 
            title: "Building REST API", 
            duration: "100 min", 
            videoUrl: "https://www.youtube.com/embed/0oXYLzuucwE",
            topics: ["API design", "Authentication", "Testing", "Deployment"]
          }
        ]
      };
    } else if (title.includes("java")) {
      return {
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        lessons: [
          { 
            id: 1, 
            title: "Java Fundamentals", 
            duration: "60 min", 
            videoUrl: "https://www.youtube.com/embed/eIrMbAQSU34",
            topics: ["Java syntax", "Variables", "Data types", "Methods"]
          },
          { 
            id: 2, 
            title: "Object-Oriented Programming", 
            duration: "75 min", 
            videoUrl: "https://www.youtube.com/embed/6T_HgnjoYwM",
            topics: ["Classes", "Objects", "Inheritance", "Polymorphism"]
          },
          { 
            id: 3, 
            title: "Collections Framework", 
            duration: "80 min", 
            videoUrl: "https://www.youtube.com/embed/BAoTS5K1Nfo",
            topics: ["ArrayList", "HashMap", "Sets", "Iterators"]
          },
          { 
            id: 4, 
            title: "Advanced Java", 
            duration: "90 min", 
            videoUrl: "https://www.youtube.com/embed/Hl-zzrqQoSE",
            topics: ["Exception handling", "File I/O", "Multithreading", "Lambda"]
          }
        ]
      };
    } else {
      return {
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        lessons: [
          { 
            id: 1, 
            title: "Programming Basics", 
            duration: "40 min", 
            videoUrl: "https://www.youtube.com/embed/zOjov-2OZ0E",
            topics: ["Programming concepts", "Problem solving", "Algorithms", "Logic"]
          },
          { 
            id: 2, 
            title: "Data & Variables", 
            duration: "60 min", 
            videoUrl: "https://www.youtube.com/embed/9RJTQmK0YPI",
            topics: ["Variables", "Data types", "Operations", "Input/Output"]
          },
          { 
            id: 3, 
            title: "Control Flow", 
            duration: "75 min", 
            videoUrl: "https://www.youtube.com/embed/1Vy7YmiBzcM",
            topics: ["Conditions", "Loops", "Functions", "Scope"]
          },
          { 
            id: 4, 
            title: "Project Building", 
            duration: "90 min", 
            videoUrl: "https://www.youtube.com/embed/N_Ls37qeQ4c",
            topics: ["Project planning", "Code organization", "Testing", "Debugging"]
          }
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
    const userName = localStorage.getItem('userName');
    const savedNotes = localStorage.getItem(`notes_${userName}_${id}_${currentLesson}`);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes("");
    }
    
    const savedCompleted = localStorage.getItem(`completed_${userName}_${id}`);
    if (savedCompleted) {
      setCompletedLessons(JSON.parse(savedCompleted));
    }
  }, [id, currentLesson]);

  const courseContent = getCourseContent(course?.title);
  const lessons = courseContent.lessons;

  const saveNotes = () => {
    const userName = localStorage.getItem('userName');
    localStorage.setItem(`notes_${userName}_${id}_${currentLesson}`, notes);
    alert("✅ Notes saved successfully!");
  };

  const switchLesson = (lessonIndex) => {
    if (isLessonUnlocked(lessonIndex)) {
      setCurrentLesson(lessonIndex);
      setWatched(false);
      setVideoProgress(0);
      // Simulate video watching progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        setVideoProgress(progress);
        if (progress >= 100) {
          setWatched(true);
          markLessonComplete(lessonIndex);
          clearInterval(interval);
        }
      }, 1000);
    }
  };

  const isLessonUnlocked = (lessonIndex) => {
    if (lessonIndex === 0) return true;
    return completedLessons.includes(lessonIndex - 1);
  };
  
  const markLessonComplete = (lessonIndex) => {
    if (!completedLessons.includes(lessonIndex)) {
      const newCompleted = [...completedLessons, lessonIndex];
      setCompletedLessons(newCompleted);
      const userName = localStorage.getItem('userName');
      localStorage.setItem(`completed_${userName}_${id}`, JSON.stringify(newCompleted));
    }
  };
  
  const getLessonStatus = (lessonIndex) => {
    if (completedLessons.includes(lessonIndex)) return 'completed';
    if (lessonIndex === currentLesson) return 'current';
    if (isLessonUnlocked(lessonIndex)) return 'available';
    return 'locked';
  };
  
  const getOverallProgress = () => {
    return Math.round((completedLessons.length / lessons.length) * 100);
  };

  const currentLessonData = lessons[currentLesson];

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
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📚</div>
          <p>Loading course...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      background: courseContent.gradient,
      minHeight: '100vh',
      color: 'white'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        backgroundColor: 'rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <button 
              onClick={() => navigate(`/courses/${id}`)}
              style={{
                padding: '12px 24px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '25px',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
              }}
            >
              ← Back to Course
            </button>
            <div style={{ textAlign: 'right' }}>
              <div style={{ marginBottom: '8px' }}>
                Lesson {currentLesson + 1} of {lessons.length} • {getOverallProgress()}% Complete
              </div>
              <div style={{
                width: '250px',
                height: '8px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${getOverallProgress()}%`,
                  height: '100%',
                  backgroundColor: 'white',
                  borderRadius: '4px',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '30px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
            {/* Video Section */}
            <div>
              <div style={{ position: 'relative', marginBottom: '25px' }}>
                <iframe
                  src={currentLessonData.videoUrl}
                  title="Course Video"
                  style={{
                    width: '100%',
                    height: '450px',
                    borderRadius: '15px',
                    border: 'none',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                  }}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={() => {
                    let progress = 0;
                    const interval = setInterval(() => {
                      progress += 20;
                      setVideoProgress(progress);
                      if (progress >= 100) {
                        setWatched(true);
                        markLessonComplete(currentLesson);
                        clearInterval(interval);
                      }
                    }, 1000);
                  }}
                />
                
                {!watched && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    borderRadius: '15px',
                    backdropFilter: 'blur(5px)'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '3rem', marginBottom: '15px' }}>👁️</div>
                      <p style={{ fontSize: '1.2rem', marginBottom: '15px' }}>Watching lesson... {videoProgress}%</p>
                      <div style={{
                        width: '250px',
                        height: '10px',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        borderRadius: '5px',
                        margin: '0 auto',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${videoProgress}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #4CAF50, #45a049)',
                          borderRadius: '5px',
                          transition: 'width 0.3s'
                        }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Info */}
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                padding: '25px',
                borderRadius: '15px',
                marginBottom: '25px',
                backdropFilter: 'blur(10px)'
              }}>
                <h1 style={{ 
                  fontSize: '1.8rem', 
                  marginBottom: '15px',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                }}>
                  {currentLessonData.title}
                </h1>
                <div style={{ 
                  display: 'flex', 
                  gap: '25px', 
                  marginBottom: '15px',
                  opacity: 0.9
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.2rem' }}>🕰️</span> {currentLessonData.duration}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.2rem' }}>👥</span> 1,234 views
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.2rem' }}>⭐</span> 4.8/5
                  </span>
                </div>
                <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
                  {currentLesson === 0 && "Learn the fundamentals and get started with the basics of programming."}
                  {currentLesson === 1 && "Dive deeper into core concepts and understand how they work together."}
                  {currentLesson === 2 && "Master advanced topics and learn to apply them in real scenarios."}
                  {currentLesson === 3 && "Build a complete project using all the concepts you've learned."}
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
                <button 
                  onClick={() => setShowNotes(!showNotes)}
                  style={{
                    padding: '12px 25px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s'
                  }}
                >
                  📝 {showNotes ? 'Hide Notes' : 'Take Notes'}
                </button>

                <button 
                  disabled={!watched}
                  onClick={() => {
                    if (currentLesson === lessons.length - 1) {
                      navigate(`/courses/${id}/quiz`);
                    } else {
                      const nextLesson = currentLesson + 1;
                      if (isLessonUnlocked(nextLesson)) {
                        switchLesson(nextLesson);
                      }
                    }
                  }}
                  style={{
                    padding: '12px 25px',
                    backgroundColor: !watched ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)',
                    color: !watched ? 'rgba(255,255,255,0.5)' : 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '25px',
                    cursor: !watched ? 'not-allowed' : 'pointer',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s'
                  }}
                >
                  {!watched ? '🔒 Complete Lesson' : 
                   currentLesson === lessons.length - 1 ? '🧠 Take Final Quiz' : 
                   '▶️ Next Lesson'}
                </button>
              </div>

              {/* Notes Section */}
              {showNotes && (
                <div style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '15px',
                  padding: '25px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px'
                  }}>
                    <h3 style={{ margin: 0 }}>📝 My Notes - {currentLessonData.title}</h3>
                    <button 
                      onClick={saveNotes}
                      style={{
                        padding: '8px 20px',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        backdropFilter: 'blur(10px)'
                      }}
                    >
                      💾 Save Notes
                    </button>
                  </div>
                  <textarea
                    placeholder="Write your notes here..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={8}
                    style={{
                      width: '100%',
                      padding: '15px',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '10px',
                      fontSize: '14px',
                      resize: 'vertical',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {/* Course Outline */}
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                padding: '25px',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>📚 Course Outline</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {lessons.map((lesson, index) => (
                    <div 
                      key={lesson.id}
                      onClick={() => switchLesson(index)}
                      style={{
                        padding: '15px',
                        backgroundColor: index === currentLesson ? 'rgba(255,255,255,0.2)' : 
                                       completedLessons.includes(index) ? 'rgba(76,175,80,0.2)' : 
                                       'rgba(255,255,255,0.05)',
                        borderRadius: '10px',
                        cursor: isLessonUnlocked(index) ? 'pointer' : 'not-allowed',
                        opacity: isLessonUnlocked(index) ? 1 : 0.5,
                        border: index === currentLesson ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                        transition: 'all 0.3s'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{
                          display: 'inline-block',
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          backgroundColor: completedLessons.includes(index) ? '#4CAF50' : 
                                         index === currentLesson ? 'rgba(255,255,255,0.3)' : 
                                         'rgba(255,255,255,0.1)',
                          color: 'white',
                          textAlign: 'center',
                          lineHeight: '30px',
                          marginRight: '12px',
                          fontSize: '14px'
                        }}>
                          {completedLessons.includes(index) ? '✓' : 
                           index === currentLesson ? '▶️' :
                           isLessonUnlocked(index) ? (index + 1) : '🔒'}
                        </span>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ margin: 0, fontSize: '14px', marginBottom: '4px' }}>
                            {index + 1}. {lesson.title}
                          </h4>
                          <span style={{ fontSize: '12px', opacity: 0.8 }}>{lesson.duration}</span>
                        </div>
                      </div>
                      
                      {index === currentLesson && (
                        <div style={{ fontSize: '12px', opacity: 0.9, marginTop: '10px' }}>
                          <strong>Topics:</strong>
                          <div style={{ marginTop: '5px' }}>
                            {lesson.topics.map((topic, topicIndex) => (
                              <div key={topicIndex} style={{ marginBottom: '2px' }}>
                                • {topic}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {completedLessons.includes(index) && (
                        <div style={{
                          fontSize: '12px',
                          color: '#4CAF50',
                          fontWeight: 'bold',
                          marginTop: '8px'
                        }}>
                          ✓ Completed
                        </div>
                      )}
                      {index === currentLesson && !watched && (
                        <div style={{
                          fontSize: '12px',
                          color: '#FFD700',
                          fontWeight: 'bold',
                          marginTop: '8px'
                        }}>
                          👁️ Watching... {videoProgress}%
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Stats */}
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                padding: '25px',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>📊 Your Progress</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '15px'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: '2rem', 
                      fontWeight: 'bold',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                    }}>
                      {getOverallProgress()}%
                    </div>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>Complete</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: '2rem', 
                      fontWeight: 'bold',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                    }}>
                      {completedLessons.length}/{lessons.length}
                    </div>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>Lessons</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: '1.2rem', 
                      fontWeight: 'bold',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                    }}>
                      {currentLessonData.duration}
                    </div>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>Current</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}