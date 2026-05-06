import React, { useContext } from 'react'
import UserStore from '../store/UserStore';

const ComponentA = () => {
    const globalData=useContext(UserStore);
  return (
    <div>
      <h2>This is {globalData.name} and Batch-{globalData.batch}</h2>
    </div>
  )
}

export default ComponentA;
