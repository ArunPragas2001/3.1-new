import React  from "react";
import { Text,StyleSheet,View } from "react-native-web";



export default function CourseDetailsScreen()
{
    return(
        <View style={Styles.container}>
            <Text style={Styles.title}>Course Details</Text>
            <Text>Course Code:</Text>
            <Text>Course Name:</Text>
            <Text>Credits:</Text>
            <Text>Lecturer:</Text>
            <Text>Semester:</Text>
            <Text>Department:</Text>
        
        </View>
    );

}

const Styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:'white'

    },
    title:{

        fontSize:24,
        fontWeight:'bold',
        marginBottom:15
    }



})