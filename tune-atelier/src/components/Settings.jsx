function Settings(){
return (
    <>
    <div id="settings">
        <div id="themeArea">
            <h2 className="settingTitles">Change Color Theme</h2>
            <div id="themes">
                <button id="redTheme" className="settingButton">Red Theme</button>
                <button id="blueTheme" className="settingButton">Blue Theme</button>
                <button id="yellowTheme" className="settingButton">Yellow Theme</button>  
                <button id="purpleTheme" className="settingButton">Purple Theme</button>
                <button id="greenTheme" className="settingButton">Green Theme</button>    
            </div>
        </div>
        <hr/>            
        <h2 className="settingTitles">Configuration</h2>
        <div id="config">
            <h3>File Path:</h3>
            <input id="musicfiles" type="file"></input>
        </div>
    </div>
    </>
)

}

export default Settings;
