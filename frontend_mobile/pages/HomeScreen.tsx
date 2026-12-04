import {View, Text, Pressable, StyleSheet} from 'react-native';

interface HomeScreenProps{
    onOpenProducts: () => void;
}
export default function HomeScreen({onOpenProducts}:HomeScreenProps){
    return (

        <View style={styles.container}>
            <Text style={styles.title}>IMS</Text>
            <Text style={styles.subtitle}>
                Inventory Management System
            </Text>

            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Customers</Text>
            </Pressable>

            <Pressable style={styles.button}
            onPress={onOpenProducts} >
                <Text style={styles.buttonText}>Products</Text>
            </Pressable>

            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Suppliers</Text>
            </Pressable>

            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Receiving</Text>
            </Pressable>

            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Inventory</Text>
            </Pressable>                                   


        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:'#F0F5F1',
        padding:20,
        justifyContent:'center',

    },
    title: {
        fontSize:32,
        fontWeight:'bold',
        color:'#176B45',
        textAlign: 'center',

    },
    subtitle:{   
        textAlign: 'center',
        color:'#202820',
        marginBottom:30,
    },

    button:{
        backgroundColor:'#176B45',
        padding:16,
        marginBottom:30,
        borderRadius:8,
        alignItems:'center',
    },

    buttonText:
    {
        color:'#FFFFFF',
        fontSize:17,
        fontWeight:'600'
    },

})


