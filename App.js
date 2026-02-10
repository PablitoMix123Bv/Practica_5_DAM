import { Ionicons } from "@expo/vector-icons";
import {StyleSheet,Text,View,Image,ScrollView,TouchableOpacity,} from "react-native";
import { useState } from "react";
// import { absoluteFill } from "react-native/types_generated/Libraries/StyleSheet/StyleSheetExports";

const App = () => {
  const [numberLikes, setNumberLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false); //En esta línea definimos como predeterminado false

  const handleLikesAndColor = () => {
    if(liked){      
      setNumberLikes(numberLikes - 1);
      setLiked(false);
    }else{
      setNumberLikes(numberLikes + 1);
      setLiked(true);
    }
  }

  // const handleSaved = () => { saved ? setSaved(true) : setSaved(false) }

  const handleSaved = () => { 
    if (saved) {
      setSaved(false);
    }else{
      setSaved(true);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.postContainer}>
        <View style={styles.postHeader}>
          <View style={styles.userHeader}>
            <Image
              source={require("./assets/images/DonaldGlover.png")}
              style={styles.userPhoto}
            />
            <Text style={styles.Text}>
              <Text style={styles.boldText}>Donald Glover</Text>
            </Text>
          </View>
          <Ionicons
            name="ellipsis-horizontal"
            size={35}
            color="gray"
          ></Ionicons>
        </View>
        <Image
          style={styles.postImage}
          source={require("./assets/images/AwakenMyLove.png")}
        />
        <View style={styles.iconsContainer}>
          <View style={styles.LikeCommentShare}>
            <TouchableOpacity onPress={handleLikesAndColor}>
              <Ionicons name={liked ? "heart" : "heart-outline"} size={35} color={liked ? "#e54848" : "gray" }></Ionicons>
            </TouchableOpacity>
            <Text style={styles.numberLikes}>{numberLikes}</Text>
            <Ionicons name = "chatbubble-outline" size={35} color="gray"></Ionicons>
            <Ionicons name="paper-plane" size={35} color="gray"></Ionicons>
          </View>
          <TouchableOpacity onPress = {handleSaved}>
            <Ionicons name = { saved ? "bookmark" : "bookmark-outline" } size={35} color = { saved ? "#9216ff" : "gray"}></Ionicons>
          </TouchableOpacity>
        </View>
        <View style={styles.descriptionContainer}>
          <Text>
            <Text style={styles.boldText}>Donald Glover: </Text>
            Awaken My Love!
          </Text>
        </View>
        <View style={styles.menuContainer}>
          <Ionicons name="home-outline" size={35} color="gray"></Ionicons>
          <Ionicons name="search-outline" size={35} color="gray"></Ionicons>
          <Ionicons name="heart-outline" size={35} color="gray"></Ionicons>
          <Ionicons name="person-outline" size={35} color="gray"></Ionicons>
        </View>
      </View>
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 80,
  },
  postImage: {
    width: "100%",
    aspectRatio: 1,
    alignSelf: "stretch",
    resizeMode: "cover",
    height: "undefined",
  },
  postHeader: {
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 15,
    // backgroundColor: "green",
    flexDirection: "row",
    alignItems: "center", //Esto afecto sobre el eje cruzado
    justifyContent: "space-between",
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  userPhoto: {
    // backgroundColor: "white",
    width: 50,
    height: 50,
    borderRadius: 25,
    borderStyle: "bold",
    borderWidth: 2,
    borderColor: "#f400f4",
  },
  Text: {
    color: "#4e4c4c",
    fontSize: 16,
    lineHeight: 18, //Asignamos espacio entre líneas de texto
    textAlign: "justify",
  },
  boldText: {
    fontWeight: "bold",
  },
  postContainer: {
    width: "100%",
    height: "65%",
    // justifyContent: "center"
  },
  iconsContainer: {
    // backgroundColor: "purple",
    flexDirection: "row", //Dirección principal "horizontal"
    justifyContent: "space-between",
    alignItems: "center", //Alineamos verticalmente el contenido
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  descriptionContainer: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    // backgroundColor: "gray"
  },
  menuContainer: {
    width: "100%",
    height: 65,
    backgroundColor: "white", //El elemento se posiciona respecto a los bordes de su componente padre (SafeAreaView)
    // position: absolute,
    bottom: 0, //Ponemos el contenedor en la parte inferior de la pantalla
    borderTopWidth: 2,
    borderTopColor: "gray",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center", //Alineamos verticalmente
    paddingVertical: 10,
  },
  LikeCommentShare: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "space-between",
  },
  numberLikes: {
    fontWeight: "bold",
  },
});