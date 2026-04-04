import User from "../models/user.model.js";

//creates a new user based on the name and the role he has provided
export const createUser = async (req, res) => {
    try {
        const { name, role } = req.body;
        if (!name) {
            res.status(401).json({ message: "Please specify name" });
        }

        const user = User.create({ name, role });
        //Something new is created so status 201 is sent.
        res.status(201).json({ message: user });
    } catch (error) {
        res.status(500).error({ message: error.message });
    }
}

//Finds and gets all the users in the database.
export const getUsers = async (req, res) => {
    try {
        const users = User.find();
        //when we put the message like this an automatic status 200 is sent.
        res.json(users);
    } catch (error) {
        res.status(501).json({message:"Couldnt get users"});
    }

}

export const updateUser = async (req, res) => {
    try {
        //findByIdAndUpdate(id,new data,options). default of options is false and old document will be returned so we set to true.
        const user= await User.findByIdAndUpdate(req.params.id,req.body,{
            new:true
        });
        res.json(user);
    } catch (error) {
        res.status(501).json({message:"Could not update User"})
    }
}

export const deleteUser = async (req, res) => {
    try {
        User.findByIdAndDelete(req.params.id);
        res.json({message:"User deleted"});
    } catch (error) {
        res.status(501).json({message:"Could not delete User"});
    }
}