const User = require("../models/user")
const crypto = require("crypto");

const {
    PutObjectCommand,
    GetObjectCommand
} = require("@aws-sdk/client-s3");

const s3 = require("../config/s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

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


const uploadProfilePhoto = async (req, res, next) => {
    try {

        // 1. Check whether an image was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        // 2. Generate a unique filename
        const fileExtension = req.file.mimetype.split("/")[1];

        const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        // 3. Upload image to S3
        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        // 4. Update profile photo key in MongoDB
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                profilePhotoKey: fileName
            },
            {
                new: true
            }
        );

        // 5. Check user exists
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // 6. Send success response
        return res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            imageKey: fileName
        });

    } catch (error) {

        console.error("Profile photo upload error:", error);

        next(error);
    }
};

const getProfilePhoto = async (req, res) => {
  try {
    // Find the authenticated user's document
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Check whether the user has uploaded a photo
    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    // Create a command to retrieve the S3 object
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    // Generate a temporary URL valid for one hour
    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};



module.exports = {getusers, getuserbyid, updateuserprofile,uploadProfilePhoto,getProfilePhoto};
