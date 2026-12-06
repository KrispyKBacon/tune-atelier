import { useState, useRef, useEffect } from 'react';

function MusicPlayer({ audioSrc, songTitle }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (audioSrc && audioRef.current) {
            audioRef.current.play()
                .then(() => setIsPlaying(true))
                .catch((err) => console.error("Playback failed:", err));
        }
    }, [audioSrc]);

    const togglePlay = () => {
        if (!audioSrc || !audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    const handleTimeUpdate = () => {
        const audio = audioRef.current;
        if (audio && audio.duration) {
            setProgress((audio.currentTime / audio.duration) * 100);
        }
    };

    const handleRestart = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
        }
    };

    return (
        <div id="musicPlayer">
            <audio
                ref={audioRef}
                src={audioSrc}
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
            />

            <div id="mpSong">
                <img
                    id="mpImg"
                    src="https://i.discogs.com/7K4fEG8h0z8_Bp1Dm9u9c2BstiiV2c3IcpIQibJzr20/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMzOTMz/MjM0LTE3NDkwMTU0/OTAtOTk4NS5qcGVn.jpeg"
                    width="100%"
                    height="auto"
                    alt="Album Art"
                />
                <h2 id="mpSongTitle">{songTitle || '...'}</h2>
                <h2 id="mpArtist"></h2>
            </div>

            <div id="mpUi">
                <div id="songTracker" style={{ overflow: 'hidden' }}>
                    <div
                        style={{
                            width: `${progress}%`,
                            height: '100%',
                            backgroundColor: '#fff',
                            transition: 'width 0.1s linear'
                        }}
                    />
                </div>

                <div id="mpControls">
                    <span
                        className="material-symbols-outlined"
                        onClick={handleRestart}
                        style={{ cursor: 'pointer' }}
                    >
                        skip_previous
                    </span>

                    <span
                        className="material-symbols-outlined"
                        onClick={togglePlay}
                        style={{ cursor: 'pointer' }}
                    >
                        {isPlaying ? 'pause' : 'play_arrow'}
                    </span>

                    <span
                        className="material-symbols-outlined"
                        style={{ cursor: 'pointer' }}
                    >
                        skip_next
                    </span>
                </div>
            </div>

            <div id="fx"></div>
        </div>
    );
}

export default MusicPlayer;