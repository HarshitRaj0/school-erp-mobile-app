import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    FlatList,
    Image,
    Modal,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

/* DEMO STUDENTS */
const STUDENTS = [
  {
    id: "1",
    name: "Harshit Raj",
    class: "10-A",
    roll: "06",
    photo: require("../../assets/harshit.jpg"),
    attendance: "92%",
    fees: "₹2,000 Due",
    phone: "7634938203",
    blood: "O-",
    medical: "Dust Allergy",
  },
  {
    id: "2",
    name: "Aman Kumar",
    class: "10-A",
    roll: "01",
    photo: require("../../assets/harshit.jpg"),
    attendance: "88%",
    fees: "Paid",
    phone: "9876543210",
    blood: "B+",
    medical: "None",
  },
  {
    id: "3",
    name: "Neha Singh",
    class: "10-A",
    roll: "02",
    photo: require("../../assets/harshit.jpg"),
    attendance: "95%",
    fees: "₹1,000 Due",
    phone: "9123456789",
    blood: "A+",
    medical: "Asthma",
  },
  {
    id: "4",
    name: "Rahul Singh",
    class: "10-A",
    roll: "03",
    photo: require("../../assets/harshit.jpg"),
    attendance: "85%",
    fees: "Paid",
    phone: "8765432109",
    blood: "AB+",
    medical: "None",
  },
  {
    id: "5",
    name: "Priya Sharma",
    class: "10-A",
    roll: "04",
    photo: require("../../assets/harshit.jpg"),
    attendance: "98%",
    fees: "₹500 Due",
    phone: "9988776655",
    blood: "O+",
    medical: "None",
  },
  {
    id: "6",
    name: "Rohit Gupta",
    class: "10-A",
    roll: "05",
    photo: require("../../assets/harshit.jpg"),
    attendance: "91%",
    fees: "Paid",
    phone: "9111111111",
    blood: "B-",
    medical: "Migraine",
  },
  {
    id: "7",
    name: "Neha Verma",
    class: "10-A",
    roll: "07",
    photo: require("../../assets/harshit.jpg"),
    attendance: "89%",
    fees: "₹1,500 Due",
    phone: "9222222222",
    blood: "A-",
    medical: "None",
  },
  {
    id: "8",
    name: "Aditya Pandey",
    class: "10-A",
    roll: "08",
    photo: require("../../assets/harshit.jpg"),
    attendance: "86%",
    fees: "Paid",
    phone: "9333333333",
    blood: "O+",
    medical: "Hay Fever",
  },
  {
    id: "9",
    name: "Sakshi Mishra",
    class: "10-A",
    roll: "09",
    photo: require("../../assets/harshit.jpg"),
    attendance: "96%",
    fees: "₹800 Due",
    phone: "9444444444",
    blood: "B+",
    medical: "None",
  },
  {
    id: "10",
    name: "Vikram Singh",
    class: "10-A",
    roll: "10",
    photo: require("../../assets/harshit.jpg"),
    attendance: "84%",
    fees: "Paid",
    phone: "9555555555",
    blood: "AB-",
    medical: "None",
  },
];

export default function StudentViewer() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* HEADER */}
        <Text style={styles.title}>
          Students List
        </Text>

        {/* LIST */}
        <FlatList
          data={STUDENTS}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => setSelected(item)}
            >
              <Image
                source={item.photo}
                style={styles.avatar}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {item.name}
                </Text>
                <Text style={styles.sub}>
                  Class {item.class} • Roll{" "}
                  {item.roll}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color="#94A3B8"
              />
            </TouchableOpacity>
          )}
        />
      </View>

      {/* PROFILE MODAL */}
      <Modal
        visible={!!selected}
        transparent
        animationType="slide"
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            {selected && (
              <>
                <Image
                  source={selected.photo}
                  style={styles.bigAvatar}
                />

                <Text style={styles.modalName}>
                  {selected.name}
                </Text>

                <Text style={styles.modalSub}>
                  Class {selected.class} • Roll{" "}
                  {selected.roll}
                </Text>

                <View style={styles.infoBox}>
                  <Info
                    label="Attendance"
                    value={selected.attendance}
                  />
                  <Info
                    label="Fees"
                    value={selected.fees}
                  />
                  <Info
                    label="Phone"
                    value={selected.phone}
                  />
                  <Info
                    label="Blood"
                    value={selected.blood}
                  />
                  <Info
                    label="Medical"
                    value={selected.medical}
                  />
                </View>

                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() =>
                    setSelected(null)
                  }
                >
                  <Text style={styles.closeText}>
                    Close
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* SMALL INFO ROW */
const Info = ({ label, value }: any) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>
      {label}
    </Text>
    <Text style={styles.infoValue}>
      {value}
    </Text>
  </View>
);

/* STYLES */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F5F6FF",
  },

  container: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 12,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },

  name: {
    fontWeight: "700",
    fontSize: 14,
  },

  sub: {
    fontSize: 11,
    color: "#64748B",
  },

  /* MODAL */

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCard: {
    backgroundColor: "#FFFFFF",
    width: "90%",
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
  },

  bigAvatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 8,
  },

  modalName: {
    fontSize: 18,
    fontWeight: "800",
  },

  modalSub: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 12,
  },

  infoBox: {
    width: "100%",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 12,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  infoLabel: {
    fontSize: 12,
    color: "#475569",
    fontWeight: "600",
  },

  infoValue: {
    fontSize: 12,
    fontWeight: "700",
  },

  closeBtn: {
    backgroundColor: "#020617",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginTop: 14,
  },

  closeText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
});
