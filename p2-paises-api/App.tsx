import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import RESTCountriesClient from "./utils/RESTCountriesClient";
import { useState } from "react";
import React from "react";

  interface Pais {
    nomeComum: string;
    nomeOficial: string;
    nomeRusso: string;
    bandeira: string;
    foto: string;
  }

export default function App() {
  const [termo, setTermo] = useState("");
  const [pais, setPais] = useState<Pais>();

  const carregarDados = (termoDeBusca : string) => {
    RESTCountriesClient.get(`/name/${termoDeBusca}`).then((result) => {
      const pais: Pais = {nomeComum: result.data[0].name.common,
        nomeOficial: result.data[0].name.official,
        nomeRusso: result.data[0].translations.rus.common,
        bandeira: result.data[0].flags.png,
        foto: result.data[0].maps.openStreetMaps}
      setPais(pais)
      console.log(pais)
    }).catch(() => {
      RESTCountriesClient.get(`/capital/${termoDeBusca}`).then((result) => {
   
    })
    .catch(() => {
    })
    });
  };

  return (
    <View style={styles.container}>
      <Image source = {{uri: pais?.bandeira}} style = {{width:320, height: 200, marginBottom: 15}}/>
      <TextInput
        style={styles.input}
        placeholder="Digite um país ou capital"
        onChangeText={(termo) =>
          setTermo(termo)
        }
        value={termo}
      ></TextInput>
      <Pressable
        style={styles.button}
        onPress={() => {
          carregarDados(termo);
        }}
      >
        <Text style={styles.buttonText}>
          {"Buscar"}
        </Text>
      </Pressable>
      <View>
        <Text>
          Nome do país: {pais?.nomeComum}
        </Text>
        <Text>
          Nome oficial do país: {pais?.nomeOficial}
        </Text>
         <Text>
          Nome Traduzido para russo: {pais?.nomeRusso}
        </Text>
         <Text>
          Link para o mapa do país: {pais?.foto}
        </Text>
      </View>
    </View>
  )
}


const styles = StyleSheet.create({
  button: {
    width: "80%",
    backgroundColor: "#0096F3",
    padding: 8,
    borderRadius: 4,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  input: {
    width: "80%",
    borderColor: "grey",
    borderWidth: 1,
    marginBottom: 12,
    padding: 6,
    textAlign: "center",
    borderRadius: 4,
  },
});
