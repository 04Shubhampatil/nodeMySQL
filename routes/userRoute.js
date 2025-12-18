import Router from 'express'
import { adduser, deleteUser, getAllUsers, update } from '../controller/userController.js'
const router = Router();

router.get('/', getAllUsers)
router.post('/',adduser)
router.patch('/update/:id',update)
router.delete('/delete/:id',deleteUser)


export default router