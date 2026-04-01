import {useState,useMemo,useEffect,useContext} from 'react';
import {View, Text, TextInput, StyleSheet, TouchableOpacity,Pressable,Modal} from 'react-native';
import ButtonMode from "./ButtonMod.";
import { Ln } from './localizer';
import {ThemeContext} from "./ThemeContext";

function getSquareStyle(color,isCompleted){
    return {
        backgroundColor:color,
        opacity:isCompleted ? 0.15: 0.7,
        boxShadow:!isCompleted ? "inset 0 0 3px 6px skyblue" : "none"
    }
}


export const TodoNote = (props) => {
    // const isCompleted = props.todoObj.isCompleted//<- this clear code without state for component OBSERVER
    // для компонента который не управляет состоянием
    const {theme} = useContext(ThemeContext)

    const [isCompleted, setIsCompleted] = useState(props.todoObj.isCompleted);
    const [visible,setVisible]=useState(false)
    const [changedVal,setChangedVal]=useState(props.todoObj.text)

    useEffect(()=>{
        setIsCompleted(props.todoObj.isCompleted)
    },[props.todoObj.isCompleted])


    const memoGreenSquareStyle = useMemo(()=>getSquareStyle("rgba(6, 69, 227, 0.92)",isCompleted), [isCompleted]);
    const memoRedSquareStyle = useMemo(()=>getSquareStyle("red",!isCompleted), [isCompleted]);


    function saveAndExit(){
        setVisible(false)
        props.onChangeTask(props.todoObj.id,changedVal)
    }
    return (

            <View style={styles.wrapWrap}>
                <TouchableOpacity onPress={()=> {
                    // props.setCountCompleted(p=>!props.todoObj.isCompleted// verify on field props.todoObj.isCompleted
                    //                                 ? p+1
                    //                                 : p)
                                    // !isCompleted && function ShowCat()-prop
                    //setIsCompleted(true)//  "this is not necessary"    change field props.todoObj.isCompleted -> setTodoList fun "taskIsCompleted" analog fun changeTask
                    props.setTaskIsCompleted(props.todoObj.id)
                }}
                                  onLongPress={()=>props.onDellTodo(props.todoObj.id)}

                >
                <View style={[styles.default,props.style,]}>

                    <Text style={
                        [styles.date,
                            {backgroundColor:theme.dateCreated.background,
                                color:theme.dateCreated.text,
                                boxShadow:theme.dateCreated.boxShadow,}]
                    }>{
                        props.todoObj.dateCreated.hours+":"+
                        props.todoObj.dateCreated.minutes+"\n"+
                        props.todoObj.dateCreated.day+"-"+
                        props.todoObj.dateCreated.month}
                    </Text>


{/* and this verify on props.todoObj.isCompleted instead of isCompleted */}
                    <Text style={
                        [styles.note,
                            {borderBottomColor:theme.lineColor,
                            color:theme.noteTextColor,},
                            props.todoObj.isCompleted && {textDecorationLine:"line-through",opacity:0.35}]}>
                        {props.todoObj.text}
                    </Text>

                    <View style={styles.wrapperButtons}>
                        <View style={styles.squareWrap}>
                            <View style={[styles.square ,memoGreenSquareStyle]}></View>
                            <View style={[styles.square ,memoRedSquareStyle]}></View>
                        </View>

                        {props.todoObj.isCompleted //and this verify on props.todoObj.isCompleted instead of isCompleted
                            ? <ButtonMode removeTask={props.onDellTodo}
                                          idTask={props.todoObj.id}
                                          isCompleted={props.todoObj.isCompleted}
                            >{Ln(props.lang).deleteBtn}</ButtonMode>
                            : <ButtonMode setVisible={setVisible}>{Ln(props.lang).changeNoteBtn}</ButtonMode>}
                </View>

                </View>
                </TouchableOpacity>

                {/*ВЫНЕСТИ MODAL В КОМПОНЕНТ*/}
                <Modal
                    visible={visible}
                    transparent={true}
                    animationType="fade"
                    onRequestClose={()=>setVisible(false)}
                >
                    <View style={styles.overlay}
                            onStartShouldSetResponder={()=>true}
                            onResponderRelease={()=>saveAndExit()}
                    >
                        <View style={styles.modal}>
                            <TextInput style={styles.textModal}
                                multiline={true}
                                value={changedVal}
                                onChangeText={(e)=>{setChangedVal(()=>e)}}
                            />

                            <Pressable
                                onPress={()=>{
                                    saveAndExit()
                                }}
                                style={[styles.button , styles.btnClose]}><Text style={styles.text}>{Ln(props.lang).confirmChangesModal}</Text>
                            </Pressable>
                        </View>
                    </View>
                </Modal>

            </View>

    )
}

const styles = StyleSheet.create({

    modal:{
        backgroundColor:"rgba(246, 243, 24, 0.75)",
        width:"80%",
        minHeight:250,
        alignItems:"center",
        justifyContent:"space-between",
        gap:"5%",
        paddingVertical:20,
        position:"absolute",
        top:"20%",
        left:"10%",
        borderRadius:15,
        shadowColor:"yellowgreen",
        shadowOffset:{width:3,height:3},
        shadowOpacity:0.5,
        shadowRadius:5,
        elevation:20,
    },

    overlay:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor: 'rgba(0,0,0,0.8)'
    },
    textModal: {
        color: 'blue',
        fontWeight: 'bold',
        fontSize:21,
        letterSpacing:1.5,
        textAlign: 'center',
        padding:"5%",

        borderWidth:2,
        borderRadius:10,
        borderColor:"bisque",
        width:"80%"
    },
    button: {
        borderRadius: 10,
        //padding: 10,
        elevation: 2,
        width:80,
        height:30,
        justifyContent:"center",
        alignItems:"center"
    },

    btnClose:{
        backgroundColor:"#2196F3",
        width:100,
        alignItems:"center",
        justifyContent:"center",
    },
    text:{
        color:'black',
    },



    wrapWrap:{
      alignItems:"center",
        justifyContent:"space-between",
        marginBottom:10

    },
    wrapperButtons:{
        gap:10,
    },
    default:{
        flexDirection:"row",
        width:"80%",
        alignItems:"flex-start",
        justifyContent:"space-between",
            gap:"4%",
    },
    note:{
        fontSize:30,
        paddingHorizontal:"5%",
        borderBottomWidth:1,
        width:"75%",
        minHeight:75,


    },
    squareWrap:{
        flexDirection:"row",
        justifyContent:"space-between",
        gap:"5%",
        paddingTop:"2%",
    },
    square:{
        height:30,
        width:30,
        borderRadius:5,
    },
    date:{
      fontSize:15,
        borderRadius:20,
        width:50,
        height:50,
        textAlign:"center",
        position:"relative",
        top:10,
        paddingTop:5,
        opacity:0.5
    },
})