import React,{useState,useEffect} from "react";
import { View, Text, StyleSheet, Button, FlatList,TextInput} from "react-native";
import CourseDetailsScreen from "./CourseDetailsScreen";

export default function HomeScreen({navigation})
{
        const[courses,setCourses]=useState([]);
        const[search,setSearch]=useState('');


        const fetchCourses=async()=> {

            const response= await fetch('http://localhost:3000/courses');
            const data =await response.json();

            setCourses(data);
  
        };

        useEffect(()=>{
            fetchCourses();
        },[]);

        const filteredCourses=courses.filter((item)=>{
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.code.toLowerCase().includes(search.toLowerCase())

        });
        


    return(
        <View style={styles.container}> 

        <Text style={styles.title}>  University Course Dashboard</Text>



        <TextInput
        style={styles.searchBar}
        placeholder="Search Courses.."
        value={search}
        onChangeText={setSearch}
        />

        
        <FlatList
        data={filteredCourses}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
            <View style={styles.card}>
                <Text style={styles.code}>{item.code}</Text>
                <Text style={styles.name}>{item.name}</Text>
                <Text>Credits:{item.credits}</Text>
                <Text>Semester:{item.semester}</Text>
            </View>

        )}
        
        
        />
        
       

        <Text>Total Courses:{filteredCourses.length}</Text>
     


        <Button
        title="View Course Details"
        onPress={()=>navigation.navigate('CourseDetails')}
        />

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
        backgroundColor:'#E3F2FD',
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
    }



})