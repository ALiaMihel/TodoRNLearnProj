import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert , FlatList,Pressable} from 'react-native';
import {useState,useEffect} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

import {AnimatedNavbar} from './src/Navbar';
import {AddToDo} from './src/AddTodo';
import {TodoNote } from './src/TodoNote';
import {SortBtn} from './src/SortBtn'
import {ShoppingList,Events} from './src/ListLayouts'
import Footer from './src/Footer'

import {ThemeContext} from './src/ThemeContext';
import {themes} from './src/themes';

import {Ln} from './src/localizer'

// let curentTheme = themes['lightMode']

export default function App() {

    const [lang,setLang] = useState("en")
    
    useEffect(()=>{
        console.log("=========================")
        loadLanguage()
    },[])
    async function loadLanguage(){
        try {
            const loadedLanguage = await AsyncStorage.getItem("language")
            if(loadedLanguage){
                const loadedLang = JSON.parse(loadedLanguage)
                setLang(loadedLang)
            }
        } catch (error) {
            Alert.alert("Can`t Loading Language")
        }
    }
    
    
    
    useEffect(()=>{
        saveLanguage()
    },[lang])
    async function saveLanguage(){
        try {
            await AsyncStorage.setItem("language",JSON.stringify(lang))
        } catch (error) {
            Alert.alert("I couldn't set the language in AsyncStorage")
        }
    }


    // const startNote = ["go run in the park","bay milk", "wash car","kill Jo","fuck the police","relax on the beach","go run in the park","bay milk", "wash car","kill Jo","fuck the police","relax on the beach","go run in the park","bay milk", "wash car","kill Jo","fuck the police","relax on the beach"]

    //  function returnTodo(arr){
        // return arr.reduce((acc,item,idx)=>{
        //     const obj = {
        //         id:idx.toString(),
        //         text:item,
        //     }
        //     acc.push(obj)
        //     return acc;
        // },[])
    //     reduce здесь не совсем уместен т.к.возвращается тот же массив той же длинны , но с измeнeнными значениями
    //     поэтому лучше использовать map
    //===========================================
    //     return arr.map((el,idx)=>({
    //         id:idx,
    //         text:el,
    //     }))
    // или еше короче ++++++++++++++++++++++++
        // return arr.map((e,i)=>({dateCreated:{
        //         hours:String(new Date().getHours()).padStart(2, '0'),
        //         minutes:String(new Date().getMinutes()).padStart(2, '0'),
        //         day:String(new Date().getDate()).padStart(2, '0'),
        //         month:String(new Date().getMonth()).padStart(2, '0')

            // },id:i,text:e}))// круглые скобки после стрелки говорят js воспринимать дальнейшее как выражение
    //   а не как тело функции
    // }
////////////////////////////////////////////////////////////////////
    const themeOrder = ["positiveMode","lightMode","darkMode"]
    const [themeMode,setThemeMode]=useState(null)//это устраняет "мигание", и в рендере если null то return null
    const changeTheme = () => {
        setThemeMode(prev=>{
            // const currentInex = themeOrder.indexOf(prev)
            // const nextIndex = (currentInex+1)%themeOrder.length
            // return themeOrder[nextIndex]

            // save themeMode
            return themeOrder[(themeOrder.indexOf(prev)+1)%themeOrder.length]//!? я выпендриваюсь )))
        })
    }
    const theme = themes[themeMode];
////////////////////////////////////////////////////////////////////
    const[todoList,setTodoList]=useState([]);

    const[countCompleted,setCountCompleted]=useState(0)

    useEffect(()=>{
        loadData()
        loadThemeMode()
    },[])
    
    async function loadData (){
        try {
            const memoryData = await AsyncStorage.getItem("taskList")
            if (memoryData) {
                const loadedData = JSON.parse(memoryData)
                setTodoList(loadedData)
                setCountCompleted(loadedData.filter(e=>e.isCompleted).length)// calcualtong actuality count completed tasks
            }else{//                                                            with first loading app in useEffect
                setTodoList([])
            }
        }catch (e){
            console.log(e)
        }
    }

    async function loadThemeMode(){
        try{
            const currentTheme = await AsyncStorage.getItem("theme")
            if (currentTheme) setThemeMode(JSON.parse(currentTheme))
            else setThemeMode("lightMode")
        }catch (e){console.log(e)}
    }

    async function saveThemeMode(){
        try{
            await AsyncStorage.setItem("theme",JSON.stringify(themeMode))
        }catch (e){console.log(e)}
    }

    useEffect(()=>{saveThemeMode()},[themeMode])

    
    useEffect(()=>{
        saveData()
        setCountCompleted(todoList.filter(e=>e.isCompleted).length)// calculating actual count for completed tasks
    },[todoList])//                                                         with every change todoList
    async function saveData(){
        try{
            await AsyncStorage.setItem("taskList",JSON.stringify(todoList))
        }catch(e){
            Alert.alert("Data Saving Error")
        }
    }


    function addTodo(text){
        // const newTodo = {
        //     id:Date.now().toString(),
        //     text:text,
        // }
        // setTodo(prev=>[...prev,newTodo])

        if(text.trim()!==""){
            const date = new Date()
            setTodoList(prev=>[

                {
                dateCreated:{
                    month:String(date.getMonth()+1).padStart(2, '0'),
                    day:String(date.getDate()).padStart(2, '0'),
                    hours:String(date.getHours()).padStart(2, '0'),
                    minutes:String(date.getMinutes()).padStart(2, '0')
                },
                isCompleted:false,
                id:Date.now().toString(),
                text,
            },...prev,])

        }else{
            Alert.alert(Ln(lang).alertEmptyInput)
        }
    }

    function removeTodo(pressId){
        setTodoList((prev)=>prev.filter(el=>el.id!==pressId))
    }
    function taskChanges(pressId,changedTask){
        setTodoList(prev=>prev.map(el=>{
            if (el.id===pressId) {
                return {...el,text:changedTask}// <-не мутация создание нового объекта goodPractise
            }
            return el
        }))
    }
    function taskIsCompleted(pressId){
        setTodoList(prev=>prev.map(el=>{
            if (el.id===pressId) {
                return {...el,isCompleted:true}// <-не мутация создание нового объекта goodPractise
            }
            return el
        }))
    }
    // ===========================================================
    // function getRandomNumber(){
    //     return Math.floor(Math.random()*1000);
    // }
    // const [statePushedIndex,setStatePushedIndex] = useState(null);
    //============================================================
    const [reverse,setRevers]=useState(false)

    // const [page,setPage]=useState("Tasks")

    // const [language,setLanguage] = useState("en")
    // const dict = {
    //     language1:language==="ru"?"изменить язык":"change language",
    //     language2:language==="ru"?"Сортировка":"Sorting",
    // }




    //============================================================
    if(!themeMode)return null// пока тема не загрузилась из стораджа ниче не показываем
        // это устраняет "мигание"

    return (
      <ThemeContext.Provider value={{theme,changeTheme}}>
        <View style={styles.wrapper} >
          <StatusBar style="dark" hidden={false} />
          <AnimatedNavbar lang={lang} title={countCompleted+"_&_"+(todoList.length)} />
          <View style={[styles.container,{backgroundColor:theme.backgroundColor}]}>


              <View style={styles.header}>
                  <SortBtn setRevers={setRevers} title={Ln(lang).sortBtn}/>
                  <AddToDo onAdd={addTodo} lang={lang} />
              </View>


              {
                  (<FlatList style={styles.listTodoWrapper}
                                    data={reverse ? [...todoList].reverse() : [...todoList]}
                                    renderItem={({item})=> (<TodoNote  todoObj={item}
                                                                       onDellTodo={removeTodo}
                                                                       onChangeTask={taskChanges}
                                                                        setTaskIsCompleted={taskIsCompleted}
                                                                       setCountCompleted={setCountCompleted}
                                                                       lang={lang}
                                    />)}
                                    keyExtractor={item=>item.id.toString()}
                  />)}

              {/* {page==="ShoppingList" && <ShoppingList />}
              {page==="Events" && <Events />} */}




          </View>
          <Footer lang={lang} setLang={setLang} todoList={todoList} setTodoList={setTodoList}/>

{/*================================================================================================*/}
{/*          <Text style={{textAlign:"center",fontSize:21}}>This Will Be Game Flex-Grow</Text>*/}

{/*              <View style={styles.flexGrid}>*/}
{/*                  {[...Array(7)].map((e,i,array)=>{*/}
{/*                      e=getRandomNumber()*/}

{/*                      if (i===statePushedIndex)e=getRandomNumber()*/}

{/*                      return <SquareFlexGrid index={i} title={e} last={array.length-1} key={i}*/}
{/*                            pushedIndex={setStatePushedIndex}*/}
{/*                      />*/}
{/*                  })}*/}
{/*              </View>*/}

      </View>
      </ThemeContext.Provider>
  );
}
const styles = StyleSheet.create({
    sort:{
        borderRadius:10,
        backgroundColor:"lightblue",
        justifyContent:"center",
        alignItems:"center",
        padding:10,
        height:40
    },
    // non used styles which up

    header:{
      flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        gap:15,
    },
  container: {
      gap:15,
      flex:1,
      // height:"100%",

    alignItems: 'center',
    paddingVertical: 20,
  },
    wrapper:{
        flex:1,
        // backgroundColor: '#725142AF',

    },
    listTodo:{
      fontSize: 28,
      borderBottomWidth: 1,
      borderBottomColor:"blue",
        marginBottom: 20,
        textAlign:"center",
        // width:'50%',
        marginHorizontal: "auto",

    },
    listTodoWrapper:{
      // height:200,
        flex:1,
        width:'100%',
        gap:10,//!
    },





    flexGrid:{
        flex:1,
        flexDirection:"row",
        flexWrap:'wrap',
        justifyContent:"flex-start",
        alignItems:"flex-start",

        backgroundColor:"lightgray",
        width:'95%',
        margin:"auto",
        marginVertical:20,
        borderRadius:15,

    },
});
