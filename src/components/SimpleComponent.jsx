import React from 'react'
import HOC from './HOC'


const SimpleComponent = (props) => {
  console.log('IN simple',props)
  return (
    <div>I'm Counter here</div>
  )
}
export default SimpleComponent