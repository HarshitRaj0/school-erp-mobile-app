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

const NOTICE_TYPES = [
  "General",
  "Event",
  "Assignment",
  "Exam",
  "Holiday",
];

export default function PostNotice() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("General");
  const [content, setContent] = useState("");
  const [notices, setNotices] = useState([
    {
      id: "1",
      title: "Exam Schedule Released",
      type: "Exam",
      date: "24 Jan 2026",
      content: "Half-yearly exams schedule has been released.",
    },
  ]);

  const postNotice = () => {
    if (!title || !content) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const newNotice = {
      id: String(notices.length + 1),
      title,
      type,
      date: new Date().toLocaleDateString(),
      content,
    };

    setNotices([newNotice, ...notices]);
    setTitle("");
    setContent("");
    setType("General");
    Alert.alert("Success", "Notice posted successfully");
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      General: "#6B7280",
      Event: "#7C3AED",
      Assignment: "#2563EB",
      Exam: "#DC2626",
      Holiday: "#16A34A",
    };
    return colors[type] || "#6B7280";
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Create Notice</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Notice Title</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter notice title"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Type</Text>
            <View style={styles.typeContainer}>
              {NOTICE_TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[
                    styles.typeBtn,
                    type === t && styles.typeBtnActive,
                  ]}
                  onPress={() => setType(t)}
                >
                  <Text
                    style={[
                      styles.typeBtnText,
                      type === t && styles.typeBtnTextActive,
                    ]}
                  >
                    {t}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Content</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Write notice content here..."
              value={content}
              onChangeText={setContent}
              multiline={true}
              numberOfLines={5}
              placeholderTextColor="#9CA3AF"
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity
            style={styles.submitBtn}
            onPress={postNotice}
          >
            <Ionicons
              name="send"
              size={18}
              color="#FFFFFF"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.submitText}>Post Notice</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.noticesSection}>
          <Text style={styles.sectionTitle}>Recent Notices</Text>
          {notices.map((notice) => (
            <View key={notice.id} style={styles.noticeCard}>
              <View style={styles.noticeHeader}>
                <View>
                  <Text style={styles.noticeTitle}>{notice.title}</Text>
                  <Text style={styles.noticeDate}>{notice.date}</Text>
                </View>
                <View
                  style={[
                    styles.typeBadge,
                    { backgroundColor: getTypeColor(notice.type) },
                  ]}
                >
                  <Text style={styles.typeBadgeText}>{notice.type}</Text>
                </View>
              </View>
              <Text style={styles.noticeContent}>{notice.content}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F5F6FF",
  },
  container: {
    flex: 1,
    backgroundColor: "#F5F6FF",
    paddingHorizontal: 15,
  },
  formSection: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    marginTop: 15,
    borderRadius: 12,
    elevation: 2,
  },
  noticesSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 14,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 12,
    fontSize: 13,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  typeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  typeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
  },
  typeBtnActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  typeBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
  },
  typeBtnTextActive: {
    color: "#FFFFFF",
  },
  submitBtn: {
    backgroundColor: "#DC2626",
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 6,
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  noticeCard: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2,
  },
  noticeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  noticeDate: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  typeBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  noticeContent: {
    fontSize: 13,
    color: "#4B5563",
    lineHeight: 18,
  },
});
