import { useState } from "react";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { useNavigate } from 'react-router-dom'
import { FaArrowLeftLong } from "react-icons/fa6";
import { useContext } from "react";
import { authDataContext } from "../Context/AuthContext";
import axios from "axios";
import { userDataContext } from "../Context/UserContext";
import { toast } from "react-toastify";

const SignUp = () => {
  const [show, setShow] = useState(false)
  const navigate = useNavigate()
  const {serverUrl, loading, setLoading} = useContext(authDataContext)
  const {userData, setUserData} = useContext(userDataContext)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSignUp = async (e) =>{
    setLoading(true)
    e.preventDefault()
      try {
        const result = await axios.post(serverUrl+"/api/auth/signup", {
          name,
          email,
          password
        }, {withCredentials:true})
        // console.log(result)
        setLoading(false)
        setUserData(result.data)
        navigate("/")
        toast.success("Signup Successfully!")
        
      } catch (error) {
        console.log(error)
         setLoading(false)
          toast.error(error.response.data.message)
      }
  }
  
  return (
    <div className='w-screen h-screen flex items-center justify-center relative'>
      <div className="w-12 h-12 cursor-pointer bg-[red] absolute top-[10%] left-5 rounded-full flex items-center justify-center"><FaArrowLeftLong size={25} color="white" 
      onClick={()=>navigate("/")}/></div>

     <form className='w-[90%] max-w-225 h-100 flex items-center justify-center flex-col md:items-start gap-3' onSubmit={handleSignUp}>
        <h1 className='text-[30px] text-black'>Welcome to Airstar</h1>

        <div className='w-[90%] flex items-start justify-start flex-col gap-2 mt-7'>
            <label htmlFor="name" className='text-[20px]'>UserName</label>
            <input type="text" id='name' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'
            required
            value={name}
            onChange={(e)=>setName(e.target.value)}/>
        </div>

        <div className='w-[90%] flex items-start justify-start flex-col gap-2'>
            <label htmlFor="email" className='text-[20px]'>Email</label>
            <input type="email" id='email' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'
            required
            value={email}
            onChange={(e)=>setEmail(e.target.value)}/>
        </div>
       
        <div className='w-[90%] flex items-start justify-start flex-col gap-2 relative'>
            <label htmlFor="password" className='text-[20px]'>Password</label>
            <input type={show?"text":"password"} id='password' className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5' 
            required
            value={password}
            onChange={(e)=>setPassword(e.target.value)}/>

            {!show && <IoMdEye className="w-5 h-5 absolute right-[12%] bottom-2.5 cursor-pointer"
            onClick={()=>setShow(prev=>!prev)}/>}
             
           {show && <IoMdEyeOff className="w-5 h-5 absolute right-[12%] bottom-2.5 cursor-pointer"
            onClick={()=>setShow(prev=>!prev)}/>}
            
        </div>
        
        <button className='px-12 py-2.5 bg-[#f01f1f] text-white text-[18px] md:px-25 rounded-lg cursor-pointer mt-5' disabled={loading}>
          {loading? "Loading..." : "SignUp"}
        </button>

        <p className="text-[18px]">Already have a account ? <span className="text-blue-600 cursor-pointer text-[19px]" onClick={()=>navigate("/login")}>Login</span></p>
     </form>
    </div>
  )
}

export default SignUp
