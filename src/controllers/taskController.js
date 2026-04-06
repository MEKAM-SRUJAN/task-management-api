const Task = require("../models/Task");

const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    if(!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      user: req.user._id
    });
    return res.status(201).json({
      message: "Task created successfully",
      task
    });
  } 
  catch(error) {
    return res.status(500).json({ message: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Tasks fetched successfully",
      count: tasks.length,
      tasks
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
const updateTask= async(req,res)=>{
    try{
        const task=await Task.findById(req.params.id);
        if(!task){
            return res.status(400).json({message:"Task Not Found"});
        }
        if(req.user._id.toString()!==task.user.toString()){
            return res.status(400).json({message:"not authorized user"});
        }
        const updatedTask=await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        return res.status(200).json(updatedTask,{message:"Task Updated Successfully"});
    }
    catch(error){
        res.json({message: error.message });
    }
}

const deleteTask= async(req,res)=>{
    try{
       const task=await Task.findById(req.params.id);
       if(!task){
        return res.status(400).json({message:"Task not Found"});
       }
       if(task.user.toString()!= req.user._id.toString()){
        return res.status(400).json({message:"not an authorized user"});
       }
       const deletedTask=await Task.findByIdAndDelete(
        req.params.id,
        req.body,
        {new:true}
       );
       return res.status(200).json(deletedTask,{message:"Task Deleted Successfully"});
    }
    catch(error){
        return res.status(500).json({message:error.message});
    }
}


module.exports = { createTask, getTasks ,updateTask,deleteTask};