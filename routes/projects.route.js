let express=require('express');
let router=express.Router();
router.get('/',getAllProjects);
router.get('/:projectId',getProject);
router.post("/",addNewProject);
router.patch("/:projectId",editProject);
router.delete('/:projectId',deleteProject);
router.post("/:projectId/members",addMembers);
router.delete('/:projectId/members/:userId',removeMember);
router.use('/:projectId/tasks',taskRouter);
module.exports=router

