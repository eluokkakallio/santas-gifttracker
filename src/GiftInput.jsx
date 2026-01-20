import {useState, useEffect} from 'react';

const GiftInput = ({onSubmit, edit}) => {
    const [gift, setGift] = useState('');
    const [id, setId] = useState('');
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [priority, setPriority] = useState('');

    const hanldeSubmit = () => {

        onSubmit({
            id,
            name,
            gift,
            location,
            priority,
            productionStatus: "Not started"
        });
        setId('');
        setGift('');
        setName('');
        setLocation('');
        setPriority('');
    }

    useEffect(() => {
        if (edit) {
            setId(edit.id)
            setName(edit.name)
            setGift(edit.gift)
            setLocation(edit.location)
            setPriority(edit.priority)
        }
    }, [edit])


    return <form
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px" ,
                    backgroundColor: "#f0e68c",
                    border: "1px solid #59542b",
                    width: "60%",
                    padding: "10px 20px 30px 20px",
                    borderRadius: "10px"
                }}
                onSubmit={event => {
                    event.preventDefault();
                    hanldeSubmit();
            }}>


    <h2 style = {{color: "#1d2b21"}}>
        {edit ? 'Edit' : 'Add a new wish'}</h2>
    <input required value={name} type="text" placeholder="Kid's name" onChange={e => setName(e.target.value)} />
    <input required value={gift} placeholder="Gift" onChange={e => setGift(e.target.value)}/>
    <input required value={location} placeholder="Location" onChange={e => setLocation(e.target.value)}/>

    <select required name="priority" value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="" default disabled >Choose priority </option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
    </select>
    <button id="submit" type="submit">{edit ? 'Save changes' : 'Add'}</button>
  </form>
}

export default GiftInput;