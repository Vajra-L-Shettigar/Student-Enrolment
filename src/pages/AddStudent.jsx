import React,{useState} from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const AddStudent = () => {
    const navigate = useNavigate()
    const[name,setName] = useState("")
    const[email,setEmail] = useState("")
    const[mobile,setMobile] = useState("")
    const[department,setDepartment] = useState("")
    const[course,setCourse] = useState("")
    
    function handleForm(e){
        e.preventDefault()
        const data = {name,email,mobile,department,course}
        axios.post("http://localhost:3000/users",data)
        .then(()=>{
            toast.success("Student Added...")
            setName("")
            setEmail("")
            setMobile("")
            setDepartment("")
            setCourse("")
            navigate("/viewstudent")
        })
        .catch(err=>toast.error("Failed to add..."))
    }
  return (
    <>
        <Navbar/>
        <center><h1>Add Student Details</h1></center>

        <center>
            <div className="form-container">
            <form onSubmit = {handleForm}>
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
                
                <button>ADD</button>

            </form>
            </div>
        </center>
    </>
  )
}

export default AddStudent