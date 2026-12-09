import React from 'react'

const Head = (props) => {
  return (
    <div>
      <p>{props.bname}</p>
      <h2>{props.dname}</h2>
      <p>{props.ename}</p>

      {props.values.map((item) => {
        return (
          <div key={item.sno}>
            <h2>{item.name}</h2>
            <p>{item.simple}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Head