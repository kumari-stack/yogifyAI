import { useEffect, useRef, useState } from "react";

import {
    FilesetResolver,
    PoseLandmarker,
    DrawingUtils,
} from "@mediapipe/tasks-vision";

function AIPoseDetection() {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    // 🖥️ Full Screen Reference
const cameraContainerRef = useRef(null);

    const landmarkerRef = useRef(null);
    const streamRef = useRef(null);
    const animationRef = useRef(null);
    const mountedRef = useRef(true);

    const [status, setStatus] = useState("Loading AI Model...");
    const [cameraError, setCameraError] = useState("");

    const [landmarkCount, setLandmarkCount] = useState(0);
    const [bodyStatus, setBodyStatus] = useState("Waiting for Body...");

    const [isCameraOn, setIsCameraOn] = useState(false);
    const [isStarting, setIsStarting] = useState(false);

    // 📱 Camera Facing Mode
const [cameraFacingMode, setCameraFacingMode] = useState("user");
    // Skeleton Visibility
const [showSkeleton, setShowSkeleton] = useState(true);
// 🦴 Skeleton Visibility Reference
const showSkeletonRef = useRef(true);

    // Load AI Model Only Once
    useEffect(() => {
        mountedRef.current = true;

        const loadModel = async () => {
            try {
                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
                );

                const landmarker = await PoseLandmarker.createFromOptions(
                    vision,
                    {
                        baseOptions: {
                            modelAssetPath:
                                "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
                            delegate: "GPU",
                        },
                        runningMode: "VIDEO",
                        numPoses: 1,
                    }
                );

                if (!mountedRef.current) {
                    landmarker.close();
                    return;
                }

                landmarkerRef.current = landmarker;
                setStatus("AI Model Loaded Successfully!");

            } catch (error) {
                console.error("AI Model Error:", error);
                setStatus("AI Model Loading Failed!");
            }
        };

        loadModel();

        return () => {
            mountedRef.current = false;

            cancelAnimationFrame(animationRef.current);

            streamRef.current?.getTracks().forEach((track) => track.stop());

            landmarkerRef.current?.close();
            landmarkerRef.current = null;
        };
    }, []);

    // Start Camera
   const startCamera = async (facingMode = cameraFacingMode) => {
       if (
    !landmarkerRef.current ||
    isStarting ||
    (isCameraOn && facingMode === cameraFacingMode)
) return;

        try {
            setIsStarting(true);
            setCameraError("");

          // 📱 Front / Back Camera Selection
const stream = await navigator.mediaDevices.getUserMedia({
   video: {
    facingMode: facingMode,
},
    audio: false,
});

            if (!mountedRef.current) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            streamRef.current = stream;

            const video = videoRef.current;
            video.srcObject = stream;

            await video.play();

            if (!mountedRef.current) return;

            setIsCameraOn(true);
            setBodyStatus("Searching for Body...");

            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");
            const drawingUtils = new DrawingUtils(ctx);

            let lastVideoTime = -1;

            // Body Detection
            const detectPose = () => {
                if (!mountedRef.current || !streamRef.current) return;

                if (
                    video.readyState >= 2 &&
                    video.currentTime !== lastVideoTime
                ) {
                    lastVideoTime = video.currentTime;

                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;

                    const results = landmarkerRef.current.detectForVideo(
                        video,
                        performance.now()
                    );

                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    if (results.landmarks.length > 0) {
                        const landmarks = results.landmarks[0];

                        setLandmarkCount(landmarks.length);
                        setBodyStatus("Body Detected Successfully!");



                       // 🦴 Draw Skeleton Only When ON
if (showSkeletonRef.current) {

    // 🟢 Body Connections
    drawingUtils.drawConnectors(
        landmarks,
        PoseLandmarker.POSE_CONNECTIONS,
        {
            color: "#00FF88",
            lineWidth: 4,
        }
    );

    // 🩷 Body Landmarks
    drawingUtils.drawLandmarks(landmarks, {
        color: "#FF00FF",
        lineWidth: 2,
        radius: 5,
    });

}

                    } else {
                        setLandmarkCount(0);
                        setBodyStatus("Body Not Detected");
                    }
                }

                animationRef.current = requestAnimationFrame(detectPose);
            };

            detectPose();

        } catch (error) {
            console.error("Camera Error:", error);
            setCameraError("Camera start nahi ho paya. Permission check karein.");
            setBodyStatus("Camera Not Started");
        } finally {
            if (mountedRef.current) {
                setIsStarting(false);
            }
        }
    };

    // Stop Camera
    const stopCamera = () => {
        cancelAnimationFrame(animationRef.current);

        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.srcObject = null;
        }

        if (canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            ctx.clearRect(
                0,
                0,
                canvasRef.current.width,
                canvasRef.current.height
            );
        }

        setIsCameraOn(false);
        setLandmarkCount(0);
        setBodyStatus("Camera Stopped");
    };


    // 🔄 Switch Front / Back Camera
const switchCamera = () => {
    const newMode =
        cameraFacingMode === "user"
            ? "environment"
            : "user";

    stopCamera();

    setCameraFacingMode(newMode);

    startCamera(newMode);
};



// 📸 Capture Image Function
const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !isCameraOn) return;

    const captureCanvas = document.createElement("canvas");

    captureCanvas.width = video.videoWidth;
    captureCanvas.height = video.videoHeight;

    const ctx = captureCanvas.getContext("2d");

    // 📷 Draw Camera Image
    ctx.drawImage(
        video,
        0,
        0,
        captureCanvas.width,
        captureCanvas.height
    );

    // 🦴 Draw AI Skeleton
    if (showSkeleton) {
        ctx.drawImage(
            canvas,
            0,
            0,
            captureCanvas.width,
            captureCanvas.height
        );
    }

    // 📥 Download Image
    const image = captureCanvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = image;
    link.download = "YogifyAI-Capture.png";
    link.click();
};


// 🖥️ Full Screen Function
const toggleFullScreen = async () => {
    const cameraContainer = cameraContainerRef.current;

    if (!cameraContainer) return;

    try {
        if (!document.fullscreenElement) {
            await cameraContainer.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        console.error("Full Screen Error:", error);
    }
};


return (
    
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-purple-100 px-4 py-8 sm:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <div className="mb-8 text-center">

                    <span className="inline-block rounded-full bg-purple-100 px-5 py-2 text-sm font-semibold text-purple-700">
                        ✨ Smart AI Experience
                    </span>

                    <h1 className="mt-4 text-3xl font-extrabold text-emerald-800 sm:text-4xl">
                        AI Body Detection
                    </h1>

                    <p className="mt-3 text-gray-600">
                        Detect your body landmarks using Artificial Intelligence.
                    </p>

                </div>

                <div className="grid gap-6 lg:grid-cols-3">

                    {/* Camera Section */}
                    <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-xl lg:col-span-2">

                        <h2 className="mb-5 text-xl font-bold text-emerald-800">
                            📸 Live AI Camera
                        </h2>

                       {/* 🖥️ Full Screen Camera Container */}
<div
    ref={cameraContainerRef}
    className="relative aspect-video overflow-hidden rounded-2xl border-4 border-purple-100 bg-gray-900"
>

                            <video
                                ref={videoRef}
                                autoPlay
                                muted
                                playsInline
                                className="absolute inset-0 h-full w-full object-contain"
                            />

                            <canvas
                                ref={canvasRef}
                                className="absolute inset-0 h-full w-full object-contain"
                            />

                            {!isCameraOn && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <p className="rounded-xl bg-black/60 px-5 py-3 text-sm font-semibold text-white">
                                        📷 Camera is Off
                                    </p>
                                </div>
                            )}

                        </div>


                      {/* 🖥️ Full Screen Button */}
<div className="mt-4 flex justify-center">
    <button
        onClick={toggleFullScreen}
        className="rounded-xl bg-indigo-600 px-8 py-3 font-bold text-white shadow-md transition hover:bg-indigo-700"
    >
        🖥️ Full Screen
    </button>
</div>

                        {/* Camera Buttons */}
                        <div className="mt-5 flex flex-wrap justify-center gap-4">

                            <button
                                onClick={startCamera}
                                disabled={
                                    isCameraOn ||
                                    isStarting ||
                                    !landmarkerRef.current
                                }
                                className="rounded-xl bg-emerald-600 px-8 py-3 font-bold text-white shadow-md transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isStarting
                                    ? "Starting Camera..."
                                    : "🟢 Start Camera"}
                            </button>

                            <button
                                onClick={stopCamera}
                                disabled={!isCameraOn}
                                className="rounded-xl bg-red-500 px-8 py-3 font-bold text-white shadow-md transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                🔴 Stop Camera
                            </button>


                      {/* 🔄 Switch Camera Button */}
<button
    onClick={switchCamera}
    disabled={!isCameraOn || isStarting}
    className="rounded-xl bg-purple-600 px-8 py-3 font-bold text-white shadow-md transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
>
    🔄 Switch Camera
</button>
                       
                        </div>
                        
                        {/* 🦴 Skeleton ON/OFF Button */}
<div className="mt-4 flex justify-center">

    <button
        onClick={() => {
            const newValue = !showSkeleton;

            setShowSkeleton(newValue);
            showSkeletonRef.current = newValue;
        }}
        className={`rounded-xl px-8 py-3 font-bold text-white shadow-md transition ${
            showSkeleton
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-gray-500 hover:bg-gray-600"
        }`}
    >
        {showSkeleton ? "🦴 Skeleton ON" : "🚫 Skeleton OFF"}
    </button>

</div>

{/* 📸 Capture Image Button */}
<div className="mt-4 flex justify-center">
    <button
        onClick={captureImage}
        disabled={!isCameraOn}
        className="rounded-xl bg-pink-600 px-8 py-3 font-bold text-white shadow-md transition hover:bg-pink-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
        📸 Capture Image
    </button>
</div>

                        {cameraError && (
                            <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                                ⚠️ {cameraError}
                            </p>
                        )}

                        {/* AI Status */}
                        <div className="mt-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 p-4">

                            <p className="font-bold text-emerald-800">
                                🤖 AI Model Status
                            </p>

                            <p className="mt-2 text-sm text-emerald-700">
                                {status}
                            </p>

                            <p className="mt-3 text-sm font-semibold text-purple-700">
                                🦴 Body Landmarks: {landmarkCount} / 33
                            </p>

                            <div className="mt-4 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm">

                                <p className="text-sm font-semibold text-purple-600">
                                    🧍 Human Body Detection
                                </p>

                                <h3 className="mt-2 text-xl font-extrabold text-emerald-700">
                                    {bodyStatus}
                                </h3>

                                <p className="mt-2 text-xs text-gray-500">
                                    AI detects your body and displays live body landmarks.
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Information Section */}
                    <div className="space-y-5">

                        <div className="rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-700 p-6 text-white shadow-lg">

                            <div className="mb-4 text-4xl">🧘</div>

                            <h2 className="text-xl font-bold">
                                Welcome to AI Body Detection
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-purple-100">
                                Your AI-powered system detects human body landmarks
                                through your camera and displays a live skeleton.
                            </p>

                        </div>

                        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-lg">

                            <h2 className="mb-5 text-lg font-bold text-gray-800">
                                🌈 Features
                            </h2>

                            <div className="space-y-4 text-gray-700">
                                <p>📷 Live Camera Preview</p>
                                <p>🤖 MediaPipe AI Model</p>
                                <p>🦴 33 Body Landmarks</p>
                                <p>✨ Live Skeleton Visualization</p>
                                <p>📊 Real-Time Body Detection</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Footer */}
                <div className="mt-8 rounded-2xl border border-emerald-100 bg-white p-4 text-center shadow-sm">

                    <p className="text-sm text-gray-600">
                        🌱 Stay focused and enjoy your yoga practice.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default AIPoseDetection;