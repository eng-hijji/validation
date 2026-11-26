const express=require('express');
const app=express();
let userRouter=require('../routes/users.route')
let taskRouter=require('../routes/tasks.router')
let projectsRouter=require('../routes/projects.route')
app.use('api/users',userRouter);
app.use('api/tasks',taskRouter);
app.use('api/projects',projectsRouter);


let router=express.Router()
app.listen(3000)