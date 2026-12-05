function Settings(){
return (
    <>
    <div id="settings">
        <div id="themeArea">
            <h2 className="settingTitles">Change Color Theme</h2>
            <div id="themes">
                <ThemeOption theme="red"/>
                <ThemeOption theme="blue"/>
                <ThemeOption theme="yellow"/>
                <ThemeOption theme="purple"/>
                <ThemeOption theme="green"/>
                <div id="customTheme">
                    <span className="material-symbols-outlined" id="plus"> add</span>
                </div>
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
