import { useState } from 'react'
import GiftDetails from './GiftDetails.jsx'
import GiftInput from './GiftInput.jsx'
import backgroundImage from './assets/christmas-wallpaper.png'

import './App.css'
import Countdown from './Countdown.jsx'


function App() {
  const [gifts, setGifts] = useState([])
  const [editGift, setEditGift] = useState(null)
  const [edit, setEdit] = useState(false)


  const addGift = (gift) => {
    if(gift.id) {
      let currentGifts = [...gifts]
      currentGifts = currentGifts.map((g) => {
        if (g.id === gift.id) {
          return gift;
        }

        return g
      })

      setGifts(currentGifts)
    } else {
      gift.id = crypto.randomUUID(),
      setGifts([gift, ...gifts])
    }

    setEditGift(null);

  }

  const clickDeleteHandler = (deleteId) => {
    setGifts(gifts.filter(gift => gift.id !== deleteId))
  }

  return (
    <div style={{backgroundImage: `url(${backgroundImage})`,
                  backgroundSize: 'cover',
                  minHeight: '100vh',
                  width: '100%',}}
                  className="app">

      <h1 style={{color: 'white',
                  backgroundColor: 'rgba(30, 33, 29, 0.5)',
                  padding: '20px',
                  width: 'fit-content',
                  margin: '0 auto',
      }}
        >Presents for kids</h1>

      <div style= {{display: "flex",
                    justifyContent: "space-around",
                    gap: "20px",
                    alignItems: "center",}}>
        <GiftInput onSubmit={addGift} edit={editGift} />
        <Countdown targetDate="2026-12-24T00:00:00" />
      </div>

      <ul>
        {gifts.map((gift) => (
          <GiftDetails
            key={gift.id}
            gift={gift}
            onDelete={() => clickDeleteHandler(gift.id)}
            onEdit={() => setEditGift(gift)}
            />
        ))}
      </ul>
    </div>
  )
}

export default App
