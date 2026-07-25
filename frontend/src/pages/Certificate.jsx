import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Certificate() {
  const { name, courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    api.get(`/courses/${courseId}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error("Error:", err));
  }, [courseId]);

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
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🏆</div>
          <p>Loading certificate...</p>
        </div>
      </div>
    );
  }

  const today = new Date().toLocaleDateString();

  const downloadCertificate = () => {
    const userName = localStorage.getItem('userName');
    localStorage.setItem(`course_completed_${userName}_${courseId}`, 'true');
    alert('Certificate downloaded! Course completed.');
    navigate('/student/courses');
  };

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      minHeight: '100vh',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ 
            fontSize: '4rem', 
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            🏆
          </div>
          <h1 style={{ 
            fontSize: '2.5rem', 
            color: '#333',
            marginBottom: '10px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
          }}>
            Your Achievement
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666' }}>
            Congratulations on completing the course!
          </p>
        </div>

        {/* Certificate */}
        <div style={{
          backgroundColor: 'white',
          padding: '60px',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: '8px solid transparent',
          backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          backgroundOrigin: 'border-box',
          backgroundClip: 'content-box, border-box',
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '30px'
          }}>
            Certificate of Completion
          </div>
          
          <div style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#333' }}>
            Course Learning Platform
          </div>
          
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '20px' }}>
            This certifies that
          </p>
          
          <h2 style={{ 
            fontSize: '2.2rem', 
            color: '#667eea', 
            margin: '30px 0',
            fontWeight: 'bold',
            textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
          }}>
            {name}
          </h2>
          
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '20px' }}>
            has successfully completed
          </p>
          
          <h3 style={{ 
            fontSize: '1.8rem', 
            color: '#333',
            marginBottom: '40px',
            fontWeight: 'bold'
          }}>
            {course.title}
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px',
            margin: '40px 0',
            padding: '30px',
            backgroundColor: '#f8f9ff',
            borderRadius: '15px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#667eea' }}>
                Completion Date
              </div>
              <div style={{ color: '#666', marginTop: '5px' }}>{today}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#667eea' }}>
                Duration
              </div>
              <div style={{ color: '#666', marginTop: '5px' }}>8 Hours</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#667eea' }}>
                Grade
              </div>
              <div style={{ color: '#666', marginTop: '5px' }}>100%</div>
            </div>
          </div>

          <div style={{
            marginTop: '50px',
            padding: '20px',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            borderRadius: '10px',
            fontSize: '0.9rem',
            color: '#667eea'
          }}>
            Certificate ID: EDU-{courseId.slice(-6).toUpperCase()}-{new Date().getFullYear()}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <button 
            onClick={downloadCertificate}
            style={{
              padding: '15px 30px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            📥 Download Certificate
          </button>
          
          <button 
            onClick={() => navigate('/student/courses')}
            style={{
              padding: '15px 30px',
              backgroundColor: 'rgba(255,255,255,0.8)',
              color: '#667eea',
              border: '2px solid #667eea',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'rgba(255,255,255,0.8)';
              e.target.style.color = '#667eea';
            }}
          >
            ← Back to Courses
          </button>
        </div>

        {/* Achievement Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginTop: '50px'
        }}>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.8)',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🏆</div>
            <h4 style={{ color: '#333', marginBottom: '5px' }}>Course Completed</h4>
            <p style={{ color: '#666', margin: 0 }}>You've mastered all concepts</p>
          </div>
          
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.8)',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📊</div>
            <h4 style={{ color: '#333', marginBottom: '5px' }}>Perfect Score</h4>
            <p style={{ color: '#666', margin: 0 }}>100% quiz performance</p>
          </div>
          
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.8)',
            padding: '25px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⭐</div>
            <h4 style={{ color: '#333', marginBottom: '5px' }}>Skill Verified</h4>
            <p style={{ color: '#666', margin: 0 }}>Industry-recognized certificate</p>
          </div>
        </div>
      </div>
    </div>
  );
}