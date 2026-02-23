import React, { useState, useEffect } from 'react';
import './App.css';
import api from './services/api';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Student Management System</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h2>Students</h2>
          <ul>
            {students.map((student) => (
              <li key={student.id}>{student.name} - {student.email}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;