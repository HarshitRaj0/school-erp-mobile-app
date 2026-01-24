import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const MENU = [
  {
    title: "Mark Attendance",
    icon: "checkmark-done-outline",
    route: "/teacher/attendance",
    color: "#16A34A",
  },
  {
    title: "Upload Homework",
    icon: "book-outline",
    route: "/teacher/homework",
    color: "#EA580C",
  },
  {
    title: "Enter Marks",
    icon: "clipboard-outline",
    route: "/teacher/marks",
    color: "#2563EB",
  },
  {
    title: "Post Notice",
    icon: "megaphone-outline",
    route: "/teacher/notices",
    color: "#DC2626",
  },
  {
    title: "Students List",
    icon: "people-outline",
    route: "/teacher/students",
    color: "#7C3AED",
  },
];

export default function TeacherDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#020617" barStyle="light-content" />

      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Teacher Panel</Text>
          <Text style={styles.sub}>Welcome, Mr. Verma</Text>
        </View>

        {/* MENU GRID */}
        <FlatList
          data={MENU}
          numColumns={2}
          keyExtractor={(item) => item.title}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => router.push(item.route as any)}
            >
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: item.color },
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={26}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.cardText}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

/* STYLES */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#020617",
  },

  container: {
    flex: 1,
    backgroundColor: "#F5F6FF",
  },

  header: {
    backgroundColor: "#020617",
    padding: 20,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    elevation: 6,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },

  sub: {
    color: "#CBD5E1",
    fontSize: 13,
    marginTop: 4,
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    margin: 10,
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    elevation: 4,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  cardText: {
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },
});
 