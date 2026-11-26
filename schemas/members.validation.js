let {z}=require('zod');
let memberSchema=z.object({
  userId:z.string().trim().min(1)
});
const removeMemberParamsSchema = z.object({
  projectId: z.string().trim().min(1, 'Project ID is required'),
  userId: z.string().trim().min(1, 'User ID is required'),
});
module.exports = {
  addMemberSchema,
  removeMemberParamsSchema,
};