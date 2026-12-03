import React,{useState,useEffect} from "react";
import { View, Text, StyleSheet, Button, FlatList } from "react-native";
import CourseDetailsScreen from "./CourseDetailsScreen";

export default function HomeScreen({navigation})
{
        const[courses,setCourses]=useState([]);

        const fetchCourses=async()=> {

            const response= await fetch('http://localhost:3000/courses');
            const data =await response.json();

            setCourses(data);
  
        }

        useEffect(()=>{
            fetchCourses();
        },[]);
        


    return(
        <View style={styles.container}> 

        <Text style={styles.title}>  University Course Dashboard</Text>

        <FlatList
        data={courses}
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
        
       

        <Text>Total Courses:{courses.length}</Text>
     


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
    }



})