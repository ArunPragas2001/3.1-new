import React,{useState,useEffect} from "react";
import { View, Text, StyleSheet, Button, FlatList,TextInput,TouchableOpacity} from "react-native";
import CourseDetailsScreen from "./CourseDetailsScreen";

export default function HomeScreen({navigation})
{
        const[courses,setCourses]=useState([]);
        const[search,setSearch]=useState('');
        const[semester,setSemester]=useState('All');




        const fetchCourses=async()=> {

            const response= await fetch('http://localhost:3000/courses');
            const data =await response.json();

            setCourses(data);
  
        };

        useEffect(()=>{
            fetchCourses();
        },[]);

        const filteredCourses=courses.filter((item)=>{

                const matchesSearch=  
                    item.name.toLowerCase().includes(search.toLowerCase()) ||
                    item.code.toLowerCase().includes(search.toLowerCase())

                const matchesSemester=
                    semester === 'All' || item.semester ===semester;

                    return matchesSearch && matchesSemester

        });

        const TotalCredits=filteredCourses.reduce(
            (total,item)=>total + item.credits,0
        );
        

        const getColor=(credits)=>{

            if(credits === 4)
            {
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

        


    return(
        <View style={styles.container}> 

        <Text style={styles.title}>  University Course Dashboard</Text>



        <TextInput
        style={styles.searchBar}
        placeholder="Search Courses.."
        value={search}
        onChangeText={setSearch}
        />

        <View style={styles.filterContainer}>
            <Button
            title="All"
            onPress={()=>setSemester('All')}
            />

            <Button
            title="semester 1"
            onPress={()=>setSemester(1)}
            />

            <Button
            title="semester 2"
            onPress={()=>setSemester(2)}
            />




        </View>

        
        <FlatList
        data={filteredCourses}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(

            <TouchableOpacity
             style={[styles.card,
                   {backgroundColor:getColor(item.credits)}
                ]}

             onPress={()=>navigation.navigate('CourseDetails',{course: item})}
            
            >
                <Text style={styles.code}>{item.code}</Text>
                <Text style={styles.name}>{item.name}</Text>
                <Text>Credits:{item.credits}</Text>
                <Text>Semester:{item.semester}</Text>

         </TouchableOpacity>
        )}
        />
        

        

        <View style={styles.counterContainer}>
             <Text style={styles.counter}>
                Total Courses:{courses.length}
            </Text>

             <Text style={styles.counter}>
                Showing:{filteredCourses.length}
            </Text>

            <Text style={styles.counter}>
                Credits:{TotalCredits}
            </Text>

        </View>


       
        </View>
    );
}

const styles=StyleSheet.create({
    
    container:{
        flex:1,
        padding:20,
        backgroundColor:'white'
    },

    title:{
        fontSize:24,
        fontWeight:'bold',
        marginBottom:15
    },

    counter:{
        fontSize:22,
        fontWeight:'bold',
        marginBottom:15
    },


    code:{
        fontSize:18,
        fontWeight:'bold',
        color:'#1565C0'
    },

    name:{
         fontSize:16,
        fontWeight:'bold',
        marginBottom:5

    },

    card:{
        backgroundColor:'#90CAF9',
        padding:15,
        marginBottom:10,
        borderRadius:10,
        borderWidth:1,
        borderColor:'#90CAF9'
    },

    searchBar:{
        borderWidth:1,
        borderColor:'gray',
        borderRadius:8,
        padding:10,
        marginBottom:15,
        fontSize:16
    },

    filterContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        marginBottom:15
    },

    counterContainer:{
        flexDirection:"row",
        justifyContent:'space-between',
        marginBottom:15

    },
    semesterOne:{
        backgroundColor:'lightgreen'

    },
    semesterTwo:{
        backgroundColor:'lightblue'
    }



})