
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function CourseDetailsScreen({
  route,
  navigation,
}) {
  const { course } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Course Details
        </Text>

        <Text style={styles.headerSubtitle}>
          Undergraduate Course Information
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.courseCode}>
          {course.code}
        </Text>

        <Text style={styles.courseName}>
          {course.name}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Course Code
        </Text>
        <Text style={styles.value}>
          {course.code}
        </Text>

        <Text style={styles.label}>
          Course Name
        </Text>
        <Text style={styles.value}>
          {course.name}
        </Text>

        <Text style={styles.label}>
          Number of Credits
        </Text>
        <Text style={styles.value}>
          {course.credits}
        </Text>

        <Text style={styles.label}>
          Lecturer Name
        </Text>
        <Text style={styles.value}>
          {course.lecturer}
        </Text>

        <Text style={styles.label}>
          Semester
        </Text>
        <Text style={styles.value}>
          {course.semester}
        </Text>

        <Text style={styles.label}>
          Department
        </Text>
        <Text style={styles.value}>
          {course.department}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>
          Back to Courses
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: "#1e40af",
    padding: 24,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#dbeafe",
    fontSize: 13,
    marginTop: 6,
  },
  card: {
    backgroundColor: "#ffffff",
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  courseCode: {
    color: "#2563eb",
    fontSize: 14,
    fontWeight: "bold",
  },
  courseName: {
    color: "#111827",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 18,
  },
  label: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 12,
  },
  value: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },
  backButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
