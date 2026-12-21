const defaultBodyBackgroundColor = "rgb(1, 1, 12)";
let currentProjectBackground = -1;


function SwitchBackgroundColor(projectNumID, color) {
    if (currentProjectBackground === projectNumID) {
        document.body.style.backgroundColor = defaultBodyBackgroundColor;
        currentProjectBackground = -1;
    }
    else {
        document.body.style.backgroundColor = color;
        currentProjectBackground = projectNumID;
    }
}

function ProjectHeadToggle(projectNumID) {

    switch (projectNumID) {
        case 0:
            SwitchBackgroundColor(projectNumID, "rgb(93, 0, 93)");
            break;
        case 1:
            SwitchBackgroundColor(projectNumID, "rgb(53, 53, 53)");
            break;
        case 2:
            SwitchBackgroundColor(projectNumID, "rgb(89, 9, 9)");
            break;
        case 3:
            SwitchBackgroundColor(projectNumID, "rgb(196, 131, 2)");
            break;
        case 4:
            SwitchBackgroundColor(projectNumID, "rgb(14, 127, 22)");
            break;
        case 5:
            SwitchBackgroundColor(projectNumID, "rgb(35, 35, 35)");
            break;

        default:
            break;
    }
}


