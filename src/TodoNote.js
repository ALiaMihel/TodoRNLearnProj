import {useState,useMemo} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

function getSquareStyle(color,isCompleted){
    return {
        backgroundColor:color,
        opacity:isCompleted ? 0.3: 1,
        boxShadow:!isCompleted ? "inset 0 0 5px 3px yellow" : "none"
    }
}

export const TodoNote = (props) => {
    const[isCompleted, setIsCompleted] = useState(false);


    const memoGreenSquareStyle = useMemo(()=>getSquareStyle("green",isCompleted), [isCompleted]);
    const memoRedSquareStyle = useMemo(()=>getSquareStyle("red",!isCompleted), [isCompleted]);



    return (

            <View style={styles.wrapWrap}>
                <TouchableOpacity onPress={()=> setIsCompleted(!isCompleted)}
                                  onLongPress={()=>props.onDellTodo(props.todoObj.id)}
                >
                <View style={[styles.default,props.style,]}>
                    <Text style={[styles.note,isCompleted && {textDecorationLine:"line-through"}]}>{props.todoObj.text}</Text>
                    <View style={styles.squareWrap}>
                        <View style={[styles.square ,memoGreenSquareStyle]}></View>
                        <View style={[styles.square ,memoRedSquareStyle]}></View>
                    </View>
                </View>
                </TouchableOpacity>
            </View>

    )
}

const styles = StyleSheet.create({
    wrapWrap:{
      alignItems:"flex-end"
    },
    default:{
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"flex-start",
        paddingHorizontal:15,
        // marginBottom:10,!
        gap:"5%",
    },
    note:{
        fontSize:30,
        width:'68%',
        paddingHorizontal:5,
        borderBottomColor:"whitesmoke",
        borderBottomWidth:1,

    },
    squareWrap:{
        flexDirection:"row",
        justifyContent:"space-between",
        gap:"5%",
        paddingTop:"2%",
    },
    square:{
        height:25,
        width:25,
        borderRadius:5,
    }
})