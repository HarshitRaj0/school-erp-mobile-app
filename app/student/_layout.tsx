import { Stack } from "expo-router";

export default function StudentLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="attendance"
        options={{ title: "Attendance" }}
      />
      <Stack.Screen
        name="attendance-calendar"
        options={{ title: "Attendance Calendar" }}
      />
      <Stack.Screen
        name="academic-calendar"
        options={{ title: "Academic Calendar" }}
      />
      <Stack.Screen
        name="homework"
        options={{ title: "Homework" }}
      />
      <Stack.Screen
        name="fees"
        options={{ title: "Fees" }}
      />
      <Stack.Screen
        name="pay-fee"
        options={{ title: "Pay Fee" }}
      />
      <Stack.Screen
        name="payment-success"
        options={{ title: "Payment Success" }}
      />
      <Stack.Screen
        name="receipt"
        options={{ title: "Receipt" }}
      />
      <Stack.Screen
        name="exams"
        options={{ title: "Exams" }}
      />
      <Stack.Screen
        name="results"
        options={{ title: "Results" }}
      />
      <Stack.Screen
        name="timetable"
        options={{ title: "Time Table" }}
      />
      <Stack.Screen
        name="transport"
        options={{ title: "Transport" }}
      />
      <Stack.Screen
        name="feedback"
        options={{ title: "Feedback" }}
      />
      <Stack.Screen
        name="leave"
        options={{ title: "Leave" }}
      />
      <Stack.Screen
        name="shop"
        options={{ title: "Shop" }}
      />
      <Stack.Screen
        name="checkout"
        options={{ title: "Checkout" }}
      />
      <Stack.Screen
        name="CartContent"
        options={{ title: "Cart" }}
      />
    </Stack>
  );
}
