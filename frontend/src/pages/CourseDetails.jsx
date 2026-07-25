import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const studentName = localStorage.getItem("userName");
  const [course, setCourse] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  // Course-specific content based on course title
  const getCourseContent = (courseTitle) => {
    const title = courseTitle?.toLowerCase() || "";
    
    if (title.includes("react") || title.includes("javascript") || title.includes("web")) {
      return {
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
        instructor: "Sarah Johnson",
        role: "Senior React Developer at Google",
        rating: "4.9",
        students: "15,234",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        learningPoints: [
          "Master React fundamentals and JSX syntax",
          "Build interactive user interfaces with components",
          "Manage application state with hooks and context",
          "Create reusable and maintainable components",
          "Handle events, forms, and user interactions",
          "Deploy React applications to production"
        ],
        lessons: [
          { title: "Introduction to React", duration: "45 min", topics: ["What is React?", "Virtual DOM concepts", "Setting up development environment", "Creating your first React app"] },
          { title: "Components & JSX", duration: "60 min", topics: ["Functional vs Class components", "JSX syntax and rules", "Props and component composition", "Conditional rendering"] },
          { title: "State & Event Handling", duration: "75 min", topics: ["useState Hook", "Event handling in React", "Form handling", "State management patterns"] },
          { title: "Building a Todo App", duration: "90 min", topics: ["Project setup and structure", "Component architecture", "CRUD operations", "Styling and deployment"] }
        ]
      };
    } else if (title.includes("python") || title.includes("programming")) {
      return {
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=400&fit=crop",
        instructor: "Michael Chen",
        role: "Python Expert & Data Scientist at Microsoft",
        rating: "4.8",
        students: "12,890",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        learningPoints: [
          "Learn Python syntax and programming fundamentals",
          "Work with data structures, lists, and dictionaries",
          "Build web applications with Flask framework",
          "Handle file operations and database connections",
          "Create automation scripts and tools",
          "Understand object-oriented programming concepts"
        ],
        lessons: [
          { title: "Python Basics & Syntax", duration: "50 min", topics: ["Variables and data types", "Control structures", "Functions and modules", "Error handling"] },
          { title: "Data Structures", duration: "65 min", topics: ["Lists, tuples, and sets", "Dictionaries and comprehensions", "String manipulation", "File operations"] },
          { title: "Object-Oriented Programming", duration: "80 min", topics: ["Classes and objects", "Inheritance and polymorphism", "Encapsulation", "Design patterns"] },
          { title: "Web Development with Flask", duration: "95 min", topics: ["Flask framework basics", "Routes and templates", "Database integration", "API development"] }
        ]
      };
    } else if (title.includes("node") || title.includes("backend") || title.includes("mern")) {
      return {
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
        instructor: "David Rodriguez",
        role: "Backend Developer & DevOps Engineer at Netflix",
        rating: "4.7",
        students: "9,567",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        learningPoints: [
          "Master Node.js and Express framework",
          "Build RESTful APIs and microservices",
          "Work with MongoDB and database design",
          "Implement authentication and security",
          "Handle file uploads and data processing",
          "Deploy applications to cloud platforms"
        ],
        lessons: [
          { title: "Node.js Fundamentals", duration: "55 min", topics: ["Node.js runtime", "NPM and package management", "File system operations", "Event-driven architecture"] },
          { title: "Express Framework", duration: "70 min", topics: ["Setting up Express server", "Routing and middleware", "Request/Response handling", "Error management"] },
          { title: "Database Integration", duration: "85 min", topics: ["MongoDB setup", "Mongoose ODM", "CRUD operations", "Data validation and schemas"] },
          { title: "API Development", duration: "100 min", topics: ["RESTful API design", "Authentication with JWT", "API testing", "Documentation and deployment"] }
        ]
      };
    } else if (title.includes("java")) {
      return {
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=400&fit=crop",
        instructor: "Jennifer Park",
        role: "Senior Java Developer at Oracle",
        rating: "4.8",
        students: "11,456",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        learningPoints: [
          "Master Java programming fundamentals",
          "Understand object-oriented programming principles",
          "Work with Java collections and data structures",
          "Build desktop and web applications",
          "Learn exception handling and debugging",
          "Explore Java frameworks like Spring"
        ],
        lessons: [
          { title: "Java Basics", duration: "60 min", topics: ["Java syntax", "Variables and data types", "Control structures", "Methods and classes"] },
          { title: "Object-Oriented Programming", duration: "75 min", topics: ["Classes and objects", "Inheritance", "Polymorphism", "Abstraction and encapsulation"] },
          { title: "Collections & Data Structures", duration: "80 min", topics: ["ArrayList and LinkedList", "HashMap and TreeMap", "Sets and queues", "Iterators"] },
          { title: "Advanced Java", duration: "90 min", topics: ["Exception handling", "File I/O operations", "Multithreading", "Lambda expressions"] }
        ]
      };
    } else {
      return {
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
        instructor: "Emma Wilson",
        role: "Full Stack Developer at Amazon",
        rating: "4.6",
        students: "8,234",
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        learningPoints: [
          "Learn modern web development technologies",
          "Build responsive and interactive websites",
          "Master programming fundamentals and logic",
          "Work with databases and APIs",
          "Implement industry best practices",
          "Deploy applications to production"
        ],
        lessons: [
          { title: "Getting Started", duration: "40 min", topics: ["Course overview", "Development environment", "Basic programming concepts", "First project setup"] },
          { title: "Core Programming Concepts", duration: "60 min", topics: ["Variables and functions", "Control flow", "Data structures", "Problem-solving techniques"] },
          { title: "Practical Application", duration: "75 min", topics: ["Hands-on project building", "Real-world examples", "Code organization", "Testing and debugging"] },
          { title: "Advanced Topics", duration: "90 min", topics: ["Advanced programming patterns", "Performance optimization", "Deployment strategies", "Maintenance and updates"] }
        ]
      };
    }
  };

  useEffect(() => {
    api.get(`/courses/${id}`)
      .then(res => {
        setCourse(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!studentName) return;
    api.get(`/enrollments/status/${studentName}`)
      .then(res => {
        const enrollment = res.data.find(e => String(e.courseId) === String(id));
        setStatus(enrollment?.status || "");
      })
      .catch(err => console.error("Error:", err));
  }, [studentName, id]);

  if (loading) return (
    <div style={{ 
      padding: '40px', 
      textAlign: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      color: 'white'
    }}>
      <div style={{ fontSize: '2rem' }}>📚</div>
      <p>Loading course details...</p>
    </div>
  );
  
  if (!course) return (
    <div style={{ 
      padding: '40px', 
      textAlign: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      color: 'white'
    }}>
      <p>Course not found</p>
    </div>
  );

  const courseContent = getCourseContent(course.title);

  return (
    <div style={{ 
      background: courseContent.gradient,
      minHeight: '100vh',
      color: 'white'
    }}>
      {/* Hero Section */}
      <div style={{ padding: '40px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '40px',
            alignItems: 'start'
          }}>
            <div>
              <img
                src={courseContent.image}
                alt={course.title}
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover',
                  borderRadius: '15px',
                  marginBottom: '30px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                }}
                onError={(e) => e.target.src = "https://via.placeholder.com/600x300?text=Course+Image"}
              />
              
              <h1 style={{ 
                fontSize: '2.5rem', 
                marginBottom: '15px',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}>
                {course.title}
              </h1>
              <p style={{ 
                fontSize: '1.2rem', 
                marginBottom: '30px',
                opacity: 0.9,
                lineHeight: 1.6
              }}>
                {course.description}
              </p>
              
              <div style={{
                display: 'flex',
                gap: '30px',
                marginBottom: '30px',
                padding: '20px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.2rem' }}>⏱️</span> 8 hours
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.2rem' }}>📚</span> {courseContent.lessons.length} lessons
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.2rem' }}>👥</span> {courseContent.students} students
                </span>
              </div>

              {status === "pending" && (
                <div style={{
                  padding: '15px',
                  backgroundColor: 'rgba(255, 193, 7, 0.2)',
                  border: '1px solid rgba(255, 193, 7, 0.5)',
                  borderRadius: '10px',
                  marginBottom: '30px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <span style={{ fontSize: '1.2rem' }}>⏳</span> Enrollment pending approval - You can preview the course
                </div>
              )}

              <div style={{ display: 'flex', gap: '20px' }}>
                <button
                  onClick={() => navigate(`/courses/${id}/player`)}
                  style={{
                    padding: '15px 30px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '2px solid white',
                    borderRadius: '50px',
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'white';
                    e.target.style.color = '#333';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                    e.target.style.color = 'white';
                  }}
                >
                  ▶️ Start Learning
                </button>
                <button
                  style={{
                    padding: '15px 30px',
                    backgroundColor: 'transparent',
                    color: 'white',
                    border: '2px solid rgba(255,255,255,0.5)',
                    borderRadius: '50px',
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                >
                  👁️ Preview
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{
                padding: '25px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>👨🏫 Instructor</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face" 
                    alt="Instructor" 
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      borderRadius: '50%',
                      border: '3px solid rgba(255,255,255,0.3)'
                    }}
                  />
                  <div>
                    <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{courseContent.instructor}</h4>
                    <p style={{ margin: '0 0 8px 0', opacity: 0.8, fontSize: '0.9rem' }}>{courseContent.role}</p>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>⭐ {courseContent.rating} • {courseContent.students} students</p>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '25px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>🎯 Course Features</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>📱</span> Mobile friendly
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>♾️</span> Lifetime access
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>🏆</span> Certificate included
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>💬</span> Q&A support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ 
        backgroundColor: 'rgba(255,255,255,0.95)', 
        color: '#333',
        padding: '60px 20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '50px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: '#333' }}>🎯 What You'll Learn</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '15px'
            }}>
              {courseContent.learningPoints.map((point, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px'
                }}>
                  <span style={{ color: '#4CAF50', fontSize: '1.2rem' }}>✓</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '30px', color: '#333' }}>📚 Course Curriculum</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {courseContent.lessons.map((lesson, index) => (
                <div key={index} style={{
                  padding: '25px',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  border: '1px solid #e0e0e0'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '15px'
                  }}>
                    <h4 style={{ 
                      margin: 0, 
                      fontSize: '1.2rem',
                      color: '#333'
                    }}>
                      <span style={{ 
                        color: '#667eea',
                        marginRight: '10px'
                      }}>
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      {lesson.title}
                    </h4>
                    <span style={{ 
                      color: '#666',
                      backgroundColor: '#f5f5f5',
                      padding: '5px 12px',
                      borderRadius: '20px',
                      fontSize: '0.9rem'
                    }}>
                      {lesson.duration}
                    </span>
                  </div>
                  <div style={{ color: '#666', lineHeight: 1.5 }}>
                    <strong>Topics covered:</strong> {lesson.topics.join(' • ')}
                  </div>
                </div>
              ))}
              
              <div style={{
                padding: '25px',
                backgroundColor: '#f8f9ff',
                borderRadius: '12px',
                border: '2px solid #667eea'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '15px'
                }}>
                  <h4 style={{ 
                    margin: 0, 
                    fontSize: '1.2rem',
                    color: '#667eea'
                  }}>
                    <span style={{ marginRight: '10px' }}>
                      {String(courseContent.lessons.length + 1).padStart(2, '0')}.
                    </span>
                    Final Quiz & Certificate
                  </h4>
                  <span style={{ 
                    color: '#667eea',
                    backgroundColor: 'white',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '0.9rem'
                  }}>
                    30 min
                  </span>
                </div>
                <div style={{ color: '#666' }}>
                  <strong>Assessment:</strong> 10 Multiple Choice Questions • Certificate upon completion
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}