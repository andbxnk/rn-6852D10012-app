import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    //ทำงานทุกครั้งที่หน้าจอถูกโหลด
    const timer = setTimeout(() => {
      router.replace("/taxi_fare");
    }, 3000); //หน่วยเป็น millisecond

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/taxi.png")}
        style={styles.imglogo}
      />
      <Text style={styles.txtAppName}>Taxi Fare Calculator</Text>
      <Text style={styles.txtApp}>คำนวนค่าโดยสารแท็กซี่</Text>
      <ActivityIndicator size="large" color="#ddbc00" />
      <View style={styles.profile}>
        <Image
          source={require("@/assets/images/profile.jpg")}
          style={styles.imgprofile}
        />
        <Text style={styles.txtprofile}>พัฒนาโดย</Text>
        <Text style={styles.txtprofile}>6852D10012 ธนบัตร วาทะยากร</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  txtprofile: {
    fontSize: 12,
    color: "#000000",
    fontFamily: "Kanit_400Regular",
  },
  profile: {
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    marginBottom: 30,
  },
  imgprofile: {
    width: 100,
    height: 100,
    borderRadius: 100,
    marginBottom: 10,
  },
  txtApp: {
    fontSize: 20,
    color: "#00ccff",
    marginBottom: 20,
    fontFamily: "Kanit_400Regular",
  },
  imglogo: {
    width: 150,
    height: 150,
    marginBottom: 25,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  txtAppName: {
    fontSize: 28,
    color: "#00ccff",
    fontFamily: "Kanit_700Bold",
  },
});
