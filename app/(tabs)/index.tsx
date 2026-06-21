import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

class Jugador {
  nombre: string;
  equipo: string;
  posicion: string;
  edad: number;
  foto: string;

  constructor(
    nombre: string,
    equipo: string,
    posicion: string,
    edad: number,
    foto: string,
  ) {
    this.nombre = nombre;
    this.equipo = equipo;
    this.posicion = posicion;
    this.edad = edad;
    this.foto = foto;
  }
}

const listaOriginal = [
  new Jugador(
    "Cristiano Ronaldo",
    "Al-Nassr",
    "Delantero",
    39,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/ef0b4e82f08db698cbbcc32956a783595e7e6e34.jpg",
  ),
  new Jugador(
    "Lionel Messi",
    "Inter Miami",
    "Delantero",
    36,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/344e25950dce2c8c8811893cc59c1e829081984e.jpg",
  ),
  new Jugador(
    "Erling Haaland",
    "Manchester City",
    "Delantero",
    23,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/a4c99a236111c1c6044eaad79b3264396d3d5b93.jpg",
  ),
  new Jugador(
    "Vinicius Jr",
    "Real Madrid",
    "Extremo",
    23,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/4fabfaf46fe8a8c476a0275a82a2394723039952.jpg",
  ),
  new Jugador(
    "Jude Bellingham",
    "Real Madrid",
    "Centrocampista",
    20,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/a243b455e0ddea9a755c705c3ff8c2ba518b046c.jpg",
  ),
  new Jugador(
    "Kylian Mbappé",
    "Real Madrid",
    "Delantero",
    25,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/20d972c50e56b68af294a1798c1eb57cef7b07d6.jpg",
  ),
  new Jugador(
    "Rodri",
    "Manchester City",
    "Centrocampista",
    27,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/119df1646cd90e85827545eccff5eb772f22813b.jpg",
  ),
  new Jugador(
    "Florian Wirtz",
    "Bayer Leverkusen",
    "Mediapunta",
    21,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/3264287552136a014b11bcb1233f0de2de4f35e0.jpg",
  ),
  new Jugador(
    "Harry Kane",
    "Bayern Munich",
    "Delantero",
    31,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/301e860d793f75b61fbe67d9cc85da339ccec592.jpg",
  ),
  new Jugador(
    "Phil Foden",
    "Manchester City",
    "Mediapunta",
    24,
    "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/754fc02a764b7b2f546db8ccb589134e3064a9ce.jpg",
  ),
];

export default function HomeScreen() {
  const [busqueda, setBusqueda] = useState("");

  const jugadoresFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    if (!texto) {
      return listaOriginal;
    }

    return listaOriginal.filter((jugador) =>
      jugador.nombre.toLowerCase().includes(texto),
    );
  }, [busqueda]);

  const mostrarDetalle = (jugador: Jugador) => {
    Alert.alert(
      "Información del Jugador",
      `Nombre: ${jugador.nombre}\nEquipo: ${jugador.equipo}\nPosición: ${jugador.posicion}\nEdad: ${jugador.edad} años`,
      [{ text: "Cerrar" }],
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>⚽ Catálogo de Cracks</Text>

      <TextInput
        style={styles.buscador}
        placeholder="Buscar futbolista..."
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <FlatList
        data={jugadoresFiltrados}
        keyExtractor={(item) => item.nombre}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => mostrarDetalle(item)}
          >
            <Image source={{ uri: item.foto }} style={styles.foto} />
            <View style={styles.info}>
              <Text style={styles.nombreJugador}>{item.nombre}</Text>
              <Text style={styles.subtitulo}>
                {item.equipo} - {item.posicion}
              </Text>
              <Text style={styles.edad}>{item.edad} años</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No se encontraron jugadores.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#2c3e50",
  },
  buscador: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  lista: {
    paddingBottom: 24,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#556B2F",
  },
  foto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 14,
    backgroundColor: "#e6e6e6",
  },
  info: {
    flex: 1,
  },
  nombreJugador: {
    fontSize: 18,
    fontWeight: "bold",
  },
  subtitulo: {
    color: "#666",
    marginTop: 2,
  },
  edad: {
    color: "#2c3e50",
    marginTop: 4,
    fontWeight: "600",
  },
  vacio: {
    textAlign: "center",
    marginTop: 24,
    color: "#666",
  },
});
