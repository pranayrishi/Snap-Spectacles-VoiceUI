// CommandHint.js
// Version: 0.1.0
// Event: OnAwake
// Description: Provides function to update command hints

//@input string[] hints
//@input Component.Text hintText

var hintCount = 0;
var initialized = false;

script.setNextHint = setNextHint;

function setNextHint() {
    if (!initialized) {
        print("ERROR: CommandHint is not initialized");
        return;
    }
    
    if (hintCount==script.hints.length) {
        hintCount=0;  
    }

    script.hintText.text = script.hints[hintCount];
    hintCount++;
}

function initialize() {
    if (script.hints.length == 0) {
        print("ERROR: Hint text input array is empty, please set hint text");
        return;
    }
    if (!script.hintText) {
        print("ERROR: Please assign command hint Text Component");
        return;
    }
    initialized = true;
}

initialize();