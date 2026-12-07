const User = require("../models/user")

const getusers = async(req,res)=>{
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }
catch(error){
    res.status(500).json({
        success:false,
        message:"data missing"
    });
}
}

const getuserbyid = async(req,res)=>{
    try{
        const userdata = await User.findById(req.user.id)
            .select("-password");

        if(!userdata){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:userdata
        });
    }
    catch(error){
        res.status(500).json({
            success:false,  
            message:error.message
        });
    }
}

const updateuserprofile = async(req,res,next) => {
    try{
        const{id,name,email,age} = req.body;
        const update = {}
        if(id === undefined){
            return res.status(400).json({
                success: false,
                message:"Need Id to update"
            })
        }
        if(name!=undefined) update.name=name;
        if(email!=undefined) update.email=email;
        if(age!=undefined) update.age=age;

        if(Object.keys(update).length === 0){
            return res.status(400).json({
                success:false,
                message:"No Valid filled provided for Update || No new data to update"
            });
        }

        const UpdatedUser = await User.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators : true
            }
        ) . select("-password");

        if(!UpdatedUser){
            return res.status(404).json({
                success:false,
                message:"User Not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"User profile updated sucessfully",
            data:UpdatedUser
        });

    } catch(error){
        next(error);
    }
};

module.exports = {getusers, getuserbyid, updateuserprofile};
