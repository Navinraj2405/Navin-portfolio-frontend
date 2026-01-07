import { useState, useRef } from "react";
import axios from "axios";
import * as XLSX from "xlsx";

function App() {
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState(false);
  const [emailList, setEmailList] = useState([]);
  const [dragActive, setDragActive] = useState(false); // FIX #1
  const inputRef = useRef(null); // FIX #2

  function handleMsg(e) {
    setMsg(e.target.value);
  }

  function handleFile(e) {
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onload = function (event) {
      const data = event.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const emailList = XLSX.utils.sheet_to_json(worksheet, { header: "A" });
      const totalemail = emailList.map(function (item) {
        return item.A;
      });
      setEmailList(totalemail);
    };
    reader.readAsBinaryString(file);
  }

  function send() {
    setStatus(true);
    axios
      .post("https://bulkmail-backend-7v5b.onrender.com/sendemail", { // FIX #4
        msg: msg,
        emailList: emailList,
      })
      .then(function (data) {
        if (data.data === true) {
          alert("Email sendsuccessfully");
          setStatus(false);
        } else {
          alert("Faild");
        }
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200">
      <header className="bg-blue-600 text-white text-center py-8 shadow-lg">
        <h1 className="text-4xl font-extrabold tracking-wide drop-shadow-lg">
          Bulk Mail Sender
        </h1>
      </header>

      <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl transition-all duration-300">
        <h3 className="text-2xl font-semibold text-blue-700 text-center mb-3">
          Send Emails Effortlessly
        </h3>

        <textarea
          value={msg}
          onChange={handleMsg}
          placeholder="Write your message..."
          className="w-full h-32 p-3 border rounded-md border-gray-400 focus:ring-2 focus:ring-blue-400 outline-none transition"
        ></textarea>

        <div
          className={`mt-5 p-6 border-2 border-dashed rounded-xl text-center transition cursor-pointer
  ${dragActive
              ? "border-blue-500 bg-blue-50"
              : "border-blue-300 bg-white hover:bg-blue-50"
            }`}
          onClick={() => inputRef.current.click()}
        >
          <p className="text-blue-700 font-medium">
            📄 Drag & Drop or Click to Upload Excel File
          </p>
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            onChange={handleFile}
          />
        </div>

        <p className="mt-3 text-lg font-medium text-center text-blue-700">
          Loaded Emails:{" "}
          <span className="font-bold text-blue-900">
            {emailList.length}
          </span>
        </p>

        <button
          onClick={send}
          disabled={status}
          className={`mt-4 w-full py-3 rounded-xl font-semibold text-white transition-all duration-300
    ${status
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-lg hover:shadow-xl"
            }
  `}
        >
          {status ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              Sending...
            </span>
          ) : (
            "Send Emails 🚀"
          )}
        </button>

      </div>

      <div className="h-32"></div>
    </div>
  );
}

export default App;
