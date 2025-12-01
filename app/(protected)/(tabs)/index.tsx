import {Button, Text, View, Modal} from "react-native";
import { Link } from "expo-router";
import {useState} from "react";

export default function Index() {
    const [modalVisible, setModalVisible] = useState(false)

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{
          fontWeight: "bold"
      }}>Profiles</Text>

        <Button title={"Open RN Modal!"} onPress={() => {
            setModalVisible(true)
        }}></Button>

        <Link href="/modal" push asChild>
        <Button title={"Open Router Modal!"}></Button>
        </Link>

        <Modal visible={modalVisible} onRequestClose={() => {
            setModalVisible(false)
        }} animationType="slide" presentationStyle="formSheet">
                <View style={{
                        flex: 1,
                        justifyContent: "center",
                        alignItems: "center"
                    }}>
                    <Text style={{
                        fontWeight: "bold"
                    }}>Customize Profile</Text>
                    <Button title={"Close Modal"} onPress={() => {
                        setModalVisible(false)
                    }}></Button>
                </View>

        </Modal>
    </View>
  );
}
