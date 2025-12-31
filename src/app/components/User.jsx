"use client";

import React, { useState } from 'react'

const User = () => {

    const [data,setdata] = useState({
        "name" : "",
        "age" : ""
    });

    const [list,setlist] = useState([]);

    const [edit,setedit] = useState({
        "editname" : "",
        "editage" : ""
    });

    const handleChange = (e) => {
        setdata({...data,[e.target.name]: e.target.value});
    }

    const handleChange2 = (e) => {
        setedit({...edit,[e.target.name]: e.target.value});
    }

    const handleAdd = () => {
        if(!data.name || !data.age) {
            alert("Please enter a valid input.");
        }

        if(data) {
            setlist([...list,{data,active: true}]);
            setdata({name : "",age: ""});
        }
    }

    const handleToggle = (index) => {
        setlist(list.map((item,i) => i === index ? {...item,active: !item.active} : item));
    }

    const handleEdit = (index) => {
        setedit([...edit,list[index]]);
    }

    const handleSave = (index) => {
        if(edit) {
            setlist([...list,...edit]);
            setedit({editname : "",editage : ""});
        }
    }



  return (
    <div className='w-full h-[775px] bg-gray-200 flex flex-col justify-center items-center'>
        {/* interface-container */}
        <div className='w-[900px] min-h-[600px] bg-white rounded-xl'>
            {/* title */}
            <div className='mt-5'>
                <p className='text-2xl text-center font-semibold'>User Management</p>
            </div>

            {/* input-fields */}
            <div className='px-5 flex gap-3 mt-5'>
                <div>
                    <input className='w-[700px] h-[40px] border-2 border-black rounded-md pl-3' type="text" name='name' value={data.name} placeholder='Name' onChange={handleChange} />
                </div>
                <div>
                    <input className='w-[80px] h-[40px] border-2 border-black rounded-md pl-3' type="text" name='age' value={data.age} placeholder='Age' onChange={handleChange} />
                </div>
                <div>
                    <button className='bg-blue-600 text-white px-3 py-2 rounded-md' onClick={handleAdd}>Add</button>
                </div>
            </div>

            {/* card-data */}
            { list.length > 0 ? ( 
                list.map((item,index) => {
                    return <div key={index} className='w-[855px] h-[120px] border-2 border-black ml-5 mt-5 rounded-xl'>
                <div className='flex justify-between'>
                    <div className='p-3'>
                        <p>Name : athul</p>
                        <p>Age : 44</p>
                    </div>
                    <div>
                        <p className={`${item.active ? "bg-green-100 text-green-700" : "bg-red-200 text-red-700"}  w-[90px] h-[30px] font-semibold px-5 rounded-2xl m-3`}>{item.active ? "Active" : "Inactive"}</p>
                    </div>
                </div>
                <div className='flex gap-3 ml-3'>
                    <div>
                        <button className='border-2 px-3 py-1 text-[13px] rounded-md font-semibold transition-all duration-300 hover:bg-black hover:text-white' onClick={() => handleToggle(index)}>Toggle Status</button>
                    </div>
                    <div>
                        <button className='border-2 bg-black text-white px-3 py-1 rounded-md font-semibold text-[14px] transition-all duration-300 hover:bg-white hover:text-black' onClick={() => handleEdit(index)}>Edit</button>
                    </div>
                </div> 
            </div>})
            ) : (<p className='text-xl text-center mt-30 text-gray-500'>Results not found.</p>) }

        </div>

        <div className='w-[900px] h-[70px] bg-white rounded-xl mt-10'>
            <div className='p-3 flex gap-3'>
                <div>
                    <input className='w-[700px] h-[40px] border-2 rounded-md pl-2' type="text" name='editname' value={edit.editage} placeholder='Edit name' onChange={handleChange2} />
                </div>
                <div>
                    <input className='w-[80px] h-[40px] border-2 rounded-md pl-2' type="text" name='editage' value={edit.editage} placeholder='Edit age' onChange={handleChange2} />
                </div>
                <div>
                    <button className='bg-green-500 text-white px-4 py-2 rounded-md' onClick={() => handleSave(index)}>Save</button>
                </div>
            </div>
        </div>

    </div>
  )
}

export default User