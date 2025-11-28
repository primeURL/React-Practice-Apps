import React from 'react'

const withStyles = (Component) => {
    
    return (props) => {
        console.log('props',props)
        const style = {color : 'red', margin : '1rem'}
        return (
            <Component style={style} {...props}/>
        )
    }
}

export default withStyles