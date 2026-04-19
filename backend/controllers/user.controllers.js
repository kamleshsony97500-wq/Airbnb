import userModel from "../model/user.model.js"


export const getCurrentUser = async (req, res) =>{
      try {
        let id = req.userId
        const user = await userModel.findById(id).select("-password") // no need password
        .populate("listing", "rent image1 image2 image3 landMark description title category city isBooked ratings host") 
        .populate("booking", "rent image1 image2 image3 landMark description title category city isBooked ratings host")
        
        if(!user){
            return res.status(400).json({
                message:"user does not found!"
            })
        }

        return res.status(200).json(user)
        
      } catch (error) {
         return res.status(500).json({
            message:(`get current user error ${error}`)
         })
      }
}