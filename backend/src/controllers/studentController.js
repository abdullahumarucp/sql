import Student from '../models/Student.js';


const getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(parseInt(id));
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const createStudent = async (req, res) => {
  try {
    const { name, student_id, email, phone, course, year, address } = req.body;

    if (!name || !student_id || !email) {
      return res.status(400).json({ message: 'name, student_id and email are required' });
    }

    const student = await Student.create({
      name,
      student_id,
      email,
      phone,
      course,
      year,
      address,
    });

    res.status(201).json(student);
  } catch (error) {
    console.error('Create student error:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Student with this student_id or email already exists' });
    }
    res.status(500).json({ message: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, student_id, email, phone, course, year, address } = req.body;

    const student = await Student.findByPk(parseInt(id));
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    await student.update({
      ...(name !== undefined && { name }),
      ...(student_id !== undefined && { student_id }),
      ...(email !== undefined && { email }),
      ...(phone !== undefined && { phone }),
      ...(course !== undefined && { course }),
      ...(year !== undefined && { year }),
      ...(address !== undefined && { address }),
    });

    res.json(student);
  } catch (error) {
    console.error('Update student error:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'student_id or email conflicts with an existing student' });
    }
    res.status(500).json({ message: error.message });
  }
};


const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const student = await Student.findByPk(parseInt(id));
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    await student.destroy();

    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent };