import { View, StyleSheet, Text, ScrollView } from "react-native"



export const Card = ({ card }) => {
    return (
        <View style={styles.Card} >
            <Text>{card}</Text>
            <View>
                <Text style={styles.tituloValor}>CEP:</Text>
                <Text style={styles.valor}>Dado 1</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Logradouro:</Text>
                <Text style={styles.valor}>Dado 2</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Bairro:</Text>
                <Text style={styles.valor}>Dado 3</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>UF:</Text>
                <Text style={styles.valor}>Dado 4</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Estado:</Text>
                <Text style={styles.valor}>Dado 5</Text>
            </View>

            <View>
                <Text style={styles.tituloValor}>Região:</Text>
                <Text style={styles.valor}>Dado 6</Text>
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
        gap: 20
    },
    tituloValor:{
        fontWeight:600
    }
})