import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Courses() {
  const navigate = useNavigate();
  const studentName = localStorage.getItem("userName");
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    api.get("/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.error("Error:", err));
  }, []);

  useEffect(() => {
    if (!studentName) return;
    api.get(`/enrollments/status/${studentName}`)
      .then(res => setEnrollments(res.data))
      .catch(err => console.error("Error:", err));
  }, [studentName]);

  const enrollCourse = async (course) => {
    if (!studentName) {
      alert("Please login first");
      navigate("/student/login");
      return;
    }

    try {
      await api.post("/enrollments/enroll", {
        studentName,
        courseId: course._id,
        courseTitle: course.title
      });
      alert("Enrollment request sent to Admin");
      const res = await api.get(`/enrollments/status/${studentName}`);
      setEnrollments(res.data);
    } catch (err) {
      alert(err.response?.data?.msg || "Already requested");
    }
  };

  const getStatus = (courseId) =>
    enrollments.find(e => e.courseId === courseId || e.courseId?._id === courseId)?.status;
    
  const isCompleted = (courseId) => {
    const userName = localStorage.getItem('userName');
    return localStorage.getItem(`course_completed_${userName}_${courseId}`) === 'true';
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>Available Courses</h1>
        <p>Choose from our selection of courses</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {courses.map(course => {
          const status = getStatus(course._id);
          const completed = isCompleted(course._id);

          return (
            <div key={course._id} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: completed ? '#e8f5e8' : '#fff'
            }}>
              <img
                src={course.image}
                alt={course.title}
                style={{
                  width: '100%',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '5px',
                  marginBottom: '15px'
                }}
                onError={(e) => e.target.src = "https://via.placeholder.com/300x150?text=Course+Image"}
              />
              
              <h3 style={{ marginBottom: '10px' }}>{course.title}</h3>
              <p style={{ color: '#666', marginBottom: '15px' }}>{course.description}</p>
              
              {completed ? (
                <div>
                  <div style={{
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '3px',
                    marginBottom: '10px',
                    display: 'inline-block'
                  }}>
                    ✓ Completed
                  </div>
                  <div>
                    <Link 
                      to={`/courses/${course._id}`}
                      style={{
                        padding: '8px 15px',
                        backgroundColor: '#0066cc',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                        marginRight: '10px'
                      }}
                    >
                      Review Course
                    </Link>
                    <Link 
                      to={`/certificate/${localStorage.getItem("userName")}/${course._id}`}
                      style={{
                        padding: '8px 15px',
                        backgroundColor: '#ff9800',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px'
                      }}
                    >
                      View Certificate
                    </Link>
                  </div>
                </div>
              ) : (
                <div>
                  <button
                    onClick={() => enrollCourse(course)}
                    disabled={status === "pending" || status === "approved"}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: status === "approved" ? '#4CAF50' : 
                                     status === "pending" ? '#ff9800' : '#0066cc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: status ? 'default' : 'pointer',
                      marginBottom: '10px'
                    }}
                  >
                    {status === "approved" ? "✓ Enrolled" : 
                     status === "pending" ? "⏳ Pending" : 
                     "Enroll Now"}
                  </button>

                  {status === "approved" && (
                    <div>
                      <Link 
                        to={`/courses/${course._id}`}
                        style={{
                          padding: '8px 15px',
                          backgroundColor: '#4CAF50',
                          color: 'white',
                          textDecoration: 'none',
                          borderRadius: '5px'
                        }}
                      >
                        Start Learning
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}