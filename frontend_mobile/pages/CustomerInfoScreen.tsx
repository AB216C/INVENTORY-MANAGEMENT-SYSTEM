/**
 * Customer Information Screen:
 * Allows customers to retrieve their registered information
 * using their email address and navigate to the customer
 * information editing screen.
 */

import {View, Text, Pressable, StyleSheet, TextInput} from 'react-native';
import {useState} from 'react';
import {getCustomers} from '../services/customerService';
import {Customer} from '../types/customer';
import EditCustomerScreen from'./EditCustomerScreen';


//Define the navigation callback required by this screen
interface CustomerInfoScreenProps {
    onGoBack: () => void;
}


export default function CustomerInfoScreen({
    onGoBack
}: CustomerInfoScreenProps) {

    // Customer Information State Variables
    //Store the search mail, retrieved customer, feedback messages, and current editing mode
    const [email, setEmail] = useState('');
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [editMode, setEditMode] = useState(false);


    //Display the editing screen when a customer is selected for editing
    if(editMode&&customer){
        return (
            <EditCustomerScreen
                customer={customer}
                onGoBack={()=>setEditMode(false)}

            />
        )
    }

    // Search Customer Using Email
    //Retrieve the customer records and locate the customer 
    // using the email address entered in the search field
    async function handleSearchCustomer() {
        setSuccessMessage('');
        setErrorMessage('');
        setCustomer(null);

        try {
            const customers = await getCustomers();

            const foundCustomer = customers.find(
                customer =>
                    customer.email.toLowerCase() === email.trim().toLowerCase()
            );

            if (foundCustomer) {
                setCustomer(foundCustomer);
                setSuccessMessage('Customer information retrieved successfully');
            } else {
                setErrorMessage('No customer found with this email address');
            }

        } catch (error) {
            console.error('Customer search error:', error);
            setErrorMessage('Unable to retrieve customer information');
        }
    }
    // Render the email search form, customer details, feedback messages,
    // and navigation controls.
    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Customer Information</Text>

            {/* Customer Email Search */}
            <Text>Enter your registered email:</Text>

            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
            />

            {/* Search Button */}
            <Pressable
                style={styles.button}
                onPress={handleSearchCustomer}
            >
                <Text style={styles.buttonText}>Search Customer</Text>
            </Pressable>

            {/* Success Message */}
            {successMessage !== '' && (
                <Text style={styles.successMessage}>
                    {successMessage}
                </Text>
            )}

            {/* Error Message */}
            {errorMessage !== '' && (
                <Text style={styles.errorMessage}>
                    {errorMessage}
                </Text>
            )}

            {/* Display Customer Information */}
            {customer && (
                <View style={styles.customerInfo}>
                    <Text>Customer Name: {customer.cust_name}</Text>
                    <Text>Phone Number: {customer.phone || 'Not provided'}</Text>
                    <Text>Email: {customer.email}</Text>
                    <Text>Address: {customer.address}</Text>
                    <Pressable
                        style={styles.button}
                        onPress={()=>setEditMode(true)}
                    >
                        <Text  style={styles.buttonText}>
                            Edit My Information
                        </Text>
                    </Pressable>
                </View>
            )}

            {/* Back Button */}
            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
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

    successMessage: {
        backgroundColor: '#D1FAE5',
        color: '#065F46',
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    errorMessage: {
        backgroundColor: '#d4cdcd',
        color: '#610f0f',
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    customerInfo: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 8,
        marginTop: 15,
        marginBottom: 15,
        gap: 10,
    },

    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginTop: 15,
    },
});