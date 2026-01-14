import { Image } from "expo-image";
import { Link } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Signin() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={require("../assets/images/sigin.png")}
          style={{ width: 200, height: 200, marginTop: 100, marginBottom: 50 }}
        />
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>เข้าใช้งานระบบ</Text>
        <TextInput placeholder="Username" style={styles.txtInput} />
        <TextInput
          placeholder="Password"
          secureTextEntry={true}
          style={styles.txtInput}
        />
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: "green",
            padding: 10,
            borderRadius: 10,
            width: 300,
            height: 40,
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>Signin</Text>
        </TouchableOpacity>
        <Link
          href={"/signup"}
          style={{ color: "red", textAlign: "center", marginTop: 20 }}
        >
          Do not have account, Signup
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  txtInput: {
    width: 300,
    height: 40,
    marginTop: 20,
    borderWidth: 1,
    borderRadius: 10,
  },
});
