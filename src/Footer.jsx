import {SortBtn} from "./SortBtn";
import {StyleSheet} from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import {useContext} from "react";

import {Ln} from './localizer'
import {ThemeContext} from "./ThemeContext";



export default function Footer({lang,setLang,setPage,todoList,setTodoList}){

    const {theme} = useContext(ThemeContext)

    return(
        <LinearGradient
            colors={[theme.footer.start,theme.footer.end]}
            start={{x:0.5,y:0.55}}
            end={{x:0.5,y:0}}
            style={{
            height: "10%",
            flexDirection:"row",
            alignItems:"center",
            justifyContent:"space-around",
            // backgroundColor:"rgba(74, 200, 172, 1.3)",

        }}>
            <SortBtn setLang={setLang} >{Ln(lang).languageBtn}</SortBtn>
            {/*<SortBtn setLang={setLang} >{LnProxy(lang).languageBtn}</SortBtn>  <- THIS only training*/}
            <SortBtn todoList={todoList} setTodoList={setTodoList}>{Ln(lang).removeCompletedBtn}</SortBtn>
            <SortBtn id={"changeThemeBtn"}>{Ln(lang).themeMode}</SortBtn>

            {/* <SortBtn setPage={setPage} id={"Tasks"} style={styles.downNawBtn}>Tasks</SortBtn>
            <SortBtn setPage={setPage} id={"ShoppingList"} style={styles.downNawBtn} >Shopping List</SortBtn>
            <SortBtn setPage={setPage} id={"Events"} style={styles.downNawBtn} >Events</SortBtn> */}
        </LinearGradient>
    )
}

const styles = StyleSheet.create({
    downNawBtn:{
        minWidth:"25%",
        borderColor: "blue",
        borderWidth: 0.5,
        borderRadius:42,
        padding:0
    },
})