import { useState } from 'react'

const GiftDetails = ({gift, onDelete, onEdit}) => {
  const [edit, setEdit] = useState(false)
  const [productionStatus, setProductionStatus] = useState("")

  return (
    <li
      style={{
        border: "1px solid #59542b",
        marginBottom: "10px",
        padding: "10px",
        borderRadius: "10px",
        listStyleType: "none",
        backgroundColor:
        gift.priority == "high" ? "#db3232":
        "#f0e68c",
        width: "60%"
      }} >
      <h2>{gift.name} wishes {gift.gift}</h2>
      <p>Location: {gift.location}</p> <p>Priority: {gift.priority}</p>
      <select name="productionStatus" value={productionStatus} onChange={e => setProductionStatus(e.target.value)}>
        <option value="Not_started"> Not started </option>
        <option value="in_progress"> In progress </option>
        <option value="done"> Done </option>
      </select>
      <div style= {{display: "flex",
                  justifyContent: "center",
                  gap:"5px",
                  padding: "10px"}}>
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete}> Delete </button>
      </div>

    </li>
  )
}

export default GiftDetails