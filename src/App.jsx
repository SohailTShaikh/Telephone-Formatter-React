import { useState } from "react"

export default function App() {

  const [message, setMessage] = useState(false);
  const [content, setContent] = useState("");

  function handleNumber(e) {
    const rawDigits = e.target.value.replace(/\D/g, "");

    if (rawDigits.length > 10) {
      setMessage(true);
      return;
    }

    setMessage(false);

    let formatted = "";

    if (rawDigits.length > 0 && rawDigits.length < 3) {
      formatted = `+(${rawDigits}`;
    } 
    else if (rawDigits.length === 3) {
      formatted = `+(${rawDigits})`;
    } 
    else {
      formatted = `+(${rawDigits.slice(0, 3)})`;

      if (rawDigits.length > 3) {
        formatted += ` ${rawDigits.slice(3, 6)}`;
      }

      if (rawDigits.length > 6) {
        formatted += `-${rawDigits.slice(6, 10)}`;
      }
    }

    setContent(formatted);
  }


  return (
    <>
      <div className="flex justify-center text-4xl font-bold mt-3 shadow-md p-3">Telephone Formatter</div>
      <div className="w-fit mx-auto flex flex-col mt-5 bg-white gap-2 shadow-md p-5">
        <div>Phone number</div>
        <input onChange={handleNumber} value={content} className="border-2 border-blue-500 rounded-2xl w-100 p-3" type="text" placeholder="Enter number"></input>
        <div>Enter a 10-digit phone number. Format: +(123) 456-7890</div>
        {message &&
          <div className="text-red-800">
            Please enter a valid 10-digit phone number
          </div>
        }
      </div>
    </>

  )
}