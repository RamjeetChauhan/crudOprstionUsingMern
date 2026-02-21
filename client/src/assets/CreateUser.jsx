import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreateUser = () => {
  const[name,setName]= useState()
  const[email,setEmail]= useState()
  const[age,setAge]= useState()
  const navigate = useNavigate()


    const Submit = (e)=>{
      e.preventDefault();
      axios.post("http://localhost:3000/create",{name, email, age})
      .then(result=>{
        console.log(result)
        navigate('/')
      })
      .catch(err=> console.log(err))
    } 
  return (
    <div className='d-flex vh-100 bg-success bg-opacity-100 justify-content-center align-item-center'>
       <div className='w-50 bg-white rounded p-3'>
       
    <div>
       <form action="" onSubmit={Submit}>
        <h2>Add USer</h2>
        <div className=''>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder='Enter Name' className='form-control'  onChange={(e) =>setName(e.target.value)}/>
        </div>
        <div className=''>
            <label htmlFor="email">Email</label>
            <input type="text" placeholder='Enter Email' className='form-control' onChange={(e) =>setEmail(e.target.value)} />
        </div>
        <div className=''>
            <label htmlFor="age">Age</label>
            <input type="text" placeholder='Enter Age' className='form-control' onChange={(e) =>setAge(e.target.value)}/>
        </div>
        <br />
        <button className='btn btn-success' type="submit"> Submit</button>
       </form>
    </div>
    </div>
    </div>
  )
}

export default CreateUser