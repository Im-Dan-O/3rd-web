import {useState, useRef, forwardRef, useImperativeHandle} from 'react';

export const LoginModal = forwardRef(
    (props, ref) => {
        const [isOpen,setIsOpen] = useState(false)
        const modalRef = useRef(null)
        useImperativeHandle(ref, () => ({
            openModal: () =>{
                    setIsOpen(true)},
            closeModal: () => {
                    setIsOpen(false)}
        }), [])
        return(
            <div>
                {isOpen&&(
                    <div ref={modalRef}
                    style={{position: 'fixed', top: '50$', left: '50%', transform:'translate(-50%,-50%)', padding: '20px', backgroundColor: 'lightgray', border: '1px solid #ccc', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
                        <h2>Login</h2>
                        <form>
                            <div style={{marginBottom: '10px'}}>
                                <label htmlFor='username'>Username:</label>
                                <input type='text' id='username' name='username' style={{marginLeft: '10px'}}></input> 
                            </div>
                        </form>
                    </div>
                )}
            </div>
        )
    }
)

export default LoginModal;