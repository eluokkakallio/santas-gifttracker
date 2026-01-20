import { useState } from 'react'

const GiftDetails = ({gift, onDelete, onEdit}) => {
  const [edit, setEdit] = useState(false)

  return (
    <li
      style={{
        border: "1px solid #59542b",
        marginBottom: "10px",
        padding: "10px",
        borderRadius: "10px",
        listStyleType: "none",
        backgroundColor: "#f0e68c",
        width: "60%"
      }} >
      <h2>{gift.name} wishes {gift.gift}</h2>
      <p>Location: {gift.location}</p> <p>Priority: {gift.priority}</p>
      <p>Production Status: {gift.productionStatus}</p>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}> Delete </button>
    </li>
  )
}

export default GiftDetails