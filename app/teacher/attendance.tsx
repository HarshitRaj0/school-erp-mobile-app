import { useState } from "react";
import {
    Alert,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

/* DEMO STUDENT DATA */
const STUDENTS = [
  { id: "1", name: "Aman Kumar", roll: "01" },
  { id: "2", name: "Neha Singh", roll: "02" },
  { id: "3", name: "Rahul Singh", roll: "03" },
  { id: "4", name: "Priya Sharma", roll: "04" },
  { id: "5", name: "Rohit Gupta", roll: "05" },
  { id: "6", name: "Harshit Raj", roll: "06" },
  { id: "7", name: "Neha Verma", roll: "07" },
  { id: "8", name: "Aditya Pandey", roll: "08" },
  { id: "9", name: "Sakshi Mishra", roll: "09" },
  { id: "10", name: "Vikram Singh", roll: "10" },
];

export default function MarkAttendance() {
  const [attendance, setAttendance] = useState<{
    [key: string]: "P" | "A";
  }>({});

  /* MARK PRESENT / ABSENT */
  const mark = (id: string, status: "P" | "A") => {
    setAttendance((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  /* SAVE */
  const saveAttendance = () => {
    if (Object.keys(attendance).length !== STUDENTS.length) {
      Alert.alert(
        "Incomplete",
        "Please mark attendance for all students"
      );
      return;
    }

    Alert.alert(
      "Success ✅",
      "Attendance saved successfully!"
    );

    console.log("Attendance:", attendance);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* HEADER */}
        <Text style={styles.title}>
          Mark Attendance
        </Text>

        <Text style={styles.sub}>
          Class 10 • Section A • Today
        </Text>

        {/* STUDENT LIST */}
        <FlatList
          data={STUDENTS}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.row}>

              {/* INFO */}
              <View>
                <Text style={styles.name}>
                  {item.name}
                </Text>
                <Text style={styles.roll}>
                  Roll No: {item.roll}
                </Text>
              </View>

              {/* BUTTONS */}
              <View style={styles.btnRow}>

                {/* PRESENT */}
                <TouchableOpacity
                  style={[
                    styles.btn,
                    attendance[item.id] === "P" &&
                      styles.present,
                  ]}
                  onPress={() =>
                    mark(item.id, "P")
                  }
                >
                  <Text
                    style={[
                      styles.btnText,
                      attendance[item.id] === "P" &&
                        styles.activeText,
                    ]}
                  >
                    P
                  </Text>
                </TouchableOpacity>

                {/* ABSENT */}
                <TouchableOpacity
                  style={[
                    styles.btn,
                    attendance[item.id] === "A" &&
                      styles.absent,
                  ]}
                  onPress={() =>
                    mark(item.id, "A")
                  }
                >
                  <Text
                    style={[
                      styles.btnText,
                      attendance[item.id] === "A" &&
                        styles.activeText,
                    ]}
                  >
                    A
                  </Text>
                </TouchableOpacity>

              </View>
            </View>
          )}
        />

        {/* SAVE BUTTON */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={saveAttendance}
        >
          <Text style={styles.saveText}>
            Save Attendance
          </Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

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
  },

  sub: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 12,
  },

  row: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    elevation: 3,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 14,
    fontWeight: "700",
  },

  roll: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },

  btnRow: {
    flexDirection: "row",
  },

  btn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },

  present: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },

  absent: {
    backgroundColor: "#EF4444",
    borderColor: "#EF4444",
  },

  btnText: {
    fontWeight: "800",
    color: "#334155",
  },

  activeText: {
    color: "#FFFFFF",
  },

  saveBtn: {
    backgroundColor: "#020617",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
