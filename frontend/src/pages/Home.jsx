import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    }}>
      {/* Hero Section with Course Image */}
      <div style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=600&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        backgroundColor: 'rgba(102, 126, 234, 0.8)',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontSize: '3rem', 
          marginBottom: '20px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Course Learning Platform
        </h1>
        <p style={{ 
          fontSize: '1.3rem', 
          marginBottom: '40px',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
        }}>
          Master programming skills with expert-led courses
        </p>

        <div style={{ marginBottom: '60px' }}>
          <button
            onClick={() => navigate("/student/login")}
            style={{
              padding: '15px 40px',
              fontSize: '1.2rem',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              marginRight: '20px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            🚀 Start Learning
          </button>
          <button
            onClick={() => navigate("/admin/login")}
            style={{
              padding: '15px 40px',
              fontSize: '1.2rem',
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '2px solid white',
              borderRadius: '50px',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = 'white';
              e.target.style.color = '#667eea';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
              e.target.style.color = 'white';
            }}
          >
            👨‍💼 Admin Portal
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ padding: '60px 20px', backgroundColor: 'white', color: '#333' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#333' }}>
            Why Choose Our Platform?
          </h2>
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '50px' }}>
            Everything you need for successful online learning
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            <div style={{
              padding: '30px',
              borderRadius: '15px',
              backgroundColor: '#f8f9ff',
              border: '1px solid #e3e8ff',
              textAlign: 'center',
              transition: 'transform 0.2s'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>💻</div>
              <h3 style={{ color: '#667eea', marginBottom: '15px' }}>Programming Courses</h3>
              <p style={{ color: '#666' }}>Learn popular programming languages like Python, JavaScript, Java, and more with hands-on projects.</p>
            </div>
            
            <div style={{
              padding: '30px',
              borderRadius: '15px',
              backgroundColor: '#f0fff4',
              border: '1px solid #c6f6d5',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📊</div>
              <h3 style={{ color: '#38a169', marginBottom: '15px' }}>Track Progress</h3>
              <p style={{ color: '#666' }}>Monitor your learning journey with detailed analytics, quizzes, and milestone achievements.</p>
            </div>
            
            <div style={{
              padding: '30px',
              borderRadius: '15px',
              backgroundColor: '#fffaf0',
              border: '1px solid #fbd38d',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🏆</div>
              <h3 style={{ color: '#d69e2e', marginBottom: '15px' }}>Get Certificates</h3>
              <p style={{ color: '#666' }}>Earn industry-recognized certificates upon successful completion of programming courses.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        padding: '40px 20px',
        backgroundColor: '#2d3748',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '10px' }}>Course Learning Platform</h3>
          <p style={{ color: '#a0aec0', marginBottom: '20px' }}>
            Empowering developers worldwide with quality programming education
          </p>
          <p style={{ color: '#718096' }}>
            © 2025 Course Learning Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}