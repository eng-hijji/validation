let {z}=require('zod');
let taskSchema=z.object({
  title:z.string().trim().min(3).max(50),
  description:z.string().trim().max(300).optional(),
  status:z.enum('todo','in_progress','completed').default('todo'),
  priority:z.enum('low','medium','high').default('medium'),
  assignee:z.string().trim(),
dueDate: z.string().datetime('Due date must be a valid date')

})
let updateTaskSchema=z.object({
  title:z.string().trim().min(3).max(50),
  description:z.string().trim().max(300).optional(),
  status:z.enum('todo','in_progress','completed'),
  priority:z.enum('low','medium','high'),
  assignee:z.string().trim(),
dueDate: z.string().datetime('Due date must be a valid date')

}).partial().refine(data=>Object.keys(data).length>0,{
message: 'At least one field must be provided for update',
})
// refine returns a boolean either pass or fail
module.exports={taskSchema,updateTaskSchema}