let express=require('express');
let router=express.Router({mergeParams:true});
let validateSchema=require('../middlewares/schema.middle');
let {taskSchema,updateTaskSchema}=require('../schemas/tasks.validation')
router.get('/',getAllTasks);
router.get("/:taskId",getTask);
router.post('/',validateSchema(taskSchema),addTaskToProject);
router.patch('/:task',validateSchema(updateTaskSchema),editTask);
router.delete('/:taskId',removeTask);
module.exports=router