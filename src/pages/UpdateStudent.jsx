import React,{useState,useEffect} from 'react'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const UpdateStudent = () => {
    const[name,setName] = useState("")
    const[email,setEmail] = useState("")
    const[mobile,setMobile] = useState("")
    const[department,setDepartment] = useState("")
    const[course,setCourse] = useState("")

    const {id} = useParams()

    const navigate = useNavigate()

    useEffect(()=>{
        axios.get(`http://localhost:3000/users/${id}`)
        .then(x=>{
            setName(x.data.name)
            setEmail(x.data.email)
            setMobile(x.data.mobile)
            setDepartment(x.data.department)
            setCourse(x.data.course)
        })
    },[])

    function handleUpdate(e){
        e.preventDefault()
        const newData = {name,email,mobile,department,course}
        axios.put(`http://localhost:3000/users/${id}`,newData)
        .then(()=>{
            toast.success("Updated...")
            navigate("/viewstudent")
        })
        .catch(err=>toast.error("Failed to update"))
    }
    
  return (
    <>
        <Navbar/>
        <center><h1>Update Student</h1></center>
         <center>
            <div className="form-container">
            <form onSubmit={handleUpdate}>
                <input 
                type="text" 
                placeholder='Enter Name' 
                value={name}
                onChange={(e)=>{setName(e.target.value)}}
                required/>
                <br/>

                <input 
                type="email" 
                placeholder="Enter Email" 
                value={email}
                onChange={(e)=>{setEmail(e.target.value)}}
                required/>
                <br/>

                <input 
                type="text" 
                placeholder='Enter Mobile No' 
                value={mobile}
                onChange={(e)=>{setMobile(e.target.value)}}
                required/>
                <br/>

                <input 
                type="text" 
                placeholder='Enter Department' 
                value={department}
                onChange={(e)=>{setDepartment(e.target.value)}}
                required/>
                <br/>
        
                <input 
                type="text" 
                placeholder='Enter Course' 
                value={course}
                onChange={(e)=>{setCourse(e.target.value)}}
                required/>
                <br/><br/>
                
                <button className='view-btn'>UPDATE</button>

            </form>
            </div>
        </center>
    </>
  )
}

export default UpdateStudent