import "./passgenScreen";
import { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllowed) str += "1234567890";
    if (charAllowed) str += "`~!@#$%^&*";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);
  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed, generatePassword]);

  let passwordRef = useRef(null);
  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current.select();
  };

  return (
    <>
      <div
        style={{
          backgroundColor: "lightgrey",
          justifyContent: "center",
          textAlign: "center",
          width: "60%",
          height: "60%",
          display: "flex",
          marginLeft: "20%",
          marginTop: "5%",
          marginBottom: "5%",
        }}
      >
        <div>
          <div>
            <h3>password Generator</h3>
            <input
              type='text'
              placeholder='password'
              value={password}
              ref={passwordRef}
              readOnly='true'
            />
            <button onClick={copyToClipboard}>Copy</button>
          </div>
          <div>
            <label>Length:{length}</label>
            <input
              type='range'
              min={1}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className='cursor-pointer'
            ></input>
            <label>Numbers</label>
            <input
              type='checkbox'
              value={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
            ></input>
            <label>Characters</label>
            <input
              type='checkbox'
              value={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
            ></input>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
