import { useContext } from "react"
import { FaArrowLeftLong } from "react-icons/fa6"
import { useNavigate } from "react-router-dom"
import { userDataContext } from "../Context/UserContext"
import Card from "../components/Card"

const MyListing = () => {
  const navigate = useNavigate()
  const { userData } = useContext(userDataContext)

  return (
    <div className="w-screen min-h-screen flex items-center justify-start flex-col gap-10 relative">

      <div className="w-12 h-12 cursor-pointer bg-[red] absolute top-[10%] left-5 rounded-full flex items-center justify-center">
        <FaArrowLeftLong
          size={25}
          color="white"
          onClick={() => navigate("/")}
        />
      </div>

      <div className="w-[50%] h-[10%] border-2 border-[#908c8c] p-4 flex items-center justify-center text-nowrap text-[30px] rounded-md text-[#613b3b] font-semibold mt-5 md:w-150">
        MY LISTING
      </div>

      <div className="w-full h-[90%] flex items-center justify-center gap-6 flex-wrap mt-8">

        {userData.listing.length === 0 ? (
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-semibold text-gray-500">
              No Listings Found
            </h2>

            <button
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Add Your First Listing
            </button>
          </div>
        ) : (
          userData.listing.map((list) => (
            <Card
              key={list._id}
              title={list.title}
              landMark={list.landMark}
              city={list.city}
              image1={list.image1}
              image2={list.image2}
              image3={list.image3}
              rent={list.rent}
              id={list._id}
              isBooked={list.isBooked}
              host={list.host}
              ratings={list.ratings}
            />
          ))
        )}

      </div>
    </div>
  )
}

export default MyListing