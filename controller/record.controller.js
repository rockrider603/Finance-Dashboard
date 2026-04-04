import Record from "../models/record.model.js"

export const createRecord =async(req,res)=>{
    try {
        const {amount, type,catergory}=req.body;
        if(!amount || !type || !catergory){
            res.status(400).json({message:"Missing Fields"});
        }
        const record= Record.create(req.body);
        res.status(201).status(record);
    } catch (error) {
        res.status(501).json({message:"Record could not be created"});
    }
}

//get records on filtering
export const getRecord =async(req,res)=>{
    try {
        //req.query contains the parameters that are on the url
        const {type,catergory}=req.query;
        //object created 
        const filter={};
        if(type) filter.type=type;
        if(catergory) filter.catergory=catergory;
        const record= await Record.find(filter);
        res.json(record);
    } catch (error) {
        res.status(501).json({message:"Record could not be got"});
    }
}

export const updateRecord =async(req,res)=>{
    try {
        const user=await Record.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
        });
        res.json(user);
    } catch (error) {
        res.status(501).json({message:"Record could not be updated"});
    }
}

export const deleteRecord =async(req,res)=>{
    try {
        Record.findByIdAndDelete(req.params.id);
    } catch (error) {
        res.status(501).json({message:"Record could not be deleted"});
    }
}