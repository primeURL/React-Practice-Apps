import React from 'react'
import withStyles from './withStyles'
const SimpleComponent = ({style}) => {
    console.log('sim_c',style)
  return (
    <div style={style}>SimpleComponent</div>
  )
}

// export default SimpleComponent
export default withStyles(SimpleComponent)