import React, { useRef, useState } from "react";

const FaceAttendance: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("");

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  };

  const captureAndSend = async () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!canvas || !video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx?.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/jpeg");

    const res = await fetch("http://localhost:5000/mark-attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: imageData }),
    });

    const data = await res.json();
    setStatus(data.message);
  };

  return (
    <div>
      <h2>Face Recognition Attendance</h2>
      <video ref={videoRef} autoPlay />
      <canvas ref={canvasRef} hidden />
      <br />
      <button onClick={startCamera}>Start Camera</button>
      <button onClick={captureAndSend}>Mark Attendance</button>
      <p>{status}</p>
    </div>
  );
};

export default FaceAttendance;
