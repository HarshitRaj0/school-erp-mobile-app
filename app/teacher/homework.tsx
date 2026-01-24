import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

/* SUBJECT LIST */
const SUBJECTS = [
  "Maths",
  "English",
  "Science",
  "Hindi",
  "SST",
  "Computer",
  "Art",
];

export default function UploadHomework() {
  const [subject, setSubject] = useState("");
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState<string | null>(null);

  /* PICK IMAGE */
  const pickImage = async () => {
    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
      });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  /* SUBMIT */
  const submit = () => {
    if (!subject || !task || !date) {
      Alert.alert(
        "Error",
        "All fields are required"
      );
      return;
    }

    Alert.alert(
      "Success ✅",
      "Homework sent to students"
    );

    setSubject("");
    setTask("");
    setDate("");
    setImage(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <Text style={styles.title}>
          Upload Homework
        </Text>

        {/* SUBJECT */}
        <Text style={styles.label}>Subject</Text>

        <View style={styles.subjectRow}>
          {SUBJECTS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.subjectBtn,
                subject === s &&
                  styles.activeSubject,
              ]}
              onPress={() => setSubject(s)}
            >
              <Text
                style={[
                  styles.subjectText,
                  subject === s &&
                    styles.activeText,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* HOMEWORK */}
        <Text style={styles.label}>
          Homework Details
        </Text>

        <TextInput
          multiline
          placeholder="Write homework..."
          style={styles.textArea}
          value={task}
          onChangeText={setTask}
        />

        {/* DUE DATE */}
        <Text style={styles.label}>Due Date</Text>

        <TextInput
          placeholder="DD/MM/YYYY"
          style={styles.input}
          value={date}
          onChangeText={setDate}
        />

        {/* ATTACHMENT */}
        <Text style={styles.label}>Attachment</Text>

        <TouchableOpacity
          style={styles.uploadBtn}
          onPress={pickImage}
        >
          <Ionicons
            name="image-outline"
            size={22}
            color="#4A4AFF"
          />
          <Text style={styles.uploadText}>
            Upload Image
          </Text>
        </TouchableOpacity>

        {image && (
          <Image
            source={{ uri: image }}
            style={styles.preview}
          />
        )}

        {/* SUBMIT */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={submit}
        >
          <Text style={styles.submitText}>
            Send Homework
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
    marginBottom: 6,
    marginTop: 12,
  },

  subjectRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  subjectBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
    elevation: 2,
  },

  activeSubject: {
    backgroundColor: "#4A4AFF",
  },

  subjectText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },

  activeText: {
    color: "#FFFFFF",
  },

  textArea: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    minHeight: 90,
    textAlignVertical: "top",
    elevation: 2,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    elevation: 2,
  },

  uploadBtn: {
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  uploadText: {
    marginLeft: 8,
    fontWeight: "600",
    color: "#2563EB",
  },

  preview: {
    width: "100%",
    height: 180,
    borderRadius: 14,
    marginTop: 10,
  },

  submitBtn: {
    backgroundColor: "#020617",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 20,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
