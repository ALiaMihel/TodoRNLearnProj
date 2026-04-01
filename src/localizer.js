



export function Ln(language) {
    return {
        en:{
            sortBtn:"Sorting",
            addBtn:"Add",
            removeCompletedBtn:"Remove Completed",
            changeNoteBtn:"Change",
            deleteBtn:"Delete",
            languageBtn:"Language",
            placeHolderText:"you note",
            themeMode:"Theme",
            alertEmptyInput:"Not have todos for add to the list!",
            confirmChangesModal:"Confirm",

            todoTitle:"To-Do",
        },
        ru:{
            sortBtn:"Сортировка",
            addBtn:"+",
            removeCompletedBtn:"Удалить Выполненые",
            changeNoteBtn:"Править",
            deleteBtn:"Удалить",
            languageBtn:"Язык",
            placeHolderText:"пиши сюда",
            themeMode:"Тема",
            alertEmptyInput:"Надо что-то написать\nЧтобы в список добавлять",
            confirmChangesModal:"Сохранить",

            todoTitle:"Заметки",
        },
    }[language] || "language Not Changed"
}


//======================================================

// const langs = {
//         en:{
//             sortBtn:"Sorting",
//             addBtn:"Add",
//             removeCompletedBtn:"Remove Completed",
//             changeNoteBtn:"Change Note",
//             deleteBtn:"Delete",
//             languageBtn:"Language",
//             placeHolderText:"you note",
//             themeMode:"Theme",
//             alertEmptyInput:"Not have todos for add to the list!",
//             confirmChangesModal:"Confirm",
//         },
//         ru:{
//             sortBtn:"Сортировка",
//             addBtn:"+",
//             removeCompletedBtn:"Удалить Выполненые",
//             changeNoteBtn:"Править",
//             deleteBtn:"Удалить",
//             languageBtn:"Язык",
//             placeHolderText:"пиши сюда",
//             themeMode:"Тема",
//             alertEmptyInput:"Надо что-то написать\nЧтобы в список добавлять",
//             confirmChangesModal:"Сохранить",
//         },
// }
// this Proxy ony for my education
// export const LnProxy = (lang)=>{
//     return new Proxy(langs,{
//         get(target,prop){
//             if(prop in target[lang]) return target[lang][prop]
//
//             if(!target[lang]) return console.log(`The Language ${lang} not found in Dictionary`)
//                         // if(prop==="setLang") return (newLang)=>{
//                         //     console.log("\t\tMessage from Localizer")
//                         //     if(!(newLang in target)) return console.log(`The Language ${newLang} not found in Dictionary`)
//                         //     console.log(`Language was changed on ${newLang}`)
//                         //     return currentLang = newLang
//                         // }
//
//             if(!(prop in target[lang])) return console.log(`Missing ${prop} in Dictionary`)
//
//         }
//     })
// }