import {View, Text, Button} from 'react-native'
import React from 'react'
import {useRouter} from "expo-router";

const Signup = () => {

    const router = useRouter()

    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center"
        }}>
            <Text>Create Account</Text>

            <Button title={"Have an account? Sign in!"} onPress={() => {
                router.back()
            }}/>
        </View>
    )
}
export default Signup
