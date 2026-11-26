let express=require('express');
let router=express.Router();
let validateSchema=require('../middlewares/schema.middle');
let projectSchema=require('../schemas/project.validation')
let {addMemberSchema,removeMemberParamsSchema}=require('../schemas/members.validation');
router.get('/',getAllProjects);
router.get('/:projectId',getProject);
router.post("/",validateSchema(projectSchema),addNewProject);
router.patch("/:projectId",editProject);
router.delete('/:projectId',deleteProject);
router.post("/:projectId/members",validateSchema(addMemberSchema),addMembers);
router.delete('/:projectId/members/:userId',validateSchema(removeMemberParamsSchema,'params'),removeMember);
router.use('/:projectId/tasks',taskRouter);
module.exports=router

