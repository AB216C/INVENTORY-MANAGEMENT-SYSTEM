import {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import {createCustomer} from '../services/customerService';

interface AddCustomerScreenProps {
    onGoBack: () => void;
}

export default function AddCustomerScreen({onGoBack}: AddCustomerScreenProps) {
    const [custName, setCustName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [successMessage,setSuccessMessage]=useState('');
    const [errorMessage, setErrorMessage]=useState('');

    async function handleRegisterCustomer(){

        try {
            const newCustomer={
                cust_name:custName,
                phone:phone || null,
                email,
                address
            };
        await createCustomer(newCustomer);

        setSuccessMessage('Customer regerstered successfully');

        }catch(error){
            console.error('Customer registrationerror:',error);
            setErrorMessage('Unable to register customer');
        }

    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register Customer</Text>
            {successMessage !== '' && (
                <Text style={styles.successMessage} >
                    {successMessage}
                </Text>
            )}
            {errorMessage !== '' && (
                <Text style={styles.errorMessage} >
                    {errorMessage}
                </Text>
            )}

            <Text>Customer Name</Text>
            <TextInput
                style={styles.input}
                value={custName}
                onChangeText={setCustName}
                placeholder="Enter Full name"
            />

            <Text>Phone Number</Text>
            <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="Enter phone number"
            />

            <Text>Email</Text>
            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter email"
            />

            <Text>Address</Text>
            <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
                placeholder="Enter address"
            />

            <Pressable 
                style={styles.button}
                onPress={handleRegisterCustomer}
                >
                <Text style={styles.buttonText}>Register Customer</Text>

            </Pressable>

            <Pressable style={styles.backButton} onPress={onGoBack}>
                <Text>Back to Customers</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#F0F5F1',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#176B45',
        marginBottom: 15,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CCCCCC',
        padding: 10,
        marginTop: 5,
        marginBottom: 12,
        borderRadius: 6,
    },
    button: {
        backgroundColor: '#176B45',
        padding: 14,
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginTop: 12,
    },


    successMessage:{
        backgroundColor:'#D1FAE5',
        color:'#065F46',
        padding:12,
        borderRadius:8,
        marginBottom:15,
        textAlign:'center',
        fontWeight:'bold'

    },
    errorMessage:{
        backgroundColor:'#d4cdcd',
        color:'#610f0f',
        padding:12,
        borderRadius:8,
        marginBottom:15,
        textAlign:'center',
        fontWeight:'bold'
    }
});