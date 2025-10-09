import {View, Text, StyleSheet} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';

export const Navbar = ({title,style}) => {
    return (
        <LinearGradient
            colors={["#c00d0e","#ffff00","#00ff00"]}
            start={{x:0.3,y:0}}
            end={{x:0.7,y:1}}
        >
            <View style={[styles.container,style]}>
                <Text style={styles.text}>{title?title:"To-DO"}</Text>
            </View>
        </LinearGradient>

    )
}



const styles = StyleSheet.create({
    container: {
        height:100,
        //backgroundColor: '#3949ab',
        alignItems:"center",
        justifyContent:"flex-end",
        paddingBottom:20,
    },
    text:{
        color:'#6874c1',
        fontSize:21,
        letterSpacing:2,
    },
    button:{
        backgroundColor:'black',
        color:"red",
        fontSize:25,
        borderRadius:20,
        borderColor:'green',
        borderWidth:3,
    }
})