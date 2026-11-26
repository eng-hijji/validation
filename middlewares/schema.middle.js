function validateSchema(schema,source='body'){
  // highr order function as it returns a function so no problem with paranthesis in the route
  return(req,res,next)=>{
    const result=schema.safeParse(req[source]);
    if(!result.success){
       return res.status(400).json({ errors: result.error.flatten() }); 
    }
    res.locals.validated=result.data;
    // keeping the bpody untouched and accessing the data from res.locals.validated
    next()
  }


}
module.exports=validateSchema
