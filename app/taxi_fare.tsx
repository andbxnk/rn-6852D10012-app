import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
} from "react-native";

export default function Taxi_fare() {
  const [distance, setdistance] = React.useState("");
  const [time, settime] = React.useState("");
  const [fare, setfare] = React.useState("0.00");

  const CalculateFareClick = () => {
    Keyboard.dismiss();

    if (!distance || !time) {
      Alert.alert("คำเตือน", "กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    let remainingDistance = parseFloat(distance);
    let trafficTime = parseFloat(time) || 0;
    let distanceFare = 0;

    if (remainingDistance > 0) {
      distanceFare += 35;
      remainingDistance -= 1;

      if (remainingDistance > 0) {
        let km = Math.min(remainingDistance, 9);
        distanceFare += km * 6.50;
        remainingDistance -= km;
      }

      if (remainingDistance > 0) {
        let km = Math.min(remainingDistance, 10);
        distanceFare += km * 7.00;
        remainingDistance -= km;
      }

      if (remainingDistance > 0) {
        let km = Math.min(remainingDistance, 20);
        distanceFare += km * 8.00;
        remainingDistance -= km;
      }

      if (remainingDistance > 0) {
        let km = Math.min(remainingDistance, 20);
        distanceFare += km * 8.50;
        remainingDistance -= km;
      }

      if (remainingDistance > 0) {
        let km = Math.min(remainingDistance, 20);
        distanceFare += km * 9.00;
        remainingDistance -= km;
      }

      if (remainingDistance > 0) {
        distanceFare += remainingDistance * 10.50;
      }
    }

    let trafficFare = trafficTime * 3;

    let totalFare = distanceFare + trafficFare;

    setfare(totalFare.toFixed(2));
  };

  const ClearClick = () => {
    setdistance("");
    settime("");
    setfare("0.00");
    Keyboard.dismiss();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headertaix}>
        <Image
          source={require("@/assets/images/taxi.png")}
          style={styles.imglogo}
        />
        <Text style={styles.headerTitle}>คำนวณค่าโดยสารแท็กซี่</Text>
      </View>

      <View style={styles.taxititle}>
        <Text style={styles.txtsection}>ระยะทาง (กิโลเมตร) 🛣️</Text>
        <TextInput
          style={styles.tinput}
          keyboardType="numeric"
          placeholder="กรุณากรอกระยะทาง"
          placeholderTextColor="#a0a0a0"
          value={distance}
          onChangeText={setdistance}
        />

        <Text style={styles.txtsection}>เวลารถติด (นาที) ⏰</Text>
        <TextInput
          style={styles.tinput}
          keyboardType="numeric"
          placeholder="กรุณากรอกเวลารถติด"
          placeholderTextColor="#a0a0a0"
          value={time}
          onChangeText={settime}
        />
      </View>

      <TouchableOpacity style={styles.bttexi} onPress={CalculateFareClick}>
        <Text style={styles.txtBttexi}>คํานวณค่าโดยสาร</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.bttexi, { backgroundColor: "#727272" }]} onPress={ClearClick}>
        <Text style={styles.txtBttexi}>ยกเลิก</Text>
      </TouchableOpacity>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle1}>ค่าโดยสารแท็กซี่</Text>
        <Text style={styles.resultTitle2}>{fare}</Text>
        <Text style={styles.resultTitle3}>บาท</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  resultTitle1: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
  },
  resultTitle2: {
    fontFamily: "Kanit_700Bold",
    fontSize: 40,
    color: "#ed175e",
  },
  resultTitle3: {
    fontFamily: "Kanit_400Regular",
    color: "#2c2c2c",
    fontSize: 20,
  },
  resultBox: {
    marginVertical: 15,
    alignItems: "center",
    backgroundColor: "#ffebc6",
    borderRadius: 10,
    paddingVertical: 25,
    shadowColor: "#5b5b5b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 3,
    marginBottom: 50,
  },
  txtBttexi: {
    textAlign: "center",
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
    color: "#ffffff",
  },
  bttexi: {
    width: "100%",
    height: 50,
    backgroundColor: "#ffce2f",
    justifyContent: "center",
    borderRadius: 10,
    marginVertical: 8,
  },
  txtsection: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
    marginBottom: 5,
  },
  tinput: {
    width: "100%",
    height: 55,
    borderWidth: 1,
    borderColor: "#7a7a7a",
    backgroundColor: "#ffffff",
    borderRadius: 5,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  taxititle: {
    flex: 1,
  },
  headerTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 28,
    color: "#000000",
  },
  imglogo: {
    width: 150,
    height: 150,
    marginBottom: 25,
  },
  headertaix: {
    marginBottom: 30,
    marginTop: 10,
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 30,
  },
});