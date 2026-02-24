import React, { Component } from 'react'
import "./Ticket.css";

export default class Ticket extends Component {

    constructor(props) {
        super(props)

        this.state = {
            countriesData: {
                Iran: ['shiraz', 'Tabriz', 'Tehran', 'Isfahan'],
                Turkey: ['Istanbul', 'Ezmir', 'Ankara', 'Antaliya'],
                US: ['Los Angles', 'San Diego', 'Chicago'],
            },
            mainCountryCities: []
        }
        this.selectHandler = this.selectHandler.bind(this)
    }

    selectHandler(event) {
        let mainCountry = event.target.value

        if (mainCountry === '-1') {
            this.setState({
                mainCountryCities: []
            })
        } else {
            let mainCountryCities = this.state.countriesData[mainCountry]
            this.setState({
                mainCountryCities: mainCountryCities
            })
        }

    }


    render() {
        return (
            <div className='container'>
                <div className='col-md-6 box'>
                    <input className='fnameInput' placeholder='First Name' />
                </div>

                <div className='col-md-6 box'>
                    <input className='lnameInput' placeholder='Last Name' />
                </div>

                <div className='col-md-6 box'>
                    <input className='phoneInput' placeholder='Phone Number' />
                </div>

                <div className='col-md-6 box'>
                    <input className='emailInput' placeholder='Email Addrress' />
                </div>

                <div className='col-md-6 box'>
                    <select className='countrySelect' onChange={this.selectHandler}>
                        <option value="-1">Please Select...</option>
                        <option className='option' value="Iran">Iran</option>
                        <option className='option' value="Turkey">Turkey</option>
                        <option className='option' value="US">United State</option>
                    </select>
                </div>
                <div className='col-md-6 box'>
                    <select className='citySelect'>
                        {this.state.mainCountryCities.length ? this.state.mainCountryCities.map(city => (
                            <option value={city}>{city}</option>
                        )) : (
                            <option value='-1'>Please Select...</option>
                        )}
                    </select>
                </div>
                <div className='col-md-12 box'>
                    <button className='btn'>Book a ticket</button>
                </div>
            </div>
        )
    }
}
