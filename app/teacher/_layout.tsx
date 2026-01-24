import { Stack } from "expo-router";

export default function TeacherLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Teacher Dashboard",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="attendance"
        options={{
          title: "Mark Attendance",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="homework"
        options={{
          title: "Upload Homework",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="marks"
        options={{
          title: "Enter Marks",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="notices"
        options={{
          title: "Post Notice",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="students"
        options={{
          title: "Students List",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
