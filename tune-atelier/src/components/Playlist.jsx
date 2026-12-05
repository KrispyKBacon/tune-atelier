function Playlist(){
    return(
        <>
        <div id="playlistArea">
            <div className="playlist-song">
                <img className="playlist-song-image" src="https://images.unsplash.com/photo-1609667083964-f3dbecb7e7a5?q=80&w=1760&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" width="100%" height="auto" alt="single cd against a black background"/>
                <div className="playlist-song-info">
                    <h3 className="playlistTitle">Playlist Name</h3>
                    <div className="playlistSongs">
                        <div className="song">
                            <span className="playlist-song-title"> <p>Song Name</p> <p className="playlistArtist"> Artist</p></span>
                            <span className="songLine"> <hr/> </span>
                            <p className="songLength"> 00:00</p>
                            <span className="material-symbols-outlined">kid_star</span>
                        </div>
                    </div>

                </div>
            </div> 
        </div>
        </>
    )
}
export default Playlist;
