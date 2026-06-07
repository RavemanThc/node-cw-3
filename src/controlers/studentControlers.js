import { Student } from '../db/model/student.js';
import createHttpError from 'http-errors';

export const getStudent = async (req, res) => {
  const{page = 1, perPage = 10, gender, minAvgMark, search, sortBy = "_id", sortOrder = "asc",} = req.query;
  const skip = (page - 1 ) * perPage;
  const studentQuery = Student.find();
  // Пошук по частині імені
  if(search) {
    studentQuery.where({
      name: {$regex: search, $options: "i"}
    })
  }
  // Фільтр за статтю
  if(gender){
    studentQuery.where("gender").equals(gender);
  }
  // Фільтр за середнім балом
  if(minAvgMark){
    studentQuery.where("avgMark").gte(minAvgMark);
  }

  const [totalItems, students] = await Promise.all([
    studentQuery.clone().countDocuments(),
    studentQuery.skip(skip).limit(perPage).sort({[sortBy]: sortOrder}),
  ]);
  const totalPages = Math.ceil(totalItems / perPage);
  res.status(200).json({
    page,
    perPage,
    totalItems,
    totalPages,
    students,
  });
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
