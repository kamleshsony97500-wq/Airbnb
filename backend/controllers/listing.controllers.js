import uploadOnCloudinary from "../config/cloudinary.js";
import listingModel from "../model/listing.model.js";
import userModel from "../model/user.model.js";

// with chatgpt //
export const addListing = async (req, res) => {
    try {
        const host = req.userId;
        const { title, description, rent, category, landMark, city } = req.body;

        // Required field check
        if (!title || !description || !rent || !category || !city) {
            return res.status(400).json({ message: "All required fields must be provided." });
        }

        if (!req.files?.image1 || !req.files?.image2 || !req.files?.image3) {
            return res.status(400).json({ message: "All 3 images are required." });
        }

        // Upload images in parallel
        const [image1, image2, image3] = await Promise.all([
            uploadOnCloudinary(req.files.image1[0].path),
            uploadOnCloudinary(req.files.image2[0].path),
            uploadOnCloudinary(req.files.image3[0].path),
        ]);

        if (!image1 || !image2 || !image3) {
            return res.status(400).json({ message: "Failed to upload all images." });
        }

        // Create listing
        const listing = await listingModel.create({
            title,
            description,
            rent,
            category,
            landMark,
            city,
            image1,
            image2,
            image3,
            host
        });

        // Update user listings
        const user = await userModel.findByIdAndUpdate(
            host,
            { $push: { listing: listing._id } },
            { returnDocument: "after" }
        );

        if (!user) {
            return res.status(400).json({ message: "User not found!" });
        }

        return res.status(201).json(listing);

    } catch (error) {
        console.log("listing create error:", error);
        return res.status(500).json({ error: error.message });
    }
};




// on hand working but not check better validation
// export const addListing = async (req, res) => {
//       try {
//         const host = req.userId;

//         const {title, description, rent, category, landMark, city} = req.body;
//         const image1 = await uploadOnCloudinary(req.files.image1[0].path)
//         const image2 = await uploadOnCloudinary(req.files.image2[0].path)
//         const image3 = await uploadOnCloudinary(req.files.image3[0].path)

//         const listing =await listingModel.create({
//            title,
//            description,
//            rent,
//            category,
//            landMark,
//            city,
//            image1,
//            image2,
//            image3,
//            host
//         })

//         const user = await userModel.findByIdAndUpdate(host,{$push:{listing:listing._id}}, {new:true})
//          if(!user){
//             return res.status(400).json({
//                 message:"user not found!"
//             })
//          }

//        return res.status(201).json(listing)
        
        
//       } catch (error) {
//         console.log(`listing create error ${error}`)
//       }
// }


export const getListing = async (req, res) => {
   try {
    const listing = await listingModel.find().sort({createdAt: -1})

     return res.status(200).json(listing)
    
   } catch (error) {
        console.log("listing get error:", error);
        return res.status(500).json({ error: error.message });
   }
}


export const findListing = async (req, res) => {
     try {
        const {id} = req.params;

        const listing = await listingModel.findById(id)
        if(!listing){
        return res.status(404).json({
          message:"listing not found"
         })
        }

        return res.status(200).json(listing)
        
     } catch (error) {
        return res.status(500).json({
          message:(`get id listing error ${error}`)
         })
     }
}

export const updateListing = async (req, res) => {
      try {
        let image1;
        let image2;
        let image3;
        
        const {id} = req.params;

        const {title, description, rent, category, landMark, city} = req.body;
         
        if(req.files.image1){
         image1 = await uploadOnCloudinary(req.files.image1[0].path)
        }
        
       if(req.files.image2){
         image2 = await uploadOnCloudinary(req.files.image2[0].path)
       }
       
       if(req.files.image3){
         image3 = await uploadOnCloudinary(req.files.image3[0].path)
       }

        let listing =await listingModel.findByIdAndUpdate(id, {
           title,
           description,
           rent,
           category,
           landMark,
           city,
           image1,
           image2,
           image3,
        }, {new:true})



       return res.status(201).json(listing)
        
        
      } catch (error) {
        console.log(`listing create error ${error}`)
      }
}


export const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;

    const listing = await listingModel.findByIdAndDelete(id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found!"
      });
    }

    const user = await userModel.findByIdAndUpdate(
      listing.host,
      {
        $pull: { listing: listing._id }
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found!"
      });
    }

    return res.status(200).json({
      message: "Listing deleted successfully!"
    });

  } catch (error) {
    return res.status(500).json({
      message: `delete listing error ${error.message}`
    });
  }
};


export const ratingListing = async (req, res) =>  {
    try {
      const {id} = req.params
      const {ratings} = req.body
      
      const listing = await listingModel.findById(id)
       if(!listing){
        return res.status(404).json({
          message:"listing not found"
         })
        }

        listing.ratings = Number(ratings)
        await listing.save()

         return res.status(200).json({ratings:listing.ratings})

    } catch (error) {
       return res.status(500).json({
      message: `rating listing error ${error.message}`
    });
    }
}

export const search = async (req, res) => {
   try {
    const {query} = req.query;
    if(!query){
        return res.status(404).json({
          message:"search query is required"
         })
        }

        const listing = await listingModel.find({
           $or : [
              {landMark: {$regex:query, $options: "i"}},  
              //$options: "i" -small and capital both work
              {city: {$regex:query, $options: "i"}},
              {title: {$regex:query, $options: "i"}},
              {category: {$regex:query, $options: "i"}},

           ],
        })

        return res.status(200).json(listing)
    
   } catch (error) {
      return res.status(500).json({
          message:`search error ${error}`
         })
   }
}