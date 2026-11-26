let users=require("../data/users")
function authenticate(req,res,next){
const userId = req.headers['x-user-id']?.trim();
if (!userId) {
  return res.status(401).json({ status: 'fail', message: 'Authentication required' });
}
  let user=users.find(user=>{
    return user.id===userId
  })
  if(!user){
   return  res.status(401).json({message:'error'})
  }
  req.user=user;
  next()
}
module.exports=authenticate
// this is a simulation until we get to the suthentication here we want to fous on routing validation and controllers
