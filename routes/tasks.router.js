let express=require('express');
let router=express.Router({mergeParams:true});
router.get('/',getAllTasks);
router.get("/:taskId",getTask);
router.post('/',addTaskToProject);
router.patch('/:task',editTask);
router.delete('/:taskId',removeTask);
module.exports=router