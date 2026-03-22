// EnableChildByIndex.js
// Version: 0.1.0
// Event: OnAwake
// Description: Provides functions to enable selected object

//@input SceneObject objectsParent
//@input Component UIDiscretePicker
script.setSelectionObject = setSelectionObject;
var prevSelection = -1;
var initialized = false;

function setSelectionObject() {
    if (!initialized) {
        print("ERROR: Objects Controller is not initialized");
        return;
    }
    if (script.objectsParent.getChildrenCount()!== script.UIDiscretePicker.getCount()) {
        print("ERROR:Mismatch count between objects and UI");        
        return;
    }  
    
    
    
    var currentSelection = script.UIDiscretePicker.getCurrentSelection();
    if (prevSelection>-1) {
        script.objectsParent.getChild(prevSelection).enabled = false;        
    }
    script.objectsParent.getChild(currentSelection).enabled = true;
    prevSelection = currentSelection;
}

function initialize() {

    if (!script.objectsParent) {
        print("ERROR: Make sure to assign ObjectsParent Object");
        return;
    }
    if (!script.UIDiscretePicker) {
        print("ERROR: Make sure to assign UIDiscretePicker Script Component");
        return;
    }
    for (var i =0 ; i<script.objectsParent.getChildrenCount();i++) {
        script.objectsParent.getChild(i).enabled = false;
    }
    initialized = true;

}

initialize();
