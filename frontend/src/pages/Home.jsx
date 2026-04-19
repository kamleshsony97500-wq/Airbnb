import { useContext } from 'react'
import Nav from '../components/Nav'
import { listingDataContext } from '../Context/ListingContext'
import Card from '../components/Card'

const Home = () => {
  const { listingData, setListingData, newListingData, setNewListingData} = useContext(listingDataContext)
  return (
    <div>
      <Nav/>

      <div className="w-full px-4 mt-60 md:mt-42 flex flex-wrap justify-center gap-6">
      {newListingData.map((list)=>(
        <Card title={list.title} landMark={list.landMark} city={list.city}
        image1={list.image1} image2={list.image2} image3={list.image3}
        rent={list.rent} id={list._id} ratings={list.ratings} isBooked={list.isBooked}
         host={list.host} />
        
      ))}
      </div>
      <br />
    </div>
  )
}

export default Home
