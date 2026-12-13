/*
HOME SCREEN:
    - Serves as the main dashboard of the Inventory Management System(IMS)
    _ Allow users to navigate differnt departments 
*/
import {View, Text, Pressable, StyleSheet} from 'react-native';

/*
    - Defines the navigation functinos provided by the parent component
    - Each function opens a specific department screen
*/
interface HomeScreenProps {
    onOpenInventory:() => void;
    onOpenSupplier:() => void;
    onOpenReceiving:() => void;
    onOpenCustomer:() => void;
    onOpenSystemAdmin:() => void;
}

/*Displays the IMS dashboard and provides navigation to each deparemtnt*/
export default function HomeScreen({
    onOpenInventory,
    onOpenSupplier,
    onOpenReceiving,
    onOpenCustomer,
    onOpenSystemAdmin
    
    }:HomeScreenProps){
    return (
        <View style={styles.container}>
            {/*Application name and daashboard heading*/}
            <Text style={styles.title}>IMS</Text>
            <Text style={styles.subtitle}>
                Inventory Management System
            </Text>
            {/*Opens the Customer Management Department*/}
            <Pressable style={styles.button} onPress={onOpenCustomer}>
                <Text style={styles.buttonText}>Customers</Text>
            </Pressable>

            {/*Opens the Supplier Management Department*/}
            <Pressable style={styles.button} onPress={onOpenSupplier}>
                <Text style={styles.buttonText}>Suppliers</Text>
            </Pressable>
            {/*Opens the Receiving Management Department*/}
            <Pressable style={styles.button} onPress={onOpenReceiving}>
                <Text style={styles.buttonText}>Receiving</Text>
            </Pressable>
            {/*Opens the Inventory Management Department*/}
            <Pressable style={styles.button} onPress={onOpenInventory}>
                <Text style={styles.buttonText}>Inventory</Text>
            </Pressable> 
            {/*Opens the System Administration Department*/}
            <Pressable style={styles.button} onPress={onOpenSystemAdmin}>
                <Text style={styles.buttonText}>SystemAdministrator</Text>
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
        fontSize:40,
        fontWeight:'bold',
        color:'#176B45',
        textAlign: 'center',

    },
    subtitle:{   
        textAlign: 'center',
        color:'#202820',
        marginBottom:30,
        fontWeight:'bold'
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


