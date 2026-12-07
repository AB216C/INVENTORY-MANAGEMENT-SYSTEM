/**
 * Add Customer Screen
 * Provides a form for registering new customers by collecting
 * their personal and contact information and submitting it
 * to the backend through the customer service.
 */
import {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import {createCustomer} from '../services/customerService';

// Define the navigation callback required by this screen
interface AddCustomerScreenProps {
    onGoBack: () => void;
}

export default function AddCustomerScreen({onGoBack}: AddCustomerScreenProps) {
    //Customer Form state
    // Store the values entered into the customer registration form
    const [custName, setCustName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');

    //Form feedback State
    //Store success and error messages returned during registration
    const [successMessage,setSuccessMessage]=useState('');
    const [errorMessage, setErrorMessage]=useState('');

    //Customer Registration Handler
    //Collect the form data and submit the new customer to the backend
    async function handleRegisterCustomer(){

        try {
            const newCustomer={
                cust_name:custName,
                phone:phone || null,
                email,
                address
            };
        await createCustomer(newCustomer);

        //Display confirmation after successful registration
        setSuccessMessage('Customer registered successfully');

        }catch(error){
            console.error('Customer registration error:',error);
            setErrorMessage('Unable to register customer');
        }

    }

    //Customer Registration form
    //Render input fields, registration feedback, and navigation controls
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
            {/*Customer Information Inputs*/}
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
            {/*Submit Customer Registration form*/}
            <Pressable 
                style={styles.button}
                onPress={handleRegisterCustomer}
                >
                <Text style={styles.buttonText}>Register Customer</Text>

            </Pressable>
            {/*Return Customer Management screen*/}
            <Pressable style={styles.backButton} onPress={onGoBack}>
                <Text>Back to Customers</Text>
            </Pressable>
        </View>
    );
}

//Screen Styling: Layouts, color, spacing, and appearance of the form elmeents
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