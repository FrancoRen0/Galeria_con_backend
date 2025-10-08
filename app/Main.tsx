// Galeria con modificacion para Ejecutarse con API REST - SQLlite

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type RootStackParamList = {
  Index: undefined;
  Main: undefined;
};

type Producto = {
  titulo: string;
  imagen: string; 
  precio: number;
};

const productos: Producto[] = [
    {
        titulo: "Lavarropas",
        imagen: "https://aremsaprod.vtexassets.com/arquivos/ids/824647-1200-auto?v=638798298098230000&width=1200&height=auto&aspect=true",
        precio: 579999    
    },
    {
        titulo: "Laptop",
        imagen: "https://p3-ofp.static.pub/fes/cms/2022/12/05/7ma709l7tycjnsiedci9laddhjhts3918439.png",
        precio: 1030000  
    },
    {
        titulo: "zapatilla",
        imagen: "https://www.dexter.com.ar/dw/image/v2/BDTF_PRD/on/demandware.static/-/Sites-365-dabra-catalog/default/dwa70462e8/products/PU402479-53/PU402479-53-2.JPG?sw=600&sh=600",
        precio: 99999,
    }
]

const campos =[
  {nombre: "titulo", label:"Titulo", tipo:"text"},
  {nombre: "imagen", label: "URL_imagen", tipo: "text"},
  {nombre: "precio", label: "Precio", tipo: "number"}
];
  

type MainProps = NativeStackScreenProps<RootStackParamList, "Main">;

export default function MainScreen({ navigation }: MainProps) {

  const [text, setText] = useState<String>("");
  const [filtProduct, setFiltProduct] = useState<Producto[]>([]);
  const [visibleProduct, setVisibileProduct] = useState(false);
  const [mostrarProduct, setMostrarProduct] = useState<Producto | null>(null);
  const [pressedIndex, setPressedIndex] = useState <number | null>(null);
  const [favorite, setFavorite] = useState<Producto[]>([]);
  const [visibleForm, setVisibleForm] = useState(false);
  // Creo un estado para productos que traigo del backend
  const [productosBackend, setProductosBackend] = useState<Producto[]>([]);
  // Form Handling
  const [formData, setFormData] = useState<Producto>({
    titulo: "",
    imagen: "",
    precio: 0,
  });



  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("http://192.168.1.13:4000/products");      // Poner la IP del Servidor correspondiente
        if (!response.ok) throw new Error("Error al traer productos");
        const data: Producto[] = await response.json();
        setProductosBackend(data);
        setFiltProduct(data); // Inicializamos el filtro con todos los productos
      } catch (error) {
        console.error(error);
      }
    }
    fetchProducts();
  }, []);

  const handleSubmit = async (valores: Record<string, string | number>) => {

    try {
      const response = await fetch("http://192.168.1.13:4000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valores),
      });

      if (!response.ok) throw new Error("Error al crear producto");

      alert("Producto creado correctamente ");
    } catch (error) {
      console.error(error);
      alert("Error al guardar producto");
    }

  }

  const filtrarProductos = (value: string) =>{
      setText(value);

      const filtrado = productosBackend.filter((p)=>
          p.titulo.toLowerCase().includes(value.toLowerCase())
      )
      setFiltProduct(filtrado);
  }


  const setearModal = (item: Producto)=>{
    setMostrarProduct(item);
    setVisibileProduct(true)
  }

  const setPressedHandler = (item: Producto, index: number) =>{
    setPressedIndex(index)

    setFavorite((prev) => {
      const isFavorite = prev.some((fav) => fav.titulo === item.titulo);
        
      if (isFavorite) {
        return prev.filter((fav) => fav.titulo !== item.titulo);
      } else {
        return [...prev, item];
      }
    });

  }

    const renderProducto = ({item, index}: {item: Producto; index: number}) =>{
      const isFavorite = favorite.some((fav) => fav.titulo === item.titulo);
      return(
        <Pressable
          onPress={()=> setearModal(item)}
          onPressIn={() => setPressedHandler(item,index)}
          delayLongPress={1000} 
          style={[
            styles.listFormat,
            pressedIndex === index && styles.listFormatPressed
          ]}
        > 
          {
            isFavorite && (
              <Image style={styles.favoriteImg} 
              source={{uri: "https://e7.pngegg.com/pngimages/624/18/png-clipart-cute-little-star-little-stars-star-thumbnail.png"}}
              />
          )} 
          <Text style = {styles.titulo}>{item.titulo}</Text>
          <Image style = {styles.imagen} source={{ uri: item.imagen }} />
          <Text style = {styles.fontPrecio}> Precio: {item.precio} </Text>
        </Pressable>
      );
    };

    return (
      <View style={styles.container}>
        <View style = {styles.menu}>
          <Text style={styles.bigTitle}>Componentes</Text>
            <View style={styles.rowList}>
              <View style={styles.compFiltro}>
                <Text style={styles.mediumText}> Filtro: </Text> 
                <TextInput 
                  style={styles.inputText}
                  value = {text}
                  onChangeText={filtrarProductos}
                  placeholder="escribe un producto..."
                />
                </View>
                  <Pressable
                  onPress={() => setVisibleForm(true)}
                  style={[
                    styles.pressableBox
                   ]}>
                    <Text>+ Agregar nuevo producto</Text>
                  </Pressable>
                </View>
            </View>

            <Modal
              visible={visibleProduct}
              transparent
              animationType="fade"
              onRequestClose={() => setVisibileProduct(false)} 
            >
            <View style={styles.modalOverlay}>
                <View style={styles.modalSettings}>
                {mostrarProduct && (
                    <>
                    <Text style={styles.modalTitle}>{mostrarProduct.titulo}</Text>
                    <Image
                        source={{ uri: mostrarProduct.imagen }}
                        style={styles.modalImage}
                    />
                    <Text>Precio: ${mostrarProduct.precio}</Text>
                    <Pressable
                        style={styles.closeButton}
                        onPress={() => setVisibileProduct(false)}
                    >
                        <Text style={styles.closeText}>Cerrar</Text>
                    </Pressable>
                    </>
                )}
                </View>
            </View>
            </Modal>
            {/*FORM PARA AGREGAR PRODUCTOS */}
            <Modal
              visible={visibleForm}
              animationType="fade"
              onRequestClose={() => setVisibleForm(false)}
            >
              <View style={[styles.formContainer]}>
                <Text style={[styles.bigTitle, {alignSelf: "center"}]}>Agregar Producto</Text>

                {/* Campo: título */}
                <TextInput
                  style={[styles.inputText, {margin: 11}]}
                  placeholder="Título del producto"
                  onChangeText={(text) => setFormData({ ...formData, titulo: text })}
                  value={formData.titulo}
                />

                {/* Campo: imagen */}
                <TextInput
                  style={[styles.inputText, {margin: 11}]}
                  placeholder="URL de imagen"
                  onChangeText={(text) => setFormData({ ...formData, imagen: text })}
                  value={formData.imagen}
                />

                {/* Campo: precio */}
                <TextInput
                  style={[styles.inputText, {margin: 11}]}
                  placeholder="Precio"
                  keyboardType="numeric"
                  onChangeText={(text) => setFormData({ ...formData, precio: Number(text) })}
                  value={formData.precio ? formData.precio.toString() : ""}
                />

                <View style={styles.pressableBox}>
                  <Pressable style={styles.closeButton} onPress={() => handleSubmit(formData)}>
                    <Text style={{fontSize: 17,fontFamily:"arial"}}>Guardar</Text>
                  </Pressable>

                  <Pressable
                    style={[styles.press1]}
                    onPress={() => setVisibleForm(false)}
                  >
                    <Text style={{fontSize: 17,fontFamily:"arial"}}>Cancelar</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>

            <FlatList<Producto>
                data={filtProduct}
                renderItem={renderProducto}
                keyExtractor={(item, index) => `${item.titulo}-${index}`}
                //contentContainerStyle={styles.lista}
            />
        </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  bigTitle:{
    fontWeight: 600,
    fontFamily: "arial",
    fontSize: 30,
  },
  menu: {
    backgroundColor: "white",
    width: "100%",
    height: "auto",
    padding: 10,
    alignItems: "center",
  },

  compFiltro:{
    width: 300,
    flexDirection: "row",
    justifyContent: "center",
    margin: 10,

  },

  inputText: {
    borderWidth: 1,
    width: 200,
    borderRadius: 10,
    borderColor: "grey",
    height: 30,
    color: "grey",
    alignSelf: "center"
  },
  mediumText: {
    fontSize: 19,
    fontFamily: "Arial",
    alignSelf: "center"
  },
  press1: {
    margin: 5,
    padding: 10,
    borderWidth: 2,
    borderRadius: 10,
    backgroundColor: "white",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20

  },
  imagen: {
    height: 150,
    width: 150,
    marginBottom: 20
  },
  fontPrecio: {
    fontSize: 17,
    fontFamily: "Arial"
  },
  listFormat: {
    alignItems: "center",
    marginBottom: 20,
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 10,
    padding: 50,
  },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalSettings: {
      backgroundColor: "white",
      padding: 20,
      borderRadius: 12,
      alignItems: "center",
    },
    modalImage: { width: 200, height: 200, marginVertical: 10 },
    modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
    closeButton: {
      marginTop: 10,
      backgroundColor: "#2196F3",
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 8,
    },
    closeText: { color: "white", fontWeight: "bold" },
    
    listFormatPressed:{
      borderWidth: 2,
      borderColor: "yellow"
    },

    favoriteImg: {
        width: 40,
        height: 40,
        position: "absolute",
        top: 10,
        right: 10,
    },

    rowList: {
      justifyContent: "center",
      flexDirection: "row",
      alignContent: "space-between" 
    },
    pressableBox:{
      backgroundColor: "white",
      padding: 10,
      borderRadius: 12,
      alignSelf: "center",
      borderWidth: 1
    },
    formContainer: {
      height: 400,
      width: 350,
      backgroundColor: "#fff",
      alignSelf: "center",
      top: 150,
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 10,
      padding: 20,
      justifyContent: "center",
    },

});


