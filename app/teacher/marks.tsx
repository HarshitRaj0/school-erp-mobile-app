import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

/* SUBJECTS */
const SUBJECTS = [
  "Maths",
  "English",
  "Science",
  "Hindi",
  "SST",
];

/* TERMS */
const TERMS = [
  "1st Term",
  "Mid Term",
  "Final Term",
];

/* STUDENT LIST (DEMO) */
const STUDENTS = [
  { id: "1", name: "Aman Kumar" },
  { id: "2", name: "Rohit Sharma" },
  { id: "3", name: "Neha Singh" },
  { id: "4", name: "Pooja Verma" },
  { id: "5", name: "Rahul Raj" },
];

export default function TeacherResults() {
  const [subject, setSubject] = useState("");
  const [term, setTerm] = useState("");
  const [marks, setMarks] = useState<{ [key: string]: string }>({});

  /* SAVE RESULT */
  const save = () => {
    if (!subject || !term) {
      Alert.alert("Error", "Select subject & term");
      return;
    }

    Alert.alert(
      "Success ✅",
      "Results saved successfully"
    );

    setMarks({});
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
      >
        {/* HEADER */}
        <Text style={styles.title}>
          Enter Results
        </Text>

        {/* SUBJECT */}
        <Text style={styles.label}>
          Select Subject
        </Text>

        <View style={styles.row}>
          {SUBJECTS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.selectBtn,
                subject === s &&
                  styles.activeBtn,
              ]}
              onPress={() => setSubject(s)}
            >
              <Text
                style={[
                  styles.btnText,
                  subject === s &&
                    styles.activeText,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* TERM */}
        <Text style={styles.label}>
          Select Term
        </Text>

        <View style={styles.row}>
          {TERMS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.selectBtn,
                term === t &&
                  styles.activeBtn,
              ]}
              onPress={() => setTerm(t)}
            >
              <Text
                style={[
                  styles.btnText,
                  term === t &&
                    styles.activeText,
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* STUDENT LIST */}
        <Text style={styles.label}>
          Enter Marks ( /100 )
        </Text>

        {STUDENTS.map((stu) => (
          <View
            key={stu.id}
            style={styles.studentRow}
          >
            <Text style={styles.name}>
              {stu.name}
            </Text>

            <TextInput
              placeholder="0-100"
              keyboardType="numeric"
              maxLength={3}
              style={styles.input}
              value={marks[stu.id] || ""}
              onChangeText={(v) =>
                setMarks({
                  ...marks,
                  [stu.id]: v,
                })
              }
            />
          </View>
        ))}

        {/* SAVE */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={save}
        >
          <Ionicons
            name="save-outline"
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.saveText}>
            Save Results
          </Text>
        </TouchableOpacity>
      </ScrollView>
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
    padding: 16,
    paddingBottom: 40,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 16,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 6,
  },

  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  selectBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
    elevation: 2,
  },

  activeBtn: {
    backgroundColor: "#4A4AFF",
  },

  btnText: {
    fontSize: 12,
    fontWeight: "600",
  },

  activeText: {
    color: "#FFFFFF",
  },

  studentRow: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },

  name: {
    fontWeight: "700",
    fontSize: 13,
  },

  input: {
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
    padding: 8,
    width: 70,
    textAlign: "center",
    fontWeight: "700",
  },

  saveBtn: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },

  saveText: {
    color: "#FFFFFF",
    fontWeight: "800",
    marginLeft: 6,
  },
});
