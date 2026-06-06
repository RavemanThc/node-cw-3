import { Student } from '../db/model/student.js';
import createHttpError from 'http-errors';

export const getStudent = async (req, res) => {
  const students = await Student.find();
  res.status(200).json(students);
};
export const getStudentById = async (req, res) => {
  const { id } = req.params;
  const student = await Student.findById(id);
  if (!student) {
    throw createHttpError(404, 'student not found');
  }
  res.status(200).json(student);
};
export const postStudent = async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
};
export const pathStudent = async (req, res) => {
  const { id } = req.params;
  const student = await Student.findOneAndUpdate({ _id: id }, req.body, {
    returnDocument: 'after',
  });
  if (!student) {
    throw createHttpError(404, 'student not found');
  }
  res.status(200).json(student);
};
export const deleateStudent = async (req, res) => {
  const { id } = req.params;
  const student = await Student.findOneAndDelete({ _id: id });
  if (!student) {
    throw createHttpError(404, 'student not found');
  }
  res.status(200).json(student);
};
