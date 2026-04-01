import {useContext} from "react";
import {ThemeContext} from "./ThemeContext";

// import {View, Text, StyleSheet} from 'react-native';
// import {LinearGradient} from 'expo-linear-gradient';


// function durty(str){
//     return Boolean(str.match(/\d/g).map(Number).reduce((a,c)=>a+c,0))
// }

// export const Navbar = ({title,style}) => {

    



//     return (
//         <LinearGradient
//             colors={["#c00d0e","#ffff00","#00ff00"]}
//             start={{x:0.3,y:-0.2}}
//             end={{x:0.7,y:2}}
//         >
//             <View style={[styles.container,style]}>
//                 <Text style={styles.text}>{durty(title)?title:"To-DO"}</Text>
//             </View>
//         </LinearGradient>

//     )
// }



// const styles = StyleSheet.create({
//     container: {
//         height:100,
//         //backgroundColor: '#3949ab',
//         alignItems:"center",
//         justifyContent:"flex-end",
//         paddingBottom:20,
//     },
//     text:{
//         color:'#6874c1',
//         fontSize:21,
//         letterSpacing:2,
//     },
//     button:{
//         backgroundColor:'black',
//         color:"red",
//         fontSize:25,
//         borderRadius:20,
//         borderColor:'green',
//         borderWidth:3,
//     }
// })




import React, { useRef, useEffect } from "react";
import { Animated, View, Text, StyleSheet, Easing, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import {Ln} from './localizer';

const { width: SCREEN_WIDTH } = Dimensions.get("window");

/**
 * AnimatedNavbar
 * - Большой статический градиент (фон).
 * - Поверх него — узкая полоса-блик (полупрозрачно-белая или с градиентом),
 *   которая движется слева направо в бесконечном цикле.
 */
export const AnimatedNavbar = ({ lang,title, style }) => {

  const {theme} = useContext(ThemeContext)

  // Animated value: 0..1, будем интерполировать в пиксельное смещение
  const progress = useRef(new Animated.Value(0)).current;

  // ширина блика и расстояние, на которое он будет перемещаться
  // делаем блик существенно шире экрана, чтобы эффект был мягким
  const BLINK_WIDTH = SCREEN_WIDTH * 3;

  useEffect(() => {
    // создаём бесконечную анимацию: движение от 0 до 1, loop
    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 3000,        // скорость анимации: 2.5 секунды на один проход
        easing: Easing.ease, // равномерная скорость (без ускорения)
        useNativeDriver: true, // т.к. анимируем transform (translateX) — нативный драйвер безопасен
      }),
      {
        resetBeforeIteration: true // по умолчанию loop вернёт анимацию в начало
      }
    );

    animation.start();

    // cleanup: остановим анимацию при размонтировании
    return () => animation.stop();
  }, [progress]);

  // translateX интерполируется из [0..1] -> [-BLINK_WIDTH .. SCREEN_WIDTH + BLINK_WIDTH]
  // т.е. блик "въезжает" слева и уезжает справа полностью
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-BLINK_WIDTH, SCREEN_WIDTH + BLINK_WIDTH],
  });



  return (
    <View style={[styles.container, style]}>
      {/* 1) Статичный основной градиент (фон) */}
      <LinearGradient
        colors={[theme.navbar.start, theme.navbar.middle, theme.navbar.end]}
        start={{ x: 0.4, y: 0 }}
        end={{ x: 0.5, y: 1.5 }}
        style={styles.gradient}
      />

      {/* 2) Анимированный блик поверх фона */}
      <Animated.View
        pointerEvents="none" // пусть клики проходят сквозь блик к элементам под ним
        style={[
          styles.blinkWrapper,
          {
            transform: [{ translateX }], // единственная анимируемая трансформация
            width: BLINK_WIDTH*1.2, // длина полосы (шире экрана для мягкого эффекта)
          },
        ]}
      >
        {/* Внутри блика можно использовать LinearGradient для мягкого перехода цвета/прозрачности */}
        <LinearGradient
          colors={["rgba(255,255,255,0.7)", "rgba(184, 227, 227, 0.51)", "rgba(209, 216, 209, 0.1)"]}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.blink}
        />
      </Animated.View>

      {/* 3) Контент (текст) поверх всего */}
      <View style={styles.content}>
        <Text style={styles.text}>{title.slice(-1)==="0" ? Ln(lang).todoTitle : title}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 100,
    width: "100%",
    overflow: "hidden", // важно: блик выходит за границы, поэтому скрываем лишнее
    justifyContent: "flex-end",
    backgroundColor: "#0000", // прозрачное по умолчанию
  },
  gradient: {
    ...StyleSheet.absoluteFillObject, // занимает весь контейнер
  },
  // wrapper у блика — абсолютен, растянут по высоте, но ширина задаётся динамически
  blinkWrapper: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    // height будет равен контейнеру благодаря top/bottom:0
  },
  // реальный визуальный блик — сужается к краям (можно регулировать)
  blink: {
    flex: 1,
    width:40,
    transform:[{scaleX:5},{rotate:"85deg"}],
    // transform:[{scaleX:3.5},{rotate:"90deg"}],-идея анимации с несколькими горизонтальными полосками движущимися на встречу
    // borderRadius: 200,
    //marginVertical: 12, // немного "приподнять" блик от края для стиля
  },
  content: {
    height: 100,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 20,
  },
  text: {
    color: "#0c1233",
    fontSize: 21,
    letterSpacing: 2,
    // лёгкая тень для контраста на ярком фоне
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
