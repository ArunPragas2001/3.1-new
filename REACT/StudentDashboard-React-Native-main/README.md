# University Course Information System

## University of Vavuniya
### Faculty of Applied Science
### Department of Physical Science

## 1. Project Overview

This mobile application is developed using React Native and Expo.
It retrieves undergraduate course information from a REST API
and allows users to search, filter, and view course details.

## 2. Technologies Used

- React Native
- Expo
- JavaScript
- React Navigation
- REST API
- JSON Server

## 3. Installation

Open the terminal inside the project directory.

Install the required dependencies:

```bash
npm install
```

Install React Navigation:

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
```

Install the supporting packages:

```bash
npx expo install react-native-screens react-native-safe-area-context
```

## 4. Run the Application

Start the Expo development server:

```bash
npx expo start
```

To run the application in the web browser:

```bash
npx expo start --web
```

## 5. API Configuration

The application retrieves course information from the following API:

```text
http://172.16.100.244:3000/courses
```

API method:

```text
GET
```

Make sure the computer is connected to the same network as
the API server.

### Sample API Response

```json
[
  {
    "id": "1",
    "code": "IT3133",
    "name": "Mobile Communication and Computing",
    "credits": 3,
    "lecturer": "Sample Lecturer",
    "semester": 1,
    "department": "Physical Science"
  }
]
```

## 6. Application Features

### 6.1 Load Courses

- Retrieve course information from the REST API.
- Display a loading indicator while retrieving data.
- Display an error message if the request fails.

### 6.2 Search Courses

- Search courses by course code.
- Search courses by course name.
- Perform case-insensitive searching.

### 6.3 Semester Filtering

Filter courses using the following options:

- All
- Semester 1
- Semester 2

### 6.4 Course Counter

- Display the total number of filtered courses.
- Calculate and display the total number of credits.
- Automatically update both values when searching or filtering.

### 6.5 Course List

Display the following information using FlatList:

- Course Code
- Course Name
- Department
- Number of Credits
- Semester

### 6.6 Course Details

When a course is selected, navigate to the Course Details screen.

Display the following information:

- Course Code
- Course Name
- Number of Credits
- Lecturer Name
- Semester
- Department

### 6.7 Back Navigation

Use the Back to Courses button to return to the home screen.

## 7. React Native Components

The application uses the following components:

- View
- Text
- TextInput
- TouchableOpacity
- FlatList
- ScrollView
- ActivityIndicator
- StyleSheet

## 8. React Concepts

- useState
- Event Handling
- Conditional Rendering
- Fetch API
- Async/Await
- Array Filtering
- Array Mapping
- Array Reduction
- Stack Navigation
- Passing Route Parameters

## 9. Suggested Project Structure

```text
CourseInformationSystem/
│
├── App.js
├── screens/
│   ├── HomeScreen.js
│   └── CourseDetailsScreen.js
├── assets/
├── package.json
├── app.json
└── README.md
```

## 10. Troubleshooting

If the application cannot retrieve course information:

- Check the network connection.
- Verify the API address.
- Ensure the JSON Server is running.
- Check whether the API is accessible through the browser.

If the application fails to start, clear the Expo cache:

```bash
npx expo start --clear
```
