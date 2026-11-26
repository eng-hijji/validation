let express=require('express');
let router=express.Router();
router.get('/',getUsers);
router.get('/:userId');
router.get('/:userId/projects',getUserProjects);
module.exports=router