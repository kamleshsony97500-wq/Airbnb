import bookingModel from "../model/booking.model.js";
import listingModel from "../model/listing.model.js";
import userModel from "../model/user.model.js";

export const createBooking = async (req, res) =>  {
    try {
        let {id} = req.params;

        let {checkIn, checkOut, totalRent} = req.body;

        let listing = await listingModel.findById(id)
        if(!listing){
            return res.status(404).json({
                message:"listing is not found!"
            })
        }

        if(new Date(checkIn) >= new Date(checkOut)){
            return res.status(400).json({
                message:"Invalid checkIn/checkOut date!"
            })
        }

        if(listing.isBooked){
            return res.status(400).json({
                message:"Listing is already Booked!"
            })
        }
     
        let booking = await bookingModel.create({
           checkIn,
           checkOut,
           totalRent,
           host:listing.host,
           guest:req.userId,
           listing:listing._id
        })

        await booking.populate("host", "email")

        let user = await userModel.findByIdAndUpdate(req.userId, {
            $push:{booking:listing}
        }, {new:true})

         if(!user){
            return res.status(404).json({
                message:"User is not found!"
            })
        }

        listing.guest = req.userId
        listing.isBooked = true
        await listing.save()

         return res.status(201).json(booking)

    } catch (error) {
        return res.status(500).json({
         message:`booking error ${error}`
        })
    }
}

export const cancelBooking = async (req, res) => {
      try {
        const {id} = req.params;
        const listing = await listingModel.findByIdAndUpdate(id, {isBooked:false})

        const user = await userModel.findByIdAndUpdate(listing.guest, {
            $pull:{booking:listing._id}
        }, {new:true})

        if(!user){
            return res.status(404).json({
                message:"User is not found!"
            })
        }

        return res.status(200).json({message:"booking cancel"})
        
      } catch (error) {
        return res.status(500).json({
         message:`booking cancel error ${error}`
        })
      }
}