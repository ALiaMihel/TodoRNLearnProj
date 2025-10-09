import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,ScrollView, Alert , FlatList} from 'react-native';
import {useState,useEffect} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

import {Navbar as Nav} from './src/Navbar';
import {AddToDo} from './src/AddTodo';
import {TodoNote } from './src/TodoNote';
import Square from './src/Square';

export default function App() {
    //const startNote = ["go run in park","bay milk", "wash car","kill Jo","fuck the police","relax on the beach"]

   // function returnTodo(arr){
        // return arr.reduce((acc,item,idx)=>{
        //     const obj = {
        //         id:idx.toString(),
        //         text:item,
        //     }
        //     acc.push(obj)
        //     return acc;
        // },[])
    //     reduce здесь не совсем уместен т.к.возвращается тот же массив той же длинны , но с измкнкнными значениями
    //     поэтому лучше использовать map
    //===========================================
    //     return arr.map((el,idx)=>({
    //         id:idx,
    //         text:el,
    //     }))
    // или еше короче ++++++++++++++++++++++++
       // return arr.map((e,i)=>({id:i,text:e}))// круглые скобки после стрелки говорят js воспринимать дальнейшее как выражение
    //   а не как тело функции
    //}



    const[todoList,setTodoList]=useState([]);

    useEffect(()=>{
        loadData()
    },[])

    async function loadData (){
        try {
            const memoryData = await AsyncStorage.getItem("taskList")
            if (memoryData) {
                setTodoList(JSON.parse(memoryData))
            }else{
                setTodoList([])
            }
        }catch (e){

            console.log(e)
        }
    }


    useEffect(()=>{
        saveData()
    },[todoList])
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
            setTodoList(prev=>[{
                id:Date.now().toString(),
                text,
            },...prev])
        }else{
            Alert.alert("No todos added to the list!")
        }
    }

    function removeTodo(pressId){
        setTodoList((prev)=>prev.filter(el=>el.id!==pressId))
    }
    // ===========================================================
    function getRandomNumber(){
        return Math.floor(Math.random()*1000);
    }
    const [statePushedIndex,setStatePushedIndex] = useState(null);
    //============================================================
    return (
      <View style={styles.wrapper} >
          <StatusBar style="light" />
          <Nav />
          <View style={styles.container}>
              <AddToDo onAdd={addTodo} />
              <Text style={{fontSize:21,textAlign:"center"}}>
                  2.реализуй корректировку существующих задач. пусть вылетает рорар с коректируемым note</Text>

              <FlatList style={styles.listTodoWrapper}
                data={todoList}
                renderItem={({item})=> (<TodoNote  todoObj={item} onDellTodo={removeTodo}/>)}
                keyExtractor={item=>item.id.toString()}
              />
          </View>
{/*================================================================================================*/}
          <Text style={{textAlign:"center",fontSize:21}}>Game Flex-Grow</Text>

              <View style={styles.flexGrid}>
                  {[...Array(7)].map((e,i,array)=>{
                      e=getRandomNumber()

                      if (i===statePushedIndex)e=getRandomNumber()

                      return <Square index={i} title={e} last={array.length-1} key={i}
                            pushedIndex={setStatePushedIndex}
                      />
                  })}
              </View>

      </View>
  );
}
const styles = StyleSheet.create({
  container: {
      backgroundColor: "yellowgreen",
      gap:15,

    alignItems: 'center',
    paddingVertical: 20,
  },
    wrapper:{
        flex:1,
        backgroundColor: '#725142AF',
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
      height:200,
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
