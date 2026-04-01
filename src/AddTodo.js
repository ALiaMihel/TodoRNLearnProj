import {View,StyleSheet,TextInput,Pressable,Text} from "react-native";
import {useState,useContext} from "react";
import {press} from './animaBtn'

import {Ln} from './localizer'
import {ThemeContext} from "./ThemeContext";

export const AddToDo = (props) => {

    const[val,setVal]=useState("");

    const {theme} = useContext(ThemeContext)

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input,
                    {backgroundColor:theme.input.background,
                        color:theme.input.text,
                        borderColor:theme.input.border,}
                ]}
                placeholder={Ln(props.lang).placeHolderText}
                placeholderTextColor={theme.input.placeholder}
                       multiline={true}
                    // onChangeText={text=>setVal(text)}
                       onChangeText={setVal}    // это типа метод-референс как в java
                       value={val}/>    {/*это нужно для очистки инпута без него тоже будет работать но инпут не будет очищаться при нажатии на кнопку*/}

            <Pressable
                style={({pressed})=>[
                    styles.adding,
                    {backgroundColor:theme.buttonAdd.background},
                    pressed && press.pres]}
                onPress={()=>{
                    props.onAdd(val)  // значение val передается в функцию родителя addTodo как аргумент тем самым изменяет state to.do , который мы в дальнейшем выводим в jsx
                    setVal("")  // это очишает инпут а точнее стэйт значение которого мы затем передаем в value инпута
                }}
            >
                <Text style={{
                    fontWeight:"bold",
                    fontSize:18,
                    color:theme.buttonAdd.text,}}>{Ln(props.lang).addBtn}</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({

    adding:{
        width:60,
        padding:10,
        borderRadius:10,
        justifyContent:"center",
        alignItems:"center",
    },

    container: {
        flexDirection:"row",
        alignItems:"center",
        width:"75%",
        gap:20
    },
    input:{
        fontSize:20,
        textAlign:"center",
        paddingRight:10,
        borderRadius:10,
        borderWidth:1,
        width:"75%",
    },
    button:{
    }
})