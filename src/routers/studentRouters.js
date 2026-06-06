import { Router } from 'express';
import {
  deleateStudent,
  getStudent,
  getStudentById,
  pathStudent,
  postStudent,
} from '../controlers/studentControlers.js';

const router = Router();

router.get('/students', getStudent);
router.get('/students/:id', getStudentById);
router.post('/stdents/:id', postStudent);
router.delete('/students/:id', deleateStudent);
router.patch('/student/:id', pathStudent);
export default router;
