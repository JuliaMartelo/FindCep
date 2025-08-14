
import { Image, ImageBackground, ScrollView, StyleSheet, Text, View } from "react-native";
// import 'package:google_fonts/google_fonts.dart';
import { Botao } from "../components/botao/Botao";
import { Card } from "../components/card/Card";
import { Input } from "../components/input/Input";
import { useState } from "react";
import axios from "axios";

export default function Index() {

  const [cep, setCep] = useState("");
  const [jsonCep, setJsonCep] = useState({});

  async function consultarCep() {
    try {
      if (cep !== "" && cep.length === 8) {
        const resposta = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)
        //console.log(resposta)
        setJsonCep(resposta.data)
        //console.log(jsonCep)
      } else {
        setJsonCep({});
        alert("O cep esta incorreto. Digite com 8 numeros!")
      }
    } catch (error) {
      setJsonCep({});
      console.log(error);

    }


  }
    return (
      <>
        {/* logo + imagem de fundo */}
        <View style={styles.imagem}>
          <ImageBackground source={require('../assets/images/image2.png')}
            style={styles.imgFundo}>
            <Image source={require('../assets/images/Group6.png')} style={styles.logo}></Image>
          </ImageBackground>

        </View>
        <ScrollView style={styles.containerScroll}>

          {/* campo de consulta */}
          <View style={styles.container}>

            {/* titulo */}
            <Text style={styles.titulo}>Consulte seu CEP</Text>
            {/* input */}
            <Input valorCep={cep} onChangeValorCep={e => { setCep(e); console.log(e); }}
            />
            {/* botao */}
            <Botao tituloBotao='Consultar' onPress={consultarCep} />

            {/* card de informacao */}
            {jsonCep.cep && (

              <Card card='Informações do CEP'
              cep={jsonCep.cep}
              logradouro={jsonCep.logradouro}
              bairro={jsonCep.bairro}
              uf={jsonCep.uf}
              estado={jsonCep.estado}
              regiao={jsonCep.regiao}
              
              
              />
            )}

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
    gap: 30
  },
  containerScroll: {
    flex: 1.5,
    paddingTop: 50,
    paddingBottom: 50,
    height: '100%'
  },
  titulo: {
    fontSize: 25,
    fontWeight: 600,
    fontFamily: "Poppins-Bold",
    color: '#000000'



  },
  imagem: {
    height: '40%',

  }
})
