import React, { useEffect } from 'react'
import DtiHeader from './../components/DtiHeader';
import { useState } from 'react';

export default function DtiPage02() {
  const [title, setTitle] = useState('');
  const [fullname, setFullname] = useState('');
  const [faculty, setFaculty] = useState('');
  const [showWelcome, setShowWelcome] = useState('');

  const handleInputChange = (e) => {
    if(title=='' || fullname=='' || faculty==''){
      return;
    }
    setShowWelcome(`สวัสดีคุณ ${title} ${fullname} คณะ ${faculty}`);
  }

  useEffect(() => {
    handleInputChange();
  }, [title, fullname, faculty]);

  const handleWelcomeClick = () => {
    //validate
    if(title=='' || fullname=='' || faculty==''|| faculty=='-'){
      alert('กรุณาตรวจสอบการป้อนและเลือกข้อมูลให้ครบถ้วน');
      return;
    }
    setShowWelcome(`สวัสดีคุณ ${title} ${fullname} คณะ ${faculty}`);
  }

  return (
    <div>
      <DtiHeader title='DTI PAGE B' detail = 'HEY >>'/>
        <div className='mt-10 text-center text-blue-600 text-2xl font-bold'>
        การจัดการ State กับ Form
        </div>

        <div className='mt-10 w-8/12 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col'>
          <label>คำนำหน้า</label>
          <div className='flex gap-2 mt-2 mb-5'>
            <input onChange={(e) => setTitle(e.target.value)} 
                   type="radio" name='dtiTitle' value="นาย" /> นาย
            <input onChange={(e) => setTitle(e.target.value)}
                   type="radio" name='dtiTitle' value="นาง" /> นาง
            <input onChange={(e) => setTitle(e.target.value)}
                   type="radio" name='dtiTitle' value="นางสาว" /> นางสาว
          </div>
          <label>ป้อนชื่อ</label>
          <input  value={fullname} onChange={(e) => setFullname(e.target.value)}
                  type="text" className='border border-gray-400 p-2 mt-2 mb-5 rounded' />
          <label>คณะ</label>
          <select value={faculty} onChange={(e) => setFaculty(e.target.value)}
                  className='border border-gray-400 p-2 mt-2 mb-5 rounded'>
            <option value="">กรุณาเลือกคณะ</option>
            <option value="ศิลปศาสตร์และวิทยาศาสตร์">ศิลปศาสตร์และวิทยาศาสตร์</option>
            <option value="บริหารุรกิจ">บริหารุรกิจ</option>
            <option value="วิศวกรรมศาสตร์">วิศวกรรมศาสตร์</option>
            <option value="นิติศาสตร์">นิติศาสตร์</option>
          </select>
          <button onClick={handleWelcomeClick}
                  className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
            WELCOME
          </button>
          <h1 className='text-center font-bold text-3xl text-red-500 mt-10'>
            {showWelcome}
          </h1>
        </div>
    </div>
    
  )
}
