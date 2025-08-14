
import { Image, ImageBackground, StyleSheet, Text, View, ScrollView } from "react-native";
// import 'package:google_fonts/google_fonts.dart';
import { Botao } from "../components/botao/Botao";
import { Input } from "../components/input/Input";
import { Card } from "../components/card/Card";

export default function Index() {
  return (
    <>
      {/* logo + imagem de fundo */}
      <ImageBackground source={require('../assets/images/image2.png')}
        style={styles.imgFundo}>
        <Image source={require('../assets/images/Group6.png')} style={styles.logo}></Image>
      </ImageBackground>
      <ScrollView style={styles.containerScroll}>

        {/* campo de consulta */}
        <View style={styles.container}>

          {/* titulo */}
          <Text style={styles.titulo}>Consulte seu CEP</Text>
          {/* input */}
          <Input />
          {/* botao */}
          <Botao tituloBotao='Consultar' />

          {/* card de informacao */}
          <Card card='Informações do CEP' />

        </View>
      </ScrollView>






    </>
  );
}

//Estilos dos meus componentes
const styles = StyleSheet.create({
  imgFundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%'
  },
  logo: {
    width: 100,
    height: 120
  },
  container: {
    alignItems: "center",
    width: "100%",
    minHeight: "100%",
    gap: 40
  },
  containerScroll: {
    flex: 1.5,
    paddingTop: 50,
    paddingBottom: 50,
    height: '100%'
  },
  titulo: {
    fontSize: 25,



  }
})
