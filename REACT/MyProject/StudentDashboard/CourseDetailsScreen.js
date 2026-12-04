import React  from "react";
import { Text,StyleSheet,View,Button} from "react-native-web";



export default function CourseDetailsScreen({navigation,route})
{
    const { course } = route.params;
    return(
        <View style={Styles.container}>
            <Text style={Styles.title}>Course Details</Text>
            <Text style={Styles.details}>Course Code:{course.code}</Text>
            <Text style={Styles.details}>Course Name:{course.name}</Text>
            <Text style={Styles.details}>Credits:{course.credits}</Text>
            <Text style={Styles.details}>Lecturer:{course.lecturer}</Text>
            <Text style={Styles.details}>Semester:{course.semester}</Text>
            <Text style={Styles.details}>Department:{course.department}</Text>
        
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
        marginBottom:20
    },
    details:{
        fontSize:18,
        marginBottom:15

    }



})