import React from 'react'

export default function DtiHeader(props) {
  const {title, detail} = props;

  return (
    <div>
        <h1 className='text-center text-3xl mt-20 font-bold'>
            {title}
        </h1>
        <h3 className='text-center text-xl mt-5'>
            {detail}
        </h3>
        <hr />
    </div>
  )
}
