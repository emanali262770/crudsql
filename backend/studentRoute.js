import express from 'express';
import { creatStudent, getstudents, Updatestudents } from './studentcontroller.js';


const router=express.Router();

router.post('/', creatStudent)
router.get('/', getstudents)
router.put('/:id', Updatestudents)

export default router;
