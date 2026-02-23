import React from 'react';

const Student = ({ student }) => {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>
      <p>Email: {student.email}</p>
      <p>Roll Number: {student.rollNumber}</p>
    </div>
  );
};

export default Student;