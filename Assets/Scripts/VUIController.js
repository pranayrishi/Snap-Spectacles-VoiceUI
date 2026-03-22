// VUIController.js
// Version: 0.1.0
// Event: OnStart
// Description: Provides functions and configuration for Voice Enabled UI

//@input Component UIDiscretePicker


script.setNextSelection = setNextSelection;
script.setPreviousSelection = setPreviousSelection;
script.setNumberSelection = setNumberSelection;
script.setLeftSelection = setLeftSelection;
script.setRightSelection = setRightSelection;
script.setUpSelection = setUpSelection;
script.setDownSelection = setDownSelection;
script.setRandomSelection = setRandomSelection;

var layoutType;
var count;

function setRandomSelection() {

        
    if (script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
        var currentIndex =  script.UIDiscretePicker.getCurrentSelection(); 
            
        script.UIDiscretePicker.setCurrentSelection(randomExcluded(0,count-1,currentIndex));
        print(randomExcluded(0,count-1,currentIndex));
    }
           
    
}

function randomExcluded(min, max, excluded) {
    var n = Math.floor(Math.random() * (max-min) + min);
    if (n >= excluded) {
        n++;
    }
    return n;
}

function setNextSelection() {

    if (script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
        var currentIndex =  script.UIDiscretePicker.getCurrentSelection();
            
        if (currentIndex < count-1) {
            script.UIDiscretePicker.setCurrentSelection(currentIndex+1);
        } else {
            if (layoutType==3) {
                script.UIDiscretePicker.setCurrentSelection(0);
            } else {
                print("Warning: This button is the last button");
            }
        }
           
    }
    

}

function setPreviousSelection() {
    if (script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
        var currentIndex =  script.UIDiscretePicker.getCurrentSelection();          
        if (currentIndex>0) {
            script.UIDiscretePicker.setCurrentSelection(currentIndex-1);
        } else {
            if (layoutType==3) {
                script.UIDiscretePicker.setCurrentSelection(count-1);
            } else {
                print("Warning: This button is the first button");
            }
                
        }
    
    }

}

function setNumberSelection(number) {
    if (number < count && (number >= 0) && script.UIDiscretePicker.setCurrentSelection) {
        script.UIDiscretePicker.setCurrentSelection(number);
    } else {
        print("Warning: Can't find "+ number + " button");
    }
}

function setLeftSelection() {
    
    switch (layoutType) {
        case 0:
            print("Warning: There is no left button");
            break;
        case 1:

            setPreviousSelection();
            break;
        case 2:
            if (script.UIDiscretePicker.getGridColumn && script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
                var currentIndex =  script.UIDiscretePicker.getCurrentSelection();
                var gridColumn = script.UIDiscretePicker.getGridColumn();  
                var currentRow = Math.floor(currentIndex/gridColumn);
                var perviousRow = Math.floor((currentIndex-1)/gridColumn);
                if (currentRow == perviousRow) {
                    script.UIDiscretePicker.setCurrentSelection(currentIndex-1);
                } else {
                    print("Warning: There is no left button"); 
                }
            }
                    
            break;
        case 3:
            print("Warning: There is no left button"); 
            break;
        case 4:
            setPreviousSelection();
            break;
        default:
            print("print Layout typde doesn't exsit.");
            
    }
    
    
}

function setRightSelection() {
    switch (layoutType) {
        case 0:
            print("Warning: There is no right button");
            break;
        case 1:
            setNextSelection();
            break;
        case 2:
            if (script.UIDiscretePicker.getGridColumn && script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
                var currentIndex =  script.UIDiscretePicker.getCurrentSelection();
                var gridColumn = script.UIDiscretePicker.getGridColumn();  
                var currentRow = Math.floor(currentIndex/gridColumn);
                var nextRow = Math.floor((currentIndex+1)/gridColumn);
                if (currentRow == nextRow && currentIndex<count-1) {
                    script.UIDiscretePicker.setCurrentSelection(currentIndex+1);
                } else {
                    print("Warning: There is no right button"); 
                }
            }
                
            break;
        case 3:
            
            print("Warning: There is no right button");  
            break;
        case 4:
            setNextSelection();
            break;
        default:
            print("print Layout typde doesn't exsit.");
            
    }
    
}
function setDownSelection() {
    switch (layoutType) {
        case 0:
            setNextSelection();
            break;
        case 1:
            print("Warning: There is no down button"); 
            break;
        case 2:
            if (script.UIDiscretePicker.getGridColumn && script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
                var currentIndex =  script.UIDiscretePicker.getCurrentSelection();
                var gridColumn = script.UIDiscretePicker.getGridColumn();                 
                if (currentIndex + gridColumn < count) {
                    script.UIDiscretePicker.setCurrentSelection(currentIndex+gridColumn);
                } else {
                    print("Warning: There is no up button"); 
                }
            }
                    
            break;
        case 3:              
            print("Warning: There is no down button");
            break;
        case 4:
            print("Warning: There is no down button"); 
            break;
        default:
            print("print Layout typde doesn't exsit.");
            
    }
    
}

function setUpSelection() {
    switch (layoutType) {
        case 0:
            setPreviousSelection();
            break;
        case 1:
            print("Warning: There is no up button");
            break;
        case 2:
            if (script.UIDiscretePicker.getGridColumn && script.UIDiscretePicker.getCurrentSelection && script.UIDiscretePicker.setCurrentSelection) {
                var currentIndex =  script.UIDiscretePicker.getCurrentSelection();
                var gridColumn = script.UIDiscretePicker.getGridColumn();
                if (currentIndex - gridColumn >= 0) {
                    script.UIDiscretePicker.setCurrentSelection(currentIndex-gridColumn);
                } else {
                    print("Warning: There is no up button"); 
                }
            }
                    
            break;
        case 3:
            print("Warning: There is no up button"); 
            break;
        case 4:
            print("Warning: There is no up button");
            break;
        default:
            print("print Layout type doesn't exsit.");
            
    }
    
}



function initialize() {
    

    if (checkApiValid(script.UIDiscretePicker)) {
        layoutType = script.UIDiscretePicker.getLayoutType();
        count = script.UIDiscretePicker.getCount();
    }
}

function checkApiValid(scriptComponent) {
    
    return scriptComponent.getCount
        && scriptComponent.getLayoutType;
}


initialize();