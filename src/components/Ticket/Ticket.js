import React, { useState } from 'react'
import './Ticket.css'

export default function Ticket(props) {

    const [userName, setUserName] = useState('')
    const [userPhone, setUserPhone] = useState('')
    const [hour, setHour] = useState('')
    const [day, setDay] = useState('')

    const [originCities, setOriginCities] = useState([
        'Tehran', 'Shiraz', 'Isfahan', 'Mashhad'
    ])
    const [destinationCities, setDestinationCities] = useState([
        'Ahwaz', 'Tbriz', 'Yazd', 'Bandarabbas'
    ])
    const[originSelected, setOriginSelected] = useState('')
    const[destinationSelected, setDestinationSelected] = useState('')
    const[showTicket, setShowTicket] = useState(false)



    const userNameHandler = (e) => {
        setUserName(e.target.value)
    }

    const userPhoneHandler = (e) => {
        setUserPhone(e.target.value)
    }



    const originHandler = (e) => {
        setOriginSelected(e.target.value)

        let myCity = setOriginSelected

        if(originSelected == ['Shiraz']) {
            setHour('10 Am')
            setDay('Saturday')
        }

        if(myCity === 'Tehran') {
            setHour('6 Pm')
            setDay('Sunday')
        }

        if(myCity === 'Mashhad') {
            setHour('7 Am')
            setDay('Monday')
        }

        if(myCity === 'Isfahan') {
            setHour('6 Am')
            setDay('Friday')
        }
    }

    const destinationHandler = (e) => {
        setDestinationSelected(e.target.value)
    }

    const submitHandler = (e) => {
        setShowTicket(true)
    }


    return (
        <>
        {showTicket ? (
            <div className='showticket'>
                <div className='origin'>
                    <h2>Origin:</h2>
                    <span>{originSelected}</span>
                </div>
                <div className='destination'>
                    <h2>Destination:</h2>
                    <span>{destinationSelected}</span>
                </div>
                <div className='hour'>
                    <h2>Hour:</h2>
                    <span>{hour}</span>
                </div>
                <div className='day'>
                    <h2>Day:</h2>
                    <span>{day}</span>
                </div>
            </div>
        ) : (
            <div className='container'>
            <div className='col-md-6 box'>
                <input
                    className='fnameInput'
                    placeholder='Your Name'
                    value={userName}
                    onChange={(e) => userNameHandler(e)} />
            </div>

            <div className='col-md-6 box'>
                <input
                    className='phoneInput'
                    placeholder='Phone Number'
                    value={userPhone}
                    onChange={(e) => userPhoneHandler(e)} />
            </div>

            <div className='col-md-6 box'>
                <select className='originSelect'placeholder='origin'  onSubmit={(e) => originHandler(e)}>
                    {originCities.map(city => (
                        <option value={city}>{city}</option>
                    ))}
                </select>
            </div>
            <div className='col-md-6 box'>
                <select className='destinationSelect' onSubmit={(e) => destinationHandler(e)}>
                    <option value="-1">Please Select Your Destination...</option>
                    {destinationCities.map(city => (
                        <option value={city}>{city}</option>
                    ))}
                </select>
            </div>
            <div className='col-md-12 box'>
                <button className='btn' onClick={(e) => submitHandler(e)}>Book a ticket</button>
            </div>
        </div >
        )}
        </>
       
    )
}
