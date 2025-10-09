import {View,StyleSheet,TextInput,Button} from "react-native";
import {useState} from "react";

export const AddToDo = (props) => {

    const[val,setVal]=useState("");


    return (
        <View style={styles.container}>
            <TextInput style={styles.input} placeholder={"you note"}
                    // onChangeText={text=>setVal(text)}
                       onChangeText={setVal}    // это типа метод-референс как в java
                       value={val}/>    {/*это нужно для очистки инпута без него тоже будет работать но инпут не будет очищаться при нажатии на кнопку*/}
            <Button title={"ADD"} onPress={()=>{
                props.onAdd(val)  // значение val передается в функцию родителя addTodo как аргумент тем самым изменяет state to.do , который мы в дальнейшем выводим в jsx
                setVal("")   // это очишает инпут а точнее стэйт значение которого мы затем передаем в value инпута
            }} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        width:"75%",
        borderWidth:2,
        borderRadius:10,

        // marginTop:15,
        // marginHorizontal:"auto",
    },
    input:{
        backgroundColor:"gray",
        color:"whitesmoke",
        fontSize:20,
        textAlign:"center",
        paddingRight:10,


        borderRadius:10,
        borderColor:"blue",
        borderWidth:1,
        width:"75%",
    },
    button:{
    }
})