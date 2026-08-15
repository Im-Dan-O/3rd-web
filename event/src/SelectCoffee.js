import React from 'react';

function SelectCoffee(props) {
    const [name, setName] = React.useState("")
    const coffees = ["아메리카노","아이스라떼","바닐라라떼","에스프레소"]

    const options = coffees.map((coffee,idx) => {
        return <option key={idx}>{coffee}</option>
    })

    const handleCoffee = (e) =>{
        setName(e.target.value)
    }

    return (
        <>
        <div>
            <select onChange={handleCoffee}>
                {options}
            </select>
        </div>
        <p><h2>{name}</h2></p>
        </>
    );
}

export default SelectCoffee;