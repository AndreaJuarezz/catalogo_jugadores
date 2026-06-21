import * as SQLite from "expo-sqlite";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const db = SQLite.openDatabaseSync("futbol_v4.db");

// Modelo de datos extendido
class Jugador {
  constructor(
    id,
    nombre,
    equipo,
    posicion,
    edad,
    foto,
    goles,
    asistencias,
    nacionalidad,
  ) {
    this.id = id;
    this.nombre = nombre;
    this.equipo = equipo;
    this.posicion = posicion;
    this.edad = edad;
    this.foto = foto;
    this.goles = goles;
    this.asistencias = asistencias;
    this.nacionalidad = nacionalidad;
  }
}

export default function App() {
  const [modo, setModo] = useState("catalogo");
  const [jugadorSeleccionado, setJugadorSeleccionado] = useState(null);
  const [favoritos, setFavoritos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [nombre, setNombre] = useState("");
  const [equipo, setEquipo] = useState("");
  const [dorsal, setDorsal] = useState("");
  const [listaJugadoresDb, setListaJugadoresDb] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  const listaJugadores = [
    new Jugador(
      1,
      "Lionel Messi",
      "Inter Miami",
      "Extremo",
      36,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/344e25950dce2c8c8811893cc59c1e829081984e.jpg",
      821,
      361,
      "Argentina",
    ),
    new Jugador(
      2,
      "Cristiano Ronaldo",
      "Al-Nassr",
      "Delantero",
      39,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/ef0b4e82f08db698cbbcc32956a783595e7e6e34.jpg",
      873,
      249,
      "Portugal",
    ),
    new Jugador(
      3,
      "Erling Haaland",
      "Manchester City",
      "Delantero",
      23,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/a4c99a236111c1c6044eaad79b3264396d3d5b93.jpg",
      200,
      50,
      "Noruega",
    ),
    new Jugador(
      4,
      "Vinicius Jr",
      "Real Madrid",
      "Extremo",
      23,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/4fabfaf46fe8a8c476a0275a82a2394723039952.jpg",
      95,
      60,
      "Brasil",
    ),
    new Jugador(
      5,
      "Jude Bellingham",
      "Real Madrid",
      "Centrocampista",
      20,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/a243b455e0ddea9a755c705c3ff8c2ba518b046c.jpg",
      45,
      30,
      "Inglaterra",
    ),
    new Jugador(
      6,
      "Kylian Mbappé",
      "Real Madrid",
      "Delantero",
      25,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/20d972c50e56b68af294a1798c1eb57cef7b07d6.jpg",
      210,
      80,
      "Francia",
    ),
    new Jugador(
      7,
      "Rodri",
      "Manchester City",
      "Centrocampista",
      27,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/119df1646cd90e85827545eccff5eb772f22813b.jpg",
      35,
      60,
      "España",
    ),
    new Jugador(
      8,
      "Florian Wirtz",
      "Bayer Leverkusen",
      "Mediapunta",
      21,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/3264287552136a014b11bcb1233f0de2de4f35e0.jpg",
      40,
      50,
      "Alemania",
    ),
    new Jugador(
      9,
      "Harry Kane",
      "Bayern Munich",
      "Delantero",
      31,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/301e860d793f75b61fbe67d9cc85da339ccec592.jpg",
      220,
      60,
      "Inglaterra",
    ),
    new Jugador(
      10,
      "Phil Foden",
      "Manchester City",
      "Mediapunta",
      24,
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/754fc02a764b7b2f546db8ccb589134e3064a9ce.jpg",
      85,
      100,
      "Inglaterra",
    ),
  ];

  useEffect(() => {
    const init = async () => {
      await db.execAsync(
        "CREATE TABLE IF NOT EXISTS futbolistas (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, equipo TEXT, dorsal INTEGER);",
      );
      await consultarDatos();
    };

    init();
  }, []);

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    setJugadorSeleccionado(null);
  };

  const toggleFavorito = (id) => {
    const isFav = favoritos.includes(id);
    if (isFav) {
      setFavoritos(favoritos.filter((f) => f !== id));
      Alert.alert("Favoritos", "Jugador eliminado de tus favoritos");
    } else {
      setFavoritos([...favoritos, id]);
      Alert.alert("Favoritos", "Jugador añadido a tus favoritos");
    }
  };

  const consultarDatos = async () => {
    const rows = await db.getAllAsync("SELECT * FROM futbolistas");
    setListaJugadoresDb(rows);
  };

  const limpiarFormulario = () => {
    setNombre("");
    setEquipo("");
    setDorsal("");
    setEditandoId(null);
  };

  const agregarJugador = () => {
    if (!nombre || !equipo || !dorsal) {
      Alert.alert("Validación", "Completa nombre, equipo y dorsal numérico.");
      return;
    }

    const guardar = async () => {
      if (editandoId) {
        await db.runAsync(
          "UPDATE futbolistas SET nombre = ?, equipo = ?, dorsal = ? WHERE id = ?",
          [nombre, equipo, dorsal, editandoId],
        );
        Alert.alert("Éxito", "Jugador actualizado con éxito");
      } else {
        await db.runAsync(
          "INSERT INTO futbolistas (nombre, equipo, dorsal) VALUES (?, ?, ?)",
          [nombre, equipo, dorsal],
        );
        Alert.alert("Éxito", "Jugador guardado con éxito");
      }

      limpiarFormulario();
      await consultarDatos();
    };

    guardar();
  };

  const borrarJugador = (id) => {
    Alert.alert("Confirmar", "¿Deseas borrar este jugador?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Borrar",
        style: "destructive",
        onPress: () => {
          const eliminar = async () => {
            await db.runAsync("DELETE FROM futbolistas WHERE id = ?", [id]);
            await consultarDatos();
          };

          eliminar();
        },
      },
    ]);
  };

  const cargarJugadorEnInputs = (item) => {
    setNombre(item.nombre);
    setEquipo(item.equipo);
    setDorsal(String(item.dorsal));
    setEditandoId(item.id);
  };

  const jugadoresFiltrados = listaJugadores.filter((j) =>
    j.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );

  if (modo === "sqlite") {
    return (
      <ScrollView
        style={styles.sqliteMain}
        contentContainerStyle={styles.sqliteContent}
      >
        <Text style={styles.header}>Agregar jugador</Text>
        <Text style={styles.subtitle}>
          Registro, listado, borrado y actualización
        </Text>

        <View style={styles.modeRow}>
          <TouchableOpacity
            style={[styles.modeBtn, styles.modeInactive]}
            onPress={() => cambiarModo("catalogo")}
          >
            <Text style={styles.modeBtnText}>Ver catálogo</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeBtn, styles.modeActive]}
            onPress={() => cambiarModo("sqlite")}
          >
            <Text style={styles.modeBtnText}>Agregar jugador</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            {editandoId ? "Editar futbolista" : "Registrar futbolista"}
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre"
            value={nombre}
            onChangeText={setNombre}
          />
          <TextInput
            style={styles.input}
            placeholder="Equipo"
            value={equipo}
            onChangeText={setEquipo}
          />
          <TextInput
            style={styles.input}
            placeholder="Dorsal"
            value={dorsal}
            onChangeText={setDorsal}
            keyboardType="numeric"
          />

          <View style={styles.formActions}>
            <TouchableOpacity
              style={[styles.formBtn, styles.saveBtn]}
              onPress={agregarJugador}
            >
              <Text style={styles.formBtnText}>
                {editandoId ? "Actualizar" : "Guardar"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.formBtn, styles.clearBtn]}
              onPress={limpiarFormulario}
            >
              <Text style={styles.formBtnText}>Limpiar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Listado de futbolistas</Text>
        <FlatList
          data={listaJugadoresDb}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay registros todavía.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.dbCard}>
              <TouchableOpacity
                style={styles.dbInfo}
                onPress={() => cargarJugadorEnInputs(item)}
              >
                <Text style={styles.dbName}>{item.nombre}</Text>
                <Text style={styles.dbSub}>
                  {item.equipo} · Dorsal {item.dorsal}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dbDeleteBtn}
                onPress={() => borrarJugador(item.id)}
              >
                <Text style={styles.dbDeleteText}>Borrar</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </ScrollView>
    );
  }

  // --- VISTA DETALLE ---
  if (jugadorSeleccionado) {
    const j = jugadorSeleccionado;
    const isFav = favoritos.includes(j.id);

    return (
      <ScrollView style={styles.detalleMain}>
        <Image source={{ uri: j.foto }} style={styles.fotoHeader} />

        <TouchableOpacity
          style={[
            styles.favBtn,
            { backgroundColor: isFav ? "#f1c40f" : "#bdc3c7" },
          ]}
          onPress={() => toggleFavorito(j.id)}
        >
          <Text style={styles.favText}>★ Favorito</Text>
        </TouchableOpacity>

        <View style={styles.contentCard}>
          <Text style={styles.detNombre}>{j.nombre}</Text>
          <Text style={styles.detSub}>
            {j.posicion} | {j.nacionalidad}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text
                style={[styles.statNum, j.goles < 10 ? styles.statLow : null]}
              >
                {j.goles}
              </Text>
              <Text style={styles.statLab}>Goles</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{j.asistencias}</Text>
              <Text style={styles.statLab}>Asistencias</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.btnBack}
            onPress={() => setJugadorSeleccionado(null)}
          >
            <Text style={styles.btnText}>Cerrar Ficha</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // --- VISTA MAESTRO ---
  return (
    <View style={styles.mainList}>
      <Text style={styles.header}>Ranking de Jugadores</Text>
      <Text style={styles.subtitle}>Catálogo original + alta de jugadores</Text>

      <View style={styles.modeRow}>
        <TouchableOpacity
          style={[styles.modeBtn, styles.modeActive]}
          onPress={() => cambiarModo("catalogo")}
        >
          <Text style={styles.modeBtnText}>Catálogo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, styles.modeInactive]}
          onPress={() => cambiarModo("sqlite")}
        >
          <Text style={styles.modeBtnText}>Agregar jugador</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar jugador..."
        value={busqueda}
        onChangeText={(t) => setBusqueda(t)}
        clearButtonMode="while-editing"
      />

      <FlatList
        data={jugadoresFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => setJugadorSeleccionado(item)}
          >
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Text style={styles.cardSub}>{item.equipo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainList: {
    flex: 1,
    backgroundColor: "#f0f4f8",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1a5276",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#5d6d7e",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 4,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold" },
  cardSub: { color: "#7f8c8d" },
  // Estilos Detalle
  detalleMain: { flex: 1, backgroundColor: "#1a5276" },
  fotoHeader: { width: "100%", height: 350 },
  contentCard: {
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -40,
    padding: 30,
    flex: 1,
  },
  detNombre: { fontSize: 28, fontWeight: "bold", color: "#2c3e50" },
  detSub: { fontSize: 16, color: "#7f8c8d", marginBottom: 20 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 15,
  },
  statItem: { alignItems: "center" },
  statNum: { fontSize: 22, fontWeight: "bold", color: "#1a5276" },
  statLab: { fontSize: 12, color: "#95a5a6" },
  btnBack: {
    backgroundColor: "#c0392b",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  btnText: { color: "white", fontWeight: "bold", fontSize: 16 },
  favBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    zIndex: 10,
  },
  favText: { fontWeight: "bold", color: "#2c3e50" },
  statLow: { color: "#c0392b" },
  searchInput: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e1e4e8",
  },
  modeRow: { flexDirection: "row", marginBottom: 14 },
  modeBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  modeActive: { backgroundColor: "#1a5276", marginRight: 6 },
  modeInactive: { backgroundColor: "#7f8c8d", marginLeft: 6 },
  modeBtnText: { color: "white", fontWeight: "bold" },
  sqliteMain: { flex: 1, backgroundColor: "#f0f4f8" },
  sqliteContent: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 30 },
  formCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a5276",
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#d5dbdb",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  formActions: { flexDirection: "row", marginTop: 4 },
  formBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveBtn: { backgroundColor: "#1a5276", marginRight: 6 },
  clearBtn: { backgroundColor: "#7f8c8d", marginLeft: 6 },
  formBtnText: { color: "white", fontWeight: "bold" },
  dbCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
  },
  dbInfo: { flex: 1, paddingRight: 10 },
  dbName: { fontSize: 17, fontWeight: "bold", color: "#2c3e50" },
  dbSub: { color: "#7f8c8d", marginTop: 2 },
  dbDeleteBtn: {
    backgroundColor: "#c0392b",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  dbDeleteText: { color: "white", fontWeight: "bold" },
  emptyText: { textAlign: "center", color: "#7f8c8d", marginTop: 10 },
});
