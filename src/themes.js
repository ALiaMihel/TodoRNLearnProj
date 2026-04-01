import {ThemeContext} from "./ThemeContext";

const backgrounds = {
    dark:"rgba(8,8,8,0.9)",
    light:"#FFFDD0",
    positive:"greenyellow",
}

const themes = {
    darkMode:{
        statusBarStyle:"light",//or not

        backgroundColor:backgrounds.dark,
////////////////////////////////////////////////////////
        navbar:{
            start:"#120a8f",
            middle:"#838996",
            end:"#232b2b",
            text:"#0c1233",
        },
        //headerBackgroundColor:"#403a3a",
        // headerTextColor:"gray",
////////////////////////////////////////////////////////
        input:{
            background:"rgba(85,85,85,0.3)",
            text:"#e5e4e2",
            border:"green",
            placeholder:"#008080",
        },
        // inputBackgroundColor:"gray",
        // placeholderColor:"#403a3a",
        // inputTextColor:'whitesmoke',
////////////////////////////////////////////////////////
        buttonAdd:{
            background:"#6631D7",
            text:"whitesmoke",
        },
        // backgroundButtonColor:"#6631D7",
        // borderButtonColor:"#B0B0B0",
        // textButtonColor:"whitesmoke",
////////////////////////////////////////////////////////
        dateCreated:{
            background:"#00008b",
            text:"#bfff00",
            boxShadow:"inset 0 0 15px 3px magenta",
        },
        // backgroundDateCreated:"#659DF2",
        // borderDateCreated:"#ADF0C7",
        // textColorDateCreated:"black",
////////////////////////////////////////////////////////
        noteTextColor:"rgba(0,168,107,0.8)",
        lineColor:"maroon",
////////////////////////////////////////////////////////
        miniSquare:{
            green:"#2DC75C",
            red:"#BD0A0A",
            border:"#DEDAFF"
        },
        // miniSquareGreen:"#2DC75C",
        // miniSquareRed:"#BD0A0A",
        // borderMiniSquare:"#DEDAFF",
////////////////////////////////////////////////////////
        buttonMode:{
            background:"rgba(151, 114, 230, 0.5)",
            text:"#00FFFF99"
        },
        // backgroundButtonMode:"#9772E6",
        // borderButtonMode:"#6631D7",
        // textButtonModeColor:"#FFFFFF",
////////////////////////////////////////////////////////
        animaBtn:{
            background:"skyblue",
            boxShadow:"bisque",
        },//? where is it button
////////////////////////////////////////////////////////
        sortBtn:{
            background:"#6631D7",
            text:"#dcdcdc",
        },
////////////////////////////////////////////////////////
        footer:{
            start:"rgba(18, 10, 143, 0.95)",
            end:backgrounds.dark,
        },
        // footerBackground:"#403A3A",
////////////////////////////////////////////////////////
        popup:{
            background:"#DEDAFF",
            text:"#6631D7",
            buttonBackground:"#6631D7",
            buttonText:"whitesmoke",
        },
        // popUpBgc:"#DEDAFF",
        // popUpTextColor:"#6631D7",
        // popUpBtnBgc:"#6631D7",
        // popUpBtnTextColor:"whitesmoke",
////////////////////////////////////////////////////////
    },

///*************************************************////
///*************************************************////

    lightMode:{
        statusBarStyle:"light",//or not

        backgroundColor:backgrounds.light,
////////////////////////////////////////////////////////
        navbar:{
            start:"#c00d0e",
            middle:"#ffff00",
            end:"#00ff00",
            text:"#0c1233",
        },
        // headerBackgroundColor:"#403a3a",
        // headerTextColor:"gray",
////////////////////////////////////////////////////////
        input:{
            background:"gray",
            text:"whitesmoke",
            border:"blue",
            placeholder:"#403a3a",
        },
        // inputBackgroundColor:"gray",
        // placeholderColor:"#403a3a",
        // inputTextColor:'whitesmoke',
////////////////////////////////////////////////////////
        buttonAdd:{
            background:"#6631D7",
            text:"whitesmoke",
        },
        // backgroundButtonColor:"#6631D7",
        // borderButtonColor:"#B0B0B0",
        // textButtonColor:"whitesmoke",
////////////////////////////////////////////////////////
        dateCreated:{
            background:"#659DF2",
            text:"black",
            boxShadow:"bisque",
        },
        // backgroundDateCreated:"#659DF2",
        // borderDateCreated:"#ADF0C7",
        // textColorDateCreated:"black",
////////////////////////////////////////////////////////
        noteTextColor:"rgb(0,33,71)",
        lineColor:"rgb(37,53,41)",
////////////////////////////////////////////////////////
        miniSquare:{
            green:"#2DC75C",
            red:"#BD0A0A",
            border:"#DEDAFF"
        },
        // miniSquareGreen:"#2DC75C",
        // miniSquareRed:"#BD0A0A",
        // borderMiniSquare:"#DEDAFF",
////////////////////////////////////////////////////////
        buttonMode:{
            background:"#9772E6",
            text:"#FFFFFF",
        },
        // backgroundButtonMode:"#9772E6",
        // borderButtonMode:"#6631D7",
        // textButtonModeColor:"#FFFFFF",
////////////////////////////////////////////////////////
        animaBtn:{
            background:"bluesky",
            boxShadow:"bisque",
        },
////////////////////////////////////////////////////////
        sortBtn:{
            background:"lightblue",
            text:"blue",
        },
////////////////////////////////////////////////////////

        footer:{
            start:"#D5AFE6",
            end:backgrounds.light,
        },
        // footerBackground:"#403A3A",
////////////////////////////////////////////////////////
        popup:{
            background:"#DEDAFF",
            text:"#6631D7",
            buttonBackground:"#6631D7",
            buttonText:"whitesmoke",
        },
        // popUpBgc:"#DEDAFF",
        // popUpTextColor:"#6631D7",
        // popUpBtnBgc:"#6631D7",
        // popUpBtnTextColor:"whitesmoke",

///*************************************************////
///*************************************************////

    },
    positiveMode:{
        statusBarStyle:"light",//or not

        backgroundColor:backgrounds.positive,
////////////////////////////////////////////////////////
        navbar:{
            start:"#c00d0e",
            middle:"#ffff00",
            end:"#00ff00",
            text:"#0c1233",
        },
////////////////////////////////////////////////////////

        input:{
            background:"gray",
            text:"whitesmoke",
            border:"blue",
            placeholder:"#403a3a",
        },
        // inputBackgroundColor:"gray",
        // placeholderColor:"#403a3a",
        // inputTextColor:'whitesmoke',
////////////////////////////////////////////////////////

        buttonAdd:{
            background:"lightblue",
            text:"green",
        },
        // backgroundButtonColor:"#6631D7",
        // borderButtonColor:"#B0B0B0",
        // textButtonColor:"whitesmoke",
        ////////////////////////////////////////////////////////

        dateCreated:{
            background:"skyblue",
            text:"blue",
            boxShadow:"bisque",
        },
        // backgroundDateCreated:"#659DF2",
        // borderDateCreated:"#ADF0C7",
        // textColorDateCreated:"black",
////////////////////////////////////////////////////////

        NoteTextColor:"black",
        lineColor:"maroon",
////////////////////////////////////////////////////////

        miniSquare:{
            green:"#2DC75C",
            red:"#BD0A0A",
            border:"#DEDAFF"
        },
        // miniSquareGreen:"#2DC75C",
        // miniSquareRed:"#BD0A0A",
        // borderMiniSquare:"#DEDAFF",
////////////////////////////////////////////////////////

        buttonMode:{
            background:"#F194FF",
            text:"black",
        },
        // backgroundButtonMode:"#9772E6",
        // borderButtonMode:"#6631D7",
        // textButtonModeColor:"#FFFFFF",
////////////////////////////////////////////////////////
        animaBtn:{
          background:"bluesky",
          boxShadow:"bisque",
        },
        // ?
////////////////////////////////////////////////////////
        sortBtn:{
          background:"lightblue",
          text:"blue",
        },
////////////////////////////////////////////////////////
        footer:{
          start:"rgba(74, 200, 172, 1.3)",
          end:backgrounds.positive,
        },
////////////////////////////////////////////////////////

        popup:{
            background:"rgba(246, 243, 24, 0.75)",
            text:"blue",
            border:"bisque",

            buttonBackground:"#2196F3",
            buttonText:"black",
        },
        // popUpBgc:"#DEDAFF",
        // popUpTextColor:"#6631D7",
        // popUpBtnBgc:"#6631D7",
        // popUpBtnTextColor:"whitesmoke",

    },
}














// darkMode:{
//     statusBarStyle:"light",
//
//         headerBackgroundColor:"gradient_white-blue-black_RGBA",
//         headerColor:"bisque",
//
//         inputBackgroundColor:"bisque",
//         placeholderColor:"gray",
//
//         backgroundColor:"black",
//         textColor:'whiteSmoke',
//         lineColor:"yellow",
//         backgroundButtonMode:"bisque",
//         textButtonModeColor:"blue",
//
//         footerBackground:"gradient_from_LightGray_to_Black",
//
// },

export  {themes};