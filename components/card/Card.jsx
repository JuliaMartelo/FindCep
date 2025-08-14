import { View, StyleSheet, Text, ScrollView } from "react-native"



export const Card = ({ card, cep, logradouro, bairro, uf, estado, regiao }) => {
    return (
        <View style={styles.Card} >
            <Text>{card}</Text>
            <View>
                <Text style={styles.tituloValor}>CEP:</Text>
                <Text style={styles.valor}> {cep} </Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Logradouro:</Text>
                <Text style={styles.valor}>{logradouro} </Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Bairro:</Text>
                <Text style={styles.valor}>{bairro}</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>UF:</Text>
                <Text style={styles.valor}>{uf}</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Estado:</Text>
                <Text style={styles.valor}>{estado}</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Região:</Text>
                <Text style={styles.valor}>{regiao}</Text>
            </View>

           
        </View>
    )
}

const styles = StyleSheet.create({
    Card: {
        backgroundColor: "#ffffff",
        padding: 20,
        width: "70%",
        boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px",
        borderRadius: 7,
        gap: 20,
        marginBottom:100,
    },
    tituloValor:{
        fontWeight:600
    }
})