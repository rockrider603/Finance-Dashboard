//...allowedRoles allows mutiple parameters to be passed in the fn 
// can be done using JWT tokens for more security.
export const authorizeRoles=(...allowedRoles)=>{
    return(req,res,next)=>{
        const userRole=req.headers["role"];
        if(!userRole || !allowedRoles.includes(userRole)){
            return res.status(403).json({
                message:"Status Denied",
            });
        }
        next();
    };
}