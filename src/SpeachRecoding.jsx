import React, { useState, useRef } from "react";

function SpeachRecoding() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [blobInfo, setBlobInfo] = useState(null);
  const [liveText, setLiveText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recognitionRef = useRef(null);

  const startRecording = async () => {
    setErrorMsg("");
    setAudioUrl("");
    setBlobInfo(null);
    setLiveText("");

    try {
      // 1. Mic access lo
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // 2. MediaRecorder start karo (Blob banane ke liye)
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
          console.log("Chunk aaya:", e.data.size, "bytes");
        }
      };

      mediaRecorder.onstop = () => {
        // Saare chunks jod kar final Blob banao
        const finalBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(finalBlob);

        setAudioUrl(url);
        setBlobInfo({
          sizeInBytes: finalBlob.size,
          sizeInKB: (finalBlob.size / 1024).toFixed(2) + " KB",
          type: finalBlob.type,
        });

        console.log("✅ Final Audio Blob:", finalBlob);

        // Mic band karo
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(1000); // Har 1 sec me chunk capture karega
      setIsRecording(true);

      // 3. Live Speech-to-Text test (Optional - Chrome/Edge me chalega)
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onresult = (event) => {
          let text = "";
          for (let i = 0; i < event.results.length; i++) {
            text += event.results[i][0].transcript + " ";
          }
          setLiveText(text.trim());
        };

        recognition.onerror = (err) => {
          console.warn("Speech error:", err.error);
        };

        recognition.start();
        recognitionRef.current = recognition;
      }
    } catch (err) {
      console.error("Mic Error:", err);
      setErrorMsg(
        "Mic permission nahi mili ya mic connect nahi hai: " + err.message
      );
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsRecording(false);
  };

  return (
    <div
      style={{ padding: "24px", maxWidth: "500px", fontFamily: "sans-serif" }}
    >
      <h2>🎙️ Audio & Blob Test</h2>

      {errorMsg && (
        <p
          style={{
            color: "red",
            background: "#fee2e2",
            padding: "10px",
            borderRadius: "6px",
          }}
        >
          {errorMsg}
        </p>
      )}

      <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <button
          onClick={startRecording}
          disabled={isRecording}
          style={{
            padding: "10px 18px",
            background: isRecording ? "#9ca3af" : "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: isRecording ? "not-allowed" : "pointer",
          }}
        >
          ● Start Recording
        </button>

        <button
          onClick={stopRecording}
          disabled={!isRecording}
          style={{
            padding: "10px 18px",
            background: !isRecording ? "#9ca3af" : "#dc2626",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: !isRecording ? "not-allowed" : "pointer",
          }}
        >
          ■ Stop Recording
        </button>
      </div>

      {/* Live Status */}
      <p>
        <strong>Status:</strong>{" "}
        {isRecording ? "🔴 Recording chal rahi hai..." : "⚪ Stopped"}
      </p>

      {/* Live Transcript Box */}
      <div
        style={{
          padding: "10px",
          background: "#f3f4f6",
          borderRadius: "6px",
          minHeight: "50px",
          marginBottom: "16px",
        }}
      >
        <strong>Live Text:</strong>
        <p style={{ margin: "6px 0 0", color: "#111827" }}>
          {liveText || "Bolo kuch test karne ke liye..."}
        </p>
      </div>

      {/* Blob Details & Audio Player */}
      {blobInfo && (
        <div
          style={{
            padding: "14px",
            background: "#ecfdf5",
            border: "1px solid #a7f3d0",
            borderRadius: "8px",
          }}
        >
          <h4 style={{ margin: "0 0 8px" }}>✅ Blob Successfully Ban Gaya!</h4>
          <p style={{ margin: "4px 0" }}>
            <strong>Size:</strong> {blobInfo.sizeInKB} ({blobInfo.sizeInBytes}{" "}
            bytes)
          </p>
          <p style={{ margin: "4px 0 12px" }}>
            <strong>Type:</strong> {blobInfo.type}
          </p>

          {/* Audio Play karke suno */}
          <audio
            controls
            src={audioUrl}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          {/* Download karke file check karo */}
          <a
            href={audioUrl}
            download="test-recording.webm"
            style={{
              display: "inline-block",
              padding: "8px 14px",
              background: "#2563eb",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            ⬇️ Download .webm File
          </a>
        </div>
      )}
    </div>
  );
}

export default SpeachRecoding;

// import React, { useState, useEffect, useRef } from "react";

// function SpeachRecoding() {
//   const [transcript, setTranscript] = useState("");
//   const [finalSavedTranscript, setFinalSavedTranscript] = useState("");
//   const [status, setStatus] = useState("Starting...");
//   const [isRecording, setIsRecording] = useState(true);

//   const recognitionRef = useRef(null);
//   const isManualStopRef = useRef(false);
//   const accumulatedTextRef = useRef(""); // Auto-restart hone par bhi purana text bachaye rakhega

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
//     recognitionRef.current = recognition;

//     let isCleanedUp = false;
//     let restartTimer = null;

//     recognition.onstart = () => {
//       console.log("✅ Mic Listening Started");
//       setStatus("Listening...");
//       setIsRecording(true);
//     };

//     recognition.onaudiostart = () => {
//       console.log("🎤 Audio capture active (Mic signal mil raha hai)");
//     };

//     recognition.onspeechstart = () => {
//       console.log("🗣️ Aawaz detect hui!");
//     };

//     recognition.onresult = (event) => {
//       let interimTranscript = "";
//       let sessionFinal = "";

//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         const text = event.results[i][0].transcript;
//         if (event.results[i].isFinal) {
//           sessionFinal += text + " ";
//         } else {
//           interimTranscript += text;
//         }
//       }

//       if (sessionFinal) {
//         accumulatedTextRef.current += sessionFinal;
//       }

//       setTranscript(accumulatedTextRef.current + interimTranscript);
//     };

//     recognition.onerror = (event) => {
//       console.error("❌ Speech Error:", event.error);
//       setStatus(`Error: ${event.error}`);
//     };

//     recognition.onend = () => {
//       console.log("⚠️ Recognition Ended");
//       // Sirf tab restart karein jab user ne "End Recording" nahi dabaya ho
//       if (!isCleanedUp && !isManualStopRef.current) {
//         restartTimer = setTimeout(() => {
//           if (!isCleanedUp && !isManualStopRef.current) {
//             try {
//               recognition.start();
//             } catch (err) {
//               console.error("Restart Error:", err);
//             }
//           }
//         }, 300);
//       } else {
//         setIsRecording(false);
//         setStatus("Recording Ended");
//       }
//     };

//     const startTimer = setTimeout(() => {
//       if (!isCleanedUp && !isManualStopRef.current) {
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
//         recognition.abort();
//       } catch (err) {}
//     };
//   }, []);

//   // End Recording button handler
//   const handleEndRecording = () => {
//     isManualStopRef.current = true;
//     setIsRecording(false);
//     setStatus("Recording Ended");

//     if (recognitionRef.current) {
//       try {
//         recognitionRef.current.stop();
//       } catch (err) {
//         console.error("Stop Error:", err);
//       }
//     }

//     const completeText = transcript.trim();
//     setFinalSavedTranscript(completeText);

//     alert(completeText || "Koi text record nahi hua.");
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
//       <p>
//         <strong>Status:</strong> {status}
//       </p>

//       <button
//         onClick={handleEndRecording}
//         disabled={!isRecording}
//         style={{
//           marginBottom: "15px",
//           padding: "10px 18px",
//           backgroundColor: isRecording ? "#dc2626" : "#9ca3af",
//           color: "#ffffff",
//           border: "none",
//           borderRadius: "6px",
//           cursor: isRecording ? "pointer" : "not-allowed",
//           fontWeight: "bold",
//         }}
//       >
//         End Recording
//       </button>

//       <div
//         style={{
//           border: "1px solid #ccc",
//           padding: "12px",
//           minHeight: "100px",
//           borderRadius: "6px",
//           backgroundColor: "#f9f9f9",
//           color: "#000000",
//         }}
//       >
//         <strong>Live Text:</strong>
//         <p>{transcript || "Bolna shuru karein..."}</p>
//       </div>

//       {finalSavedTranscript && (
//         <div style={{ marginTop: "15px" }}>
//           <strong>Final Saved State:</strong>
//           <p>{finalSavedTranscript}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default SpeachRecoding;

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
