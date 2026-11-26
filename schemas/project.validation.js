let {z}=require('zod');
let projectSchema=z.object({
  name:z.string().trim().min(3).max(50),
  descibtion:z.string().trim().max(300).optional(),
  ownerId:z.string().trim().min().optional(),

  
}).strict();
module.exports=projectSchema