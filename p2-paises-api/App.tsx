import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import RESTCountriesClient from "./utils/RESTCountriesClient";
import { useState } from "react";
import React from "react";

interface Pais {
  nomeComum?: string;
  nomeOficial?: string;
  nomeRusso?: string;
  bandeira?: string;
  foto?: string;
}

export default function App() {
  const [termo, setTermo] = useState("");
  const [pais, setPais] = useState<Pais>();
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  const limparDados = () => {
    setTermo("");
    setPais(undefined);
  };

  const montarPais = (dados: any): Pais => {
    return {
      nomeComum: dados.name.common,
      nomeOficial: dados.name.official,
      nomeRusso: dados.translations.rus.common,
      bandeira: dados.flags.png,
      foto: dados.maps.openStreetMaps,
    };
  };

  const carregarDados = (termoDeBusca: string) => {
    setNaoEncontrado(false);
    limparDados();

    RESTCountriesClient.get(`/name/${termoDeBusca}`)
      .then((result) => {
        const pais = montarPais(result.data[0]);
        setPais(pais);
      })
      .catch(() => {
        RESTCountriesClient.get(`/capital/${termoDeBusca}`)
          .then((result) => {
             const pais: Pais = {
              nomeComum: result.data[0].name.common,
              bandeira: result.data[0].flags.png,
            };
            setPais(pais);
          })
          .catch(() => {
            setNaoEncontrado(true);
          });
      });
  };

  return (
    <View style={styles.container}>
      {pais ? ( <Text style={styles.paisNome}>{pais?.nomeComum}</Text>) : null}
      <Image
        source={
          naoEncontrado
            ? require("./assets/notfound.png")
            : { uri: pais?.bandeira }
        }
        style={styles.imagem}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite um país ou capital"
        onChangeText={(termo) => setTermo(termo)}
        value={termo}
      ></TextInput>
      <Pressable
        style={styles.button}
        onPress={() => {
          carregarDados(termo);
        }}
      >
        <Text style={styles.buttonText}>{"Buscar"}</Text>
      </Pressable>
      <View style={styles.paisText}>
        {naoEncontrado ? (
          <Text style={styles.bold}>País não encontrado.</Text>
        ) : (
          <View>
            <Text>{pais?.nomeComum ? `Nome comum do país: ${pais.nomeComum}` : null}</Text>
            <Text>{pais?.nomeOficial ? `Nome oficial do país: ${pais.nomeOficial}` : null}  </Text>
            <Text>{pais?.nomeRusso ? `Nome traduzido para Russo: ${pais.nomeRusso}` : null}</Text>
            <Text>{pais?.foto ? `Link para mapa do país: ${pais.foto}` : null}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F6",
    alignItems: "center",
    justifyContent: "center",

  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1F2937",
  },
  imagem: {
    width: "90%",
    height: 260,
    marginBottom: 30,
    resizeMode: "contain",
    borderRadius: 12,
  },
  input: {
    width: "90%",
    backgroundColor: "#fff",
    borderColor: "#D1D5DB",
    borderWidth: 1,
    marginBottom: 12,
    padding: 12,
    textAlign: "center",
    borderRadius: 8,
  },
  button: {
    width: "90%",
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  paisText: {
    width: "90%",
    backgroundColor: "#fff",
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
  },
  paisNome: {
    fontWeight: "bold",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 30
  },
  bold : {
    fontWeight: "bold"
  }
});
