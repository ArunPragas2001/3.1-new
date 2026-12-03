
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

// Replace with the examiner's API address.
const API_URL = "http://172.16.100.244:3000/courses";

export default function HomeScreen({ navigation }) {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [semester, setSemester] = useState("All");
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  // Retrieve courses from REST API
  const loadCourses = async () => {
    setLoading(true);
    setError("");
    setLoaded(false);
    setCourses([]);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to retrieve courses");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid API response");
      }

      setCourses(data);
      setLoaded(true);
    } catch (err) {
      setError(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  // Search and filter
  const filteredCourses = courses.filter((course) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      String(course.code ?? "")
        .toLowerCase()
        .includes(query) ||
      String(course.name ?? "")
        .toLowerCase()
        .includes(query);

    const matchesSemester =
      semester === "All" ||
      String(course.semester) === semester;

    return matchesSearch && matchesSemester;
  });

  // Summary calculations
  const totalCourses = filteredCourses.length;

  const totalCredits = filteredCourses.reduce(
    (sum, course) => sum + Number(course.credits || 0),
    0
  );

  // Display individual course
  const renderCourse = ({ item }) => (
    <TouchableOpacity
      style={styles.courseCard}
      onPress={() =>
        navigation.navigate("CourseDetails", {
          course: item,
        })
      }
    >
      <View style={styles.courseHeader}>
        <Text style={styles.courseCode}>
          {item.code}
        </Text>

        <Text style={styles.arrow}>›</Text>
      </View>

      <Text style={styles.courseName}>
        {item.name}
      </Text>

      <Text style={styles.department}>
        {item.department}
      </Text>

      <View style={styles.courseFooter}>
        <Text style={styles.courseInfo}>
          Credits: {item.credits}
        </Text>

        <Text style={styles.courseInfo}>
          Semester: {item.semester}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.university}>
          University of Vavuniya
        </Text>

        <Text style={styles.title}>
          Course Information
        </Text>
      </View>

      <View style={styles.content}>
        {/* Load Courses */}
        <TouchableOpacity
          style={styles.loadButton}
          onPress={loadCourses}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Loading..." : "Load Courses"}
          </Text>
        </TouchableOpacity>

        {/* Loading Indicator */}
        {loading && (
          <ActivityIndicator
            size="large"
            color="#2563eb"
            style={styles.loader}
          />
        )}

        {/* Error Message */}
        {error !== "" && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

        {/* Search */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search course code or name"
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />

        {/* Semester Filter */}
        <View style={styles.filterContainer}>
          {["All", "1", "2"].map((value) => (
            <TouchableOpacity
              key={value}
              style={[
                styles.filterButton,
                semester === value &&
                  styles.activeFilter,
              ]}
              onPress={() => setSemester(value)}
            >
              <Text
                style={[
                  styles.filterText,
                  semester === value &&
                    styles.activeFilterText,
                ]}
              >
                {value === "All"
                  ? "All"
                  : `Semester ${value}`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Course Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>
              Total Courses
            </Text>
            <Text style={styles.summaryValue}>
              {totalCourses}
            </Text>
          </View>

          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>
              Total Credits
            </Text>
            <Text style={styles.summaryValue}>
              {totalCredits}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Available Courses
        </Text>

        {/* FlatList */}
        <FlatList
          data={filteredCourses}
          renderItem={renderCourse}
          keyExtractor={(item) => String(item.id)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            !loading && !error ? (
              <Text style={styles.emptyText}>
                {loaded
                  ? "No courses found"
                  : "Press Load Courses to begin"}
              </Text>
            ) : null
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },
  header: {
    backgroundColor: "#1e40af",
    padding: 20,
  },
  university: {
    color: "#dbeafe",
    fontSize: 13,
  },
  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  loadButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  loader: {
    marginBottom: 15,
  },
  errorText: {
    color: "#dc2626",
    textAlign: "center",
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    color: "#111827",
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 15,
  },
  filterButton: {
    flex: 1,
    backgroundColor: "#e5e7eb",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  activeFilter: {
    backgroundColor: "#2563eb",
  },
  filterText: {
    fontSize: 12,
    color: "#374151",
  },
  activeFilterText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  summaryContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  summaryLabel: {
    color: "#6b7280",
    fontSize: 12,
  },
  summaryValue: {
    color: "#1e40af",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111827",
  },
  listContent: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  courseCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  courseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  courseCode: {
    color: "#2563eb",
    fontWeight: "bold",
    fontSize: 13,
  },
  arrow: {
    fontSize: 24,
    color: "#9ca3af",
  },
  courseName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 5,
  },
  department: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 5,
  },
  courseFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
  },
  courseInfo: {
    color: "#374151",
    fontSize: 12,
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 40,
  },
});
