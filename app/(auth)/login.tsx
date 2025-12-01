import {View, Text, Button} from 'react-native'
import React from 'react'
import {useRouter} from "expo-router";

const Login = () => {

    const router = useRouter()

    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center"
        }}>
            <Text>Login</Text>

            <Button title={"Don't have an account? Sign up!"} onPress={() => {
                router.push("/signup")
            }}/>
        </View>
    )
}
export default Login
