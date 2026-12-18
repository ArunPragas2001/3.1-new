import { Network } from "node:inspector/promises";
import React, { useState } from "react";
import { Text,StyleSheet,Button,FlatList,TextInput,TouchableOpacity,ActivityIndicator,Button } from "react-native";

export default function HomeScreen({navigation})
{  //variables
    const[search,setSearch]=useSate('');
    const[courses,setCourses]=useState([]);
    const[semester,setSemester]=useState('');
    const[loading,setLoading]=useState(false);
    const[loaded,setLoaded]=useState(false);
    const[error,setError]=useState('');


    //load Courses
    const loadCourses= async ()=>{
        
        try
        {
            const response= await fetch('http://localhost:3001/courses');
            if(!response.ok)
                {
                    throw new Error('failed to fetch courses');
                }    
            const data= await response.json();
            
            if(!Array.isArray(data))
            {
                throw new Error('Invalid API response');
            }

            setCourses(data);
            setLoaded(true);
        
        }
        catch(error)
        {
            setError(error.message || "Network Error");


        }
        finally
        {
            setLoading(false);

        }

    };

    //search+semester Filter
    const filterdCourses= courses.filter((item)=>{
        const query=search.trim().toLowerCase();
        const matchSearch=String(item.name ?? " ").toLowerCase().include(query) || String(item.code ?? " ").toLowerCase().include(query);
        const matchSemester=
        semester === 'All' || String(item.semester) === semester;

        return matchSearch && matchSemester;
        

        
    }) 


    //summary Calculation 

    const totalCourses=courses.length;
    const showingCourses = filterdCourses.length;
    const totalCredit= filterdCourses.reduce(
        (total,item) => total + Number(item.credits || 0),0
    );

    function getColor(credits){
        if(credits === 4){
            return 'orange';
        }
        else if(credits === 3)
        {
            return 'lightgreen';
        }
        else if(credits === 2)
        {
            return 'lightblue';
        }
        else
        {
            return 'lightgray';
        }
    };

    //render oneCourse Card

    const renderCourse=({item})=>(
        <TouchableOpacity>

            <View style={styles.courseHeader}>
                <Text style={style.courseCode}>{item.code}</Text>
                <Text style={style.arrow}>--</Text>
            </View>


            <Text style={styles.courseName}>{item.name}</Text>
            <Text style={styles.department}>{item.department}</Text>



            <View style={styles.courseFooter}>
                <Text style={styles.courseInfo}>Credit:{item.credits}</Text>
                <Text style={styles.courseInfo}>Semester:{item.semester}</Text>
            </View>


        </TouchableOpacity>
    );

    return
    (
        <View style={styles.continer}>
            <view style={styles.header}>
                <Text style={styles.university}>University Course Dashboard</Text>
                <Text style={styles.title}>University Course Dashboard</Text>
            </view>


            <View style={styles.content}>
                //load button 
                <TouchableOpacity
                style={styles.loadButton}
                onPress={loadCourses}
                disabled={loading}>
                    <Text style={styles.buttonText}>
                        {loading ? "loading" : "Load Courses"}
                    </Text>
                </TouchableOpacity>

                /////////loading spinner ///////

                {loading && (
                    <ActivityIndicatior
                      size="large"
                      color="#2563eb"
                      style={styles.loader}
                    
                    />
                )}


                /////////Error ///////

                {error !== " " &&(
                    <Text style={styles.errorText}>
                        {error}    
                    </Text>
                )}

                /////////Search  Box ///////

                <TextInput
                style={styles.searchInput}
                placeholder="search here"
                value="search"
                onChange={setSearch}
                />

                //semester fiter button
                <View style={styles.filterConatiner}>
                    {["All","1","2"].map((value)=>(
                        <TouchableOpacity
                        key={value}
                        style={
                            [
                                styles.filterButton,
                                semester === value && styles.activeFilter
                            ]
                        }
                        onPress={()=>setSemester(value)}>

                            <Text style={[styles.filterText,
                                semester === value && styles.activeFilterText
                            ]}>

                                {value == "All" ? "All" : "semester" + value}
                            </Text>

                        </TouchableOpacity>
                    ))}
                </View>

                //course list 
                <FlatList
                data={filterdCourses}
                renderItem={renderCourse}
                keyExtractor={(item)=>String(item.id)}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent} 
                />

                <View style={styles.summaryContainer}>
                    <View style={styles.summerBox}>
                        <Text style={styles.summaryLabel}>TotalCourses</Text>
                        <Text style={styles.summaryValue}>{totalCourses}</Text>

                        <Text style={styles.summaryLabel}>showingCourses</Text>
                        <Text style={styles.summaryValue}>{showingCourses}</Text>

33
                        <Text style={styles.summaryLabel}>totalCredit</Text>
                        <Text style={styles.summaryValue}>{totalCredit}</Text>





                    </View>
                </View>

                //summerybox

            </View>
        </View>

    )

    

}


























const styles=StyleSheet.create(
    {
        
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


    }
)