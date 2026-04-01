import {Pressable,Animated, StyleSheet, Text} from "react-native";
import {useRef} from 'react'
// import {press} from './animaBtn'
// import { language } from "./localizer";

import {LnProxy} from './localizer'
import {useContext} from 'react';
import {ThemeContext} from "./ThemeContext";


export function SortBtn({setLang,todoList,setTodoList,setRevers,setPage,id,style,title,children}){

    

    const scaleAnima = useRef(new Animated.Value(1)).current

    function pressIn(){
        Animated.timing(scaleAnima,{
            toValue:1.3,
            duration:200,
            useNativeDriver:true,
            boxShadow:"0 0 20px 10px red",// не работает как в CSS  изучи этот момент
        }).start()
    }
    function pressOut(){
        Animated.timing(scaleAnima,{
            toValue:1,
            duration:400,
            useNativeDriver:true,
        }).start()
    }

    const {theme,changeTheme} = useContext(ThemeContext)
    return(
        <Animated.View style={{transform:[{scale:scaleAnima}]}}>
            <Pressable
                style={({pressed})=>
                    [styles.sort,
                     {backgroundColor: theme.sortBtn.background},
                     style && style]}
                onPress={()=>{
                            setLang && setLang(p=>p==="en" ? "ru": "en")

                            setRevers && setRevers(p=>!p)
                    // setPage && setPage(id)
                            todoList && setTodoList && setTodoList(()=>todoList.filter(e=>!e.isCompleted))

                            id==="changeThemeBtn" && changeTheme()
                    
                }}

                onPressIn={pressIn}
                onPressOut={pressOut}

            >
                {/*{({pressed})=>(// !!!!!*/}
                <Text style={[{
                    textAlign:"center",
                    color:theme.sortBtn.text,
                    fontWeight:"bold"},
                    // pressed && {fontSize:28,color:"white"}
                ]}>{title?title:children?children:"BITCOIN"}</Text>
                {/*)}*/}
            </Pressable>
        </Animated.View>
    )
}



const styles = StyleSheet.create({
    sort: {
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        padding: 10,
        height: 40,
    },
})