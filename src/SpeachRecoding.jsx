import React, { useState, useEffect, useRef } from "react";

function SpeachRecoding() {
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("Starting...");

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

    let isCleanedUp = false;
    let restartTimer = null;

    recognition.onstart = () => {
      console.log("✅ Mic Listening Started");
      setStatus("Listening...");
    };

    recognition.onaudiostart = () => {
      console.log("🎤 Audio capture active (Mic signal mil raha hai)");
    };

    recognition.onspeechstart = () => {
      console.log("🗣️ Aawaz detect hui!");
    };

    recognition.onresult = (event) => {
      let currentTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      setTranscript(currentTranscript);
    };

    recognition.onerror = (event) => {
      console.error("❌ Speech Error:", event.error);
      setStatus(`Error: ${event.error}`);
    };

    recognition.onend = () => {
      console.log("⚠️ Recognition Ended");
      // StrictMode cleanup ke baad restart na karein
      if (!isCleanedUp) {
        restartTimer = setTimeout(() => {
          if (!isCleanedUp) {
            try {
              recognition.start();
            } catch (err) {
              console.error("Restart Error:", err);
            }
          }
        }, 300); // 300ms delay prevents infinite rapid loop
      }
    };

    // StrictMode ke double-mount se bachne ke liye chhota delay
    const startTimer = setTimeout(() => {
      if (!isCleanedUp) {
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
        recognition.abort(); // stop() ki jagah abort() turant instance kill karta hai
      } catch (err) {}
    };
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <p>
        <strong>Status:</strong> {status}
      </p>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "12px",
          minHeight: "100px",
          borderRadius: "6px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <strong>Live Text:</strong>
        <p>{transcript || "Bolna shuru karein..."}</p>
      </div>
    </div>
  );
}

export default SpeachRecoding;
