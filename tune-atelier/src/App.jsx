import { useState } from "react";
import MusicPlayer from "./components/MusicPlayer.jsx";
import Main from "./components/Main.jsx";
import "./App.css";

function App() {
    const [audioSrc, setAudioSrc] = useState(null);
    const [songTitle, setSongTitle] = useState("...");

    const handleFileSelect = (file) => {
        if (!file) return;
        const objectUrl = URL.createObjectURL(file);
        setAudioSrc(objectUrl);
        setSongTitle(file.name.replace(/\.[^/.]+$/, ""));
    };

    return (
        <div id="container">
            <MusicPlayer audioSrc={audioSrc} songTitle={songTitle} />
            <Main onFileSelect={handleFileSelect} selectedTitle={songTitle} />
        </div>
    );
}

export default App;
