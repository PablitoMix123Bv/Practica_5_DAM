import { Ionicons } from "@expo/vector-icons";
import {StyleSheet,Text,View,Image,ScrollView,TouchableOpacity, Modal} from "react-native";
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

  // Ya que hemos añadido el botón de me gusta en el modal de la historia valdría la pena que se pudiera interactuar

  const [likedStorie, setLikedStorie] = useState(false);

  const toogleLikedStorie = () => {
    // return (setLikedStorie(!likedStorie));
    if(likedStorie){
      setLikedStorie(false);
    }else{
      setLikedStorie(true);
    }
  }
  
  const [showModal, setShowModal] = useState(false);
  const [numberViews, setNumberViews] = useState(0);
  const [seenStorie, setSeenStorie] = useState(false);

  const handleModal = () => {
    if (showModal){
      setShowModal(false);
    }else{
      setNumberViews(numberViews + 1);
      setShowModal(true);
      setSeenStorie(true);//De este modo cuando el usuario haya visto la historia marcara el borde de color gris.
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
    <View style={styles.container}>      
      <ScrollView style={styles.scrollArea} contentContainerStyle = {{alignItems: 'center'}}>
        <View style = {styles.storiesContainer}>
            <TouchableOpacity title = "Abrir storie" onPress = {handleModal}>
            <View style = {styles.profileBubble}>
              <View style = {[styles.borderStorie, {borderColor: seenStorie ? "gray" : "null"}]}>
                <Image style = {styles.storieCircle} source = {{uri: "https://i.pinimg.com/1200x/94/a6/c9/94a6c97dbe731ed13e3bcf7e392f0960.jpg"}}/>
              </View>
              <Text>Tu historia</Text>
            </View>
            </TouchableOpacity>
            <View style = {styles.profileBubble}>
              <View style = {styles.borderStorie}>
                <Image style = {styles.storieCircle} source = {{uri: "https://i.pinimg.com/1200x/51/5e/ec/515eecf8f5e0cfe55ebf4e1d4a86415d.jpg"}}/>
              </View>
              <Text>badbunnypr</Text>
            </View>
            <View style = {styles.profileBubble}>
              <View style = {styles.borderStorie}>
                <Image style = {styles.storieCircle} source = {{uri: "https://i.pinimg.com/736x/94/dd/bb/94ddbb26fc16c4eec5d0774cc8843a00.jpg"}}/>
              </View>
              <Text>juniorh</Text>
            </View>
            <View style = {styles.profileBubble}>
              <View style = {styles.borderStorie}>
                <Image style = {styles.storieCircle} source = {{uri: "https://i.pinimg.com/1200x/cb/07/63/cb0763f24eea008f4edec835cc2f6e89.jpg"}}/>
              </View>
              <Text>dojacat</Text>
            </View>
        </View>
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
          <Modal animationType = "fade" transparent = {true} visible = {showModal}>

            {/* Aquí va a ir el contenido del modal, en este caso de la historia */}
              
              <View style = {[styles.container, {backgroundColor: "black"}]}>            
                {/* <View style = {styles.storieImage}></View> */}
                <Image
                  style = {styles.storieImage}
                  source = {{uri: "https://i.pinimg.com/736x/7d/39/fc/7d39fc8ce676249cf9901415892a2c04.jpg"}}
                />
                <View style = {styles.closeButtonStorie}>
                  <Ionicons name="close" size={30} color="white" title="Cerrar" onPress={handleModal}/>
                </View>
                <View style = {styles.viewsContainer}>
                  <Text style = {{color: "white"}}>{numberViews == 1 ? `${numberViews} vista` : `${numberViews} vistas`}</Text>
                </View>
                <View style = {styles.iconsPostContainer}>
                  <View style = {styles.sendMessageStorie}>
                    <Text style = {{color: "white"}}>Enviar un mensaje...</Text>                  
                  </View>
                  <TouchableOpacity onPress = {toogleLikedStorie}>
                    <Ionicons name={likedStorie ? "heart" : "heart-outline"} size={30} color={likedStorie ? "#e54848" : "white" }></Ionicons>  
                  </TouchableOpacity>                    
                  <Ionicons name = "chatbubble-outline" size={30} color="white"></Ionicons>
                  <Ionicons name="paper-plane-outline" size={30} color="white"></Ionicons>
                </View>
              </View>
          </Modal>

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
      </View>
    </ScrollView>
      <View style={styles.menuContainer}>
        <Ionicons name="home-outline" size={35} color="gray"></Ionicons>
        <Ionicons name="search-outline" size={35} color="gray"></Ionicons>
        <Ionicons name="heart-outline" size={35} color="gray"></Ionicons>
        <Ionicons name="person-outline" size={35} color="gray"></Ionicons>
      </View>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
  scrollArea: {
    flex: 1,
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
    // position: "absolute",
    // bottom: 0, //Ponemos el contenedor en la parte inferior de la pantalla
    borderTopWidth: 1,
    borderTopColor: "gray",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center", //Alineamos verticalmente
    // paddingVertical: 10,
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
  // storieContainer:{
  //   flex: 1,
  // },
  storieImage: {
    width: "100%",
    height: "90%",
    resizeMode: "cover",
    borderRadius: 5,
  },
  sendMessageStorie: {
    borderRadius: 30,
    width: "60%",
    padding: 15,
    borderWidth: 1,
    borderColor: "gray",
    justifyContent: "center",
    // alignItems : "center",
  },
  iconsPostContainer: {
    width: "100%",
    height: "10%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    // backgroundColor: "cyan",
    // position: "absolute",
    // bottom: 0,
  },
  closeButtonStorie: {
    // backgroundColor: "blue",
    position: "absolute",
    top: 70,
    right: 20,
  },
  viewsContainer: {
    position: "absolute",
    // width: "100%",
    bottom: 100,
    paddingHorizontal: 40,
    // backgroundColor: "pink"
  },
  storiesContainer: {
    width: "100%",
    // backgroundColor: "blue",
    flexDirection: "row",
    paddingVertical: 10,
    paddingInlineStart: 15,
    gap: 15,    
  },
  storieCircle: {
    width: 90,
    aspectRatio: 1,
    borderRadius: 45,
  },
  borderStorie: {
    padding: 3,
    borderWidth: 3,
    borderColor: "#f40072",
    borderRadius: 50,    
  },
  profileBubble: {
    alignItems: "center",
    gap: 10,
  }
});