import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0);
  const [value, setValue] = useState(null);
  const inputRef = useRef();

  const increment = () => {
    let newcount = count + (value || 1);
    setCount(newcount);
    localStorage.setItem('count', newcount);
  }

  const decrement = () => {
    let newcount = count - (value || 1);
    setCount(newcount);
    localStorage.setItem('count', newcount);
  }

  const handelSave = (e) => {
    e.preventDefault();
    const inputValue = Number(inputRef.current.value);
    setValue(inputValue);
    localStorage.setItem('value', inputValue);
    inputRef.current.value = '';
  }

  const reset = () => {
    setCount(0);
    setValue(null);
    localStorage.removeItem('count');
    localStorage.removeItem('value');
  }

  useEffect(() => {
    const savedCount = JSON.parse(localStorage.getItem('count')) || 0;
    const savedValue = JSON.parse(localStorage.getItem('value')) || null;
    setValue(savedValue);
    setCount(savedCount);
  }, []);

  return (
    <>
      <div className='main'>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h1 className='text-center fw-bold text-white'>The Counter...</h1>
            </div>
          </div>
        </div>
        <div className="container mt-5">
          <div className="row justify-content-center align-items-center">
            <div className="col-6 d-flex justify-content-center align-items-center">
              <div >
                <div className='timer-box'>
                  <h2 className='text-white'>Count: {count}</h2>
                </div>
                <form action="" onSubmit={handelSave} className='my-2 d-flex align-items-center'>
                  <input placeholder="Enter your number..." className="input" name="value" type="number" ref={inputRef}></input>
                  <button className="button ms-2 mb-0">
                    <span className="button_lg">
                      <span className="button_sl"></span>
                      <span className="button_text">Save</span>
                    </span>
                  </button>
                </form>
                <div className='d-flex justify-content-between my-2'>
                  <button className='button1' onClick={increment}> Increment
                    <span></span>
                  </button>
                  <button className='button1 ms-2' onClick={decrement}> Decrement
                    <span></span>
                  </button>
                </div>
                <div>
                  {
                    value ? <p className='text-success'>Your Count will Increment and Decrement by {value}</p> : null
                  }
                </div>
                {
                  (count !== 0 || value !== null)
                    ? <div className='d-flex justify-content-center my-2'>
                      <button className='button1' onClick={reset}> Reset
                        <span></span>
                      </button>
                    </div>
                    : null
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App