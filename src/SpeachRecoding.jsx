import React, { useState, useEffect, useRef } from "react";

function SpeachRecoding() {
  const [transcript, setTranscript] = useState("");
  const [finalSavedTranscript, setFinalSavedTranscript] = useState("");
  const [status, setStatus] = useState("Starting...");
  const [isRecording, setIsRecording] = useState(true);

  const recognitionRef = useRef(null);
  const isManualStopRef = useRef(false);
  const accumulatedTextRef = useRef(""); // Auto-restart hone par bhi purana text bachaye rakhega

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus(
        "Browser SpeechRecognition support nahi karta (Chrome use karein)."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognitionRef.current = recognition;

    let isCleanedUp = false;
    let restartTimer = null;

    recognition.onstart = () => {
      console.log("✅ Mic Listening Started");
      setStatus("Listening...");
      setIsRecording(true);
    };

    recognition.onaudiostart = () => {
      console.log("🎤 Audio capture active (Mic signal mil raha hai)");
    };

    recognition.onspeechstart = () => {
      console.log("🗣️ Aawaz detect hui!");
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";
      let sessionFinal = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          sessionFinal += text + " ";
        } else {
          interimTranscript += text;
        }
      }

      if (sessionFinal) {
        accumulatedTextRef.current += sessionFinal;
      }

      setTranscript(accumulatedTextRef.current + interimTranscript);
    };

    recognition.onerror = (event) => {
      console.error("❌ Speech Error:", event.error);
      setStatus(`Error: ${event.error}`);
    };

    recognition.onend = () => {
      console.log("⚠️ Recognition Ended");
      // Sirf tab restart karein jab user ne "End Recording" nahi dabaya ho
      if (!isCleanedUp && !isManualStopRef.current) {
        restartTimer = setTimeout(() => {
          if (!isCleanedUp && !isManualStopRef.current) {
            try {
              recognition.start();
            } catch (err) {
              console.error("Restart Error:", err);
            }
          }
        }, 300);
      } else {
        setIsRecording(false);
        setStatus("Recording Ended");
      }
    };

    const startTimer = setTimeout(() => {
      if (!isCleanedUp && !isManualStopRef.current) {
        try {
          recognition.start();
        } catch (err) {
          console.error("Start Error:", err);
        }
      }
    }, 100);

    return () => {
      isCleanedUp = true;
      clearTimeout(startTimer);
      clearTimeout(restartTimer);
      try {
        recognition.abort();
      } catch (err) {}
    };
  }, []);

  // End Recording button handler
  const handleEndRecording = () => {
    isManualStopRef.current = true;
    setIsRecording(false);
    setStatus("Recording Ended");

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.error("Stop Error:", err);
      }
    }

    const completeText = transcript.trim();
    setFinalSavedTranscript(completeText);

    alert(completeText || "Koi text record nahi hua.");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <p>
        <strong>Status:</strong> {status}
      </p>

      <button
        onClick={handleEndRecording}
        disabled={!isRecording}
        style={{
          marginBottom: "15px",
          padding: "10px 18px",
          backgroundColor: isRecording ? "#dc2626" : "#9ca3af",
          color: "#ffffff",
          border: "none",
          borderRadius: "6px",
          cursor: isRecording ? "pointer" : "not-allowed",
          fontWeight: "bold",
        }}
      >
        End Recording
      </button>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "12px",
          minHeight: "100px",
          borderRadius: "6px",
          backgroundColor: "#f9f9f9",
          color: "#000000",
        }}
      >
        <strong>Live Text:</strong>
        <p>{transcript || "Bolna shuru karein..."}</p>
      </div>

      {finalSavedTranscript && (
        <div style={{ marginTop: "15px" }}>
          <strong>Final Saved State:</strong>
          <p>{finalSavedTranscript}</p>
        </div>
      )}
    </div>
  );
}

export default SpeachRecoding;

// import React, { useState, useEffect, useRef } from "react";

// function SpeachRecoding() {
//   const [transcript, setTranscript] = useState("");
//   const [status, setStatus] = useState("Starting...");

//   useEffect(() => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       setStatus(
//         "Browser SpeechRecognition support nahi karta (Chrome use karein)."
//       );
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-IN";
//     recognition.continuous = true;
//     recognition.interimResults = true;

//     let isCleanedUp = false;
//     let restartTimer = null;

//     recognition.onstart = () => {
//       console.log("✅ Mic Listening Started");
//       setStatus("Listening...");
//     };

//     recognition.onaudiostart = () => {
//       console.log("🎤 Audio capture active (Mic signal mil raha hai)");
//     };

//     recognition.onspeechstart = () => {
//       console.log("🗣️ Aawaz detect hui!");
//     };

//     recognition.onresult = (event) => {
//       let currentTranscript = "";
//       for (let i = 0; i < event.results.length; i++) {
//         currentTranscript += event.results[i][0].transcript;
//       }
//       setTranscript(currentTranscript);
//     };

//     recognition.onerror = (event) => {
//       console.error("❌ Speech Error:", event.error);
//       setStatus(`Error: ${event.error}`);
//     };

//     recognition.onend = () => {
//       console.log("⚠️ Recognition Ended");
//       // StrictMode cleanup ke baad restart na karein
//       if (!isCleanedUp) {
//         restartTimer = setTimeout(() => {
//           if (!isCleanedUp) {
//             try {
//               recognition.start();
//             } catch (err) {
//               console.error("Restart Error:", err);
//             }
//           }
//         }, 300); // 300ms delay prevents infinite rapid loop
//       }
//     };

//     // StrictMode ke double-mount se bachne ke liye chhota delay
//     const startTimer = setTimeout(() => {
//       if (!isCleanedUp) {
//         try {
//           recognition.start();
//         } catch (err) {
//           console.error("Start Error:", err);
//         }
//       }
//     }, 100);

//     return () => {
//       isCleanedUp = true;
//       clearTimeout(startTimer);
//       clearTimeout(restartTimer);
//       try {
//         recognition.abort(); // stop() ki jagah abort() turant instance kill karta hai
//       } catch (err) {}
//     };
//   }, []);

//   return (
//     <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
//       <p>
//         <strong>Status:</strong> {status}
//       </p>

//       <div
//         style={{
//           border: "1px solid #ccc",
//           padding: "12px",
//           minHeight: "100px",
//           borderRadius: "6px",
//           backgroundColor: "#f9f9f9",
//         }}
//       >
//         <strong>Live Text:</strong>
//         <p>{transcript || "Bolna shuru karein..."}</p>
//       </div>
//     </div>
//   );
// }

// export default SpeachRecoding;
