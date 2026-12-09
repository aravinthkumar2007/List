import React from 'react'

const Header = (props) => {
  return (
    <div>

      <h1>{props.cname.toUpperCase()}</h1>
      <p>{props.aname}</p>

      {props.data.map((item) => {
        return (
          <div key={item.sno}>
            <h2>{item.name}</h2>
            <p>{item.hrs}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Header