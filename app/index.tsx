import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";

type RootStackParamList = {
  Index: undefined;
  Main: undefined;
};

type IndexProps = NativeStackScreenProps<RootStackParamList, "Index">;

export default function Index({ navigation }: IndexProps) {
  return (
    <View style={styles.container}>
      <Text>Ejercicio Componentes.</Text>

      <Pressable
        style={styles.press1}
        onPress={() => navigation.navigate("Main")}
      >
        <Text>Toca acá</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  press1: {
    margin: 5,
    padding: 10,
    borderWidth: 2,
    borderRadius: 10,
    backgroundColor: "white",
  },
});



