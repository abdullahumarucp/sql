const prisma = require('../config/prisma');

const getAllStudentsService = async () => {
  return await prisma.student.findMany();
};

const getStudentByIdService = async (id) => {
  return await prisma.student.findUnique({
    where: { id },
  });
};

const createStudentService = async (data) => {
  return await prisma.student.create({
    data,
  });
};

const updateStudentService = async (id, data) => {
  return await prisma.student.update({
    where: { id },
    data,
  });
};

const deleteStudentService = async (id) => {
  return await prisma.student.delete({
    where: { id },
  });
};

module.exports = { getAllStudentsService, getStudentByIdService, createStudentService, updateStudentService, deleteStudentService };