import {View, StyleSheet, Text,TouchableOpacity} from 'react-native';
import {useState} from "react";

// Object Map !!!?
//#55c4a2,#bfd17f,#61d316
const getColorSquare = (numb) => ({
    // backgroundColor:{
    //     1:"red",
    //     2:"green",
    //     3:"yellow",
    // }[idx] || "blue",

    backgroundColor:numb>1 && numb <32
                        ? "green"
                        : numb>=32 && numb <71
                        ? "red"
                        : numb>=71 && numb < 134
                        ? "yellow"
                        : numb>=134 && numb < 248
                        ? "violet"
                        : numb>=248 && numb <= 490
                        ? "maroon"
                        : numb>=248 && numb <= 490 && numb % 2 === 0
                        ? "greenyellow"
                        : numb>=490 && numb <= 700
                        ? "#fd6f52"
                        :"#55c4a2"

})


const flexGridTemlate=(index,last)=>({
    minWidth:index===3?"66%":"33%",// при некоторых условиях простые width and height ломаются
    minHeight:index===4?"66%":"33%",// -> надо ставить minWidth and minHeight
    top:index===last||index===last-1?"-33%":0,
})


export default function SquareFlexGrid({index,title,last,pushedIndex}){

    //const [newTitle,setNewTitle]=useState(title)// for to change only one pushed element

    return (
        <TouchableOpacity onPress={()=>{
            pushedIndex(index)}}>
            <View style={[styles.container,getColorSquare(title),last===6&&flexGridTemlate(index,last)]}>
                <Text style={{fontSize:32}}>{title}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        minWidth: '33.3%',
        height: '33.3%',

        borderWidth: 3,
        borderColor: 'white',
        borderRadius: 10,

        justifyContent:"center",
        alignItems:"center",

        position:"relative",
    }
})