import { Router } from 'express';
import {
  deleateStudent,
  getStudent,
  getStudentById,
  pathStudent,
  postStudent,
  
} from '../controlers/studentControlers.js';
import { celebrate } from 'celebrate';
import { BodyPathSchema,  createStudentSchema, StudentIdSchema, getStudentsSchema, } from '../validation/studentsValidation.js';

const router = Router();

router.get('/students', celebrate(getStudentsSchema), getStudent);
router.get('/students/:id', celebrate(StudentIdSchema), getStudentById);
router.post('/students', celebrate(createStudentSchema), postStudent);
router.delete('/students/:id', celebrate(StudentIdSchema), deleateStudent);
router.patch('/students/:id',celebrate(BodyPathSchema), pathStudent);
export default router;
