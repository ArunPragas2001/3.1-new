
import React,{useState,useEffect} from "react";

import { View,Text,StyleSheet,FlatList, TextInput,Button } from "react-native";


export default function HomeScreen(){
  
    const [search,setSearch]=useState('');
    const [courses,setCourses]=useState([]);
    const [semester,setSemester]=useState('All');


    //fetchCources

    const fetchCourses=async()=>{
        const response=await fetch('http://localhost:3001/courses');
        
        const data= await response.json();

        setCourses(data);

    }

    useEffect(()=>{
        fetchCourses();
    },[]);



    //searchfunction 

    const filteredCourses=courses.filter((item)=>{
        const matchSearch=
        item.name.toLowerCase().includes(search.toLowerCase()) || item.code.toLowerCase().includes(search.toLowerCase());
        return matchSearch;

        const matchesSemester=
        semester==='All' || item.semester === semester;

        return matchSearch && matchesSemester
    })


    return(
        <View style={styles.container}>
            <Text style={styles.title}>University Course Dashboard</Text>

            <TextInput style={styles.search}
            placeholder="search here"
            value="search"
            onChange={setSearch}
            />

             <View style={styles.filterContainer}>

                <Button title="All" onPress= {()=>setSemester('All')} />
                <Button title="semester 1" onPress= {()=>setSemester(1)} />
                <Button title="semester 2" onPress= {()=>setSemester(2)} />
                <Button title="semester 3" onPress= {()=>setSemester(3)} />

            </View>




            <FlatList
            data={courses}
            keyExtractor={(item)=> item.id}
            renderItem={({item})=>(
                <View style={styles.card}>
                    <Text>{item.code}</Text>
                    <Text>{item.name}</Text>
                    <Text>{item.credits}</Text>
                    <Text>{item.semester}</Text>

                </View>
            )}
            
            
            />

           



        </View>
    )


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
        card:{
            backgroundColor:'lightblue',
            padding:15,
            marginBottom:10,
            borderRadius:10
        },
        search:{
            borderWidth:1,
            borderColor:'gray',
            borderRadius:8,
            padding:10,
            marginBottom:15,
            fontSize:16

        },
        filterContainer:{

        },





    });