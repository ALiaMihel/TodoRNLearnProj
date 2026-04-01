import {Pressable, Text,StyleSheet} from "react-native";
import {useContext} from "react";
import {ThemeContext} from "./ThemeContext"


export default function ButtonMode({isCompleted,setVisible,removeTask,idTask,children}){

    const {theme} = useContext(ThemeContext);

    return(
        <Pressable
            style={
            [styles.button,{backgroundColor:theme.buttonMode.background}]}
            onPress={()=>{isCompleted
                                    ? removeTask(idTask)
                                    : setVisible(true)}}>
            <Text style={{color: theme.buttonMode.text}} >{children}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 10,
        //padding: 10,
        elevation: 2,
        width:80,
        height:30,
        justifyContent:"center",
        alignItems:"center"
    },
    text:{
        color:"black",
    }
})