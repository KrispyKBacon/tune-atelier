import Settings from './Settings.jsx'

function MusicPlayer(){
    return(
<div id="musicPlayer">

        <div id="mpSong">
            <img id="mpImg" src="https://i.discogs.com/7K4fEG8h0z8_Bp1Dm9u9c2BstiiV2c3IcpIQibJzr20/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMzOTMz/MjM0LTE3NDkwMTU0/OTAtOTk4NS5qcGVn.jpeg" width="100%" height="auto"/>
            <h2 id="mpSongTitle">...</h2>
            <h2 id="mpArtist"></h2>
        </div>
        
        <div id="mpUi">
            <span id="songTracker"></span>
            <div id="mpControls">
                <span className="material-symbols-outlined">skip_previous</span>
                <span className="material-symbols-outlined">play_arrow</span>
                <span className="material-symbols-outlined">skip_next</span>
            </div>
        </div>

        <div id="fx">
        </div>

    </div>  
    );
}

export default MusicPlayer
