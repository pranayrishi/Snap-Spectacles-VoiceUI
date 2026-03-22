// CommandHandler.js
// Version: 0.2.0
// Event: OnStart
// Description: Provides functions for different command detection

//@input bool debug
//@input Component.ScriptComponent vUIController {"label":"VUI Controller"}

var initialized = false;
script.nextCommand = nextCommand;
script.previousCommand = previousCommand;
script.numberCommand = numberCommand;
script.leftCommand = leftCommand;
script.rightCommand = rightCommand;
script.upCommand = upCommand;
script.downCommand = downCommand;
script.differentCommand = differentCommand;
//This function will be called when next command is detected
function nextCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: next");
    }
    if (script.vUIController.setNextSelection) {
        script.vUIController.setNextSelection();        
    }
   
}

//This function will be called when back command is detected
function previousCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: previous");
    }
    if (script.vUIController.setPreviousSelection) {
        script.vUIController.setPreviousSelection();        
    }
}

//This function will be called when any number command is detected
//"first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"
function numberCommand(number) {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: number " + number);
    }
    if (script.vUIController.setNumberSelection) {
        script.vUIController.setNumberSelection(number);        
    }
}

//This function will be called when left command is detected
function leftCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: left");
    }  
    if (script.vUIController.setLeftSelection) {
        script.vUIController.setLeftSelection();        
    }
    
}

//This function will be called when right command is detected
function rightCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: right");
    }
    if (script.vUIController.setRightSelection) {
        script.vUIController.setRightSelection();        
    }
    
}

//This function will be called when up command is detected
function upCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: up");
    }
    if (script.vUIController.setUpSelection) {
        script.vUIController.setUpSelection();        
    }
}

//This function will be called when down command is detected
function downCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: down");
    }
    if (script.vUIController.setDownSelection) {
        script.vUIController.setDownSelection();        
    }
}

//This function will be called when different command is detected
function differentCommand() {
    if (!initialized) {
        print("ERROR: Command Handler is not initialized");
        return;
    }
    if (script.debug) {
        print("Command: different");
    }
    if (script.vUIController.setRandomSelection) {
        script.vUIController.setRandomSelection();        
    }

}

function initialize() {
    if (!script.vUIController) {
        print("ERROR: Please assgin VUI Controller");
        return;
    }
    initialized = true;
}

initialize();
