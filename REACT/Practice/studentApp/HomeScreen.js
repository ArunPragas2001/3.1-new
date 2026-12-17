// ============================================
// 1. IMPORTS
// ============================================
import React, { useState } from "react";

import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    Button
} from "react-native";


export default function HomeScreen({ navigation }) {

    // ============================================
    // 2. STATE VARIABLES
    // ============================================
    const [search, setSearch] = useState('');
    const [courses, setCourses] = useState([]);
    const [semester, setSemester] = useState('All');
    const [loading, setLoading] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState('');


    // ============================================
    // 3. FETCH COURSES FROM API
    // ============================================
    //fetchCources

    const loadCourses = async () => {
        setLoading(true);
        setError('');
        setLoaded(false);
        setCourses([]);

        try {

            const response = await fetch('http://localhost:3001/courses');

            if (!response.ok) {
                throw new Error('Failed to fetch courses');
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error('Invalid API response');
            }

            setCourses(data);
            setLoaded(true);

        }
        catch (error) {
            setError(error.message || "Network error");
        }
        finally {
            setLoading(false);
        }
    };


    // ============================================
    // 4. SEARCH + SEMESTER FILTER
    // ============================================
    //searchfunction

    const filteredCourses = courses.filter((item) => {

        const query = search.trim().toLowerCase();

        const matchSearch =
            String(item.name ?? " ").toLowerCase().includes(query) ||
            String(item.code ?? "").toLowerCase().includes(query);

        const matchesSemester =
            semester === 'All' || String(item.semester) === semester;

        return matchSearch && matchesSemester
    })


    // ============================================
    // 5. SUMMARY CALCULATIONS
    // ============================================
    const totalCourses = courses.length;
    const showingCourses = filteredCourses.length;
    const totalCredit = filteredCourses.reduce(
        (total, item) => total + Number(item.credits || 0), 0
    );


    // ============================================
    // 6. COLOR BY CREDITS
    // ============================================
    function getColor(credits) {
        if (credits === 4) {
            return 'orange';
        }
        else if (credits === 3) {
            return 'lightgreen';
        }
        else if (credits === 2) {
            return 'lightblue';
        }
        else {
            return 'lightgray';
        }

    };


    // ============================================
    // 7. RENDER ONE COURSE CARD (for FlatList)
    // ============================================
    const renderCourse = ({ item }) => (

        <TouchableOpacity
            style={[
                styles.courseCard,
                { borderLeftColor: getColor(Number(item.credits)) }
            ]}
            onPress={() =>
                navigation.navigate("CourseDetailScreen", { course: item, })
            }>

            {/* Card top: code + arrow */}
            <View style={styles.courseHeader}>
                <Text style={styles.courseCode}>{item.code}</Text>
                <Text style={styles.arrow}> -- </Text>
            </View>

            {/* Card middle: name + department */}
            <Text style={styles.courseName}>{item.name}</Text>
            <Text style={styles.department}>{item.department}</Text>

            {/* Card bottom: credit + semester */}
            <View style={styles.courseFooter}>
                <Text style={styles.courseInfo}>Credit:{item.credits}</Text>
                <Text style={styles.courseInfo}>Semester:{item.semester}</Text>
            </View>

        </TouchableOpacity>
    );


    // ============================================
    // 8. SCREEN UI (return)
    // ============================================
    return (

        <View style={styles.container}>

            {/* ---------- 8a. HEADER ---------- */}
            <View style={styles.header}>
                <Text style={styles.university}>University Course Dashboard</Text>
                <Text style={styles.title}>University Course Dashboard</Text>
            </View>

            <View style={styles.content}>

                {/* ---------- 8b. LOAD BUTTON ---------- */}
                <TouchableOpacity
                    style={styles.loadButton}
                    onPress={loadCourses}
                    disabled={loading}
                >
                    <Text style={styles.buttonText}>
                        {loading ? "Loading..." : "Load Courses"}
                    </Text>
                </TouchableOpacity>

                {/* ---------- 8c. LOADING SPINNER ---------- */}
                {loading && (
                    <ActivityIndicator
                        size="large"
                        color="#2563eb"
                        style={styles.loader}
                    />
                )}

                {/* ---------- 8d. ERROR MESSAGE ---------- */}
                {error !== "" && (
                    <Text style={styles.errorText}>
                        {error}
                    </Text>
                )}


                {/* ---------- 8e. SEARCH BOX ---------- */}
                <TextInput
                    style={styles.searchInput}
                    placeholder="search here"
                    value={search}
                    onChangeText={setSearch}
                />

                {/* ---------- 8f. SEMESTER FILTER BUTTONS ---------- */}
                <View style={styles.filterContainer}>
                    {["All", "1", "2"].map((value) => (
                        <TouchableOpacity
                            key={value}
                            style={[
                                styles.filterButton,
                                semester === value && styles.activeFilter
                            ]}
                            onPress={() => setSemester(value)}>

                            <Text style={[
                                styles.filterText,
                                semester === value && styles.activeFilterText
                            ]}>
                                {value === "All" ? "All" : "Semester" + value}
                            </Text>

                        </TouchableOpacity>
                    ))}
                </View>


                {/* ---------- 8g. COURSE LIST ---------- */}
                <FlatList
                    data={filteredCourses}
                    renderItem={renderCourse}
                    keyExtractor={(item) => String(item.id)}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                />


                {/* ---------- 8h. SUMMARY BOX ---------- */}
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryBox}>

                        <Text style={styles.summaryLabel}>Total Courses:</Text>
                        <Text style={styles.summaryValue}>{totalCourses}</Text>

                        <Text style={styles.summaryLabel}>Showing:</Text>
                        <Text style={styles.summaryValue}>{showingCourses}</Text>

                        <Text style={styles.summaryLabel}>Total Credits:</Text>
                        <Text style={styles.summaryValue}>{totalCredit}</Text>

                    </View>
                </View>

            </View>
        </View>
    )

}


// ============================================
// 9. STYLES
// ============================================
const styles = StyleSheet.create({

    // ----- Main layout -----
    container: {
        flex: 1,
        backgroundColor: "#f5f7fb",
    },

    // ----- Header -----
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

    // ----- Load button, loader, error -----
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

    // ----- Search box -----
    searchInput: {
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
        color: "#111827",
    },

    // ----- Filter buttons -----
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

    // ----- Summary box -----
    summaryContainer: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 18,
    },

    summaryBox: {
        flexDirection: "row",
        backgroundColor: "#ffffff",
        padding: 16,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#0f2f6f",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 20,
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

    // ----- List + course card -----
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

    // ----- Card with colored left border (duplicate, overrides above) -----
    courseCard: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        borderLeftWidth: 7,
    },

});