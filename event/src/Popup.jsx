import {useState} from 'react';

function Popup(props) {
    const [showPopup, setShowPopup] = useState(false)
    const togglePopup = () => {
        if (showPopup === false) {
            setShowPopup(true)
        } else{
            setShowPopup(false)
        }
    }
    return (
        <div>
            <button onClick={togglePopup}> 열기 </button>
                {showPopup ? (
                    <div>
                    <div>Success!</div>
                    <button onClick={togglePopup}>닫기</button>
                    </div>
                    ) : null}
        </div>
    );
}

export default Popup;