/* EDIT PRODUCT SCREEN:
    Allows the System Administrator or authorized Inventory Staff 
    to modify existing customer information in the Inventory Management System
*/
import {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import {Customer} from '../types/customer';
import {updateCustomer} from '../services/customerService';

/*Define the customer data and navigation callback received fromt the parent screen*/
interface EditCustomerScreenProps {
    customer: Customer;
    onGoBack: () => void;
}

/*Handle Customer editing and submission of updated information to the backend*/
export default function EditCustomerScreen({
    customer,
    onGoBack
}: EditCustomerScreenProps) {

    /*Form State: Initializes the form fields with existing
    customer information so the user can modify the values*/    
    const [custName, setCustName] = useState(customer.cust_name);
    const [phone, setPhone] = useState(customer.phone || '');
    const [email, setEmail] = useState(customer.email);
    const [address, setAddress] = useState(customer.address);

    //Stores the feedback messages after an update attempt
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    /*UPDATE CUSTOMER: Collects the modified form values and sends them 
        to the backend using the customer's xisting ID*/    
    async function handleUpdateCustomer() {
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const updatedCustomer = {
                cust_name: custName,
                phone: phone || null,
                email,
                address
            };

            await updateCustomer(customer.customer_id, updatedCustomer);

            //Display confirmation using updated customer name
            setSuccessMessage(`${customer.cust_name} information updated successfully`);

        } catch (error) {
            console.error('Customer update error:', error);
            setErrorMessage('Unable to update customer information');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Customer Information</Text>
            {successMessage !== '' && (
                <Text style={styles.successMessage}>
                    {successMessage}
                </Text>
            )}

            {errorMessage !== '' && (
                <Text style={styles.errorMessage}>
                    {errorMessage}
                </Text>
            )}

            <Text>Customer Name</Text>
            <TextInput
                style={styles.input}
                value={custName}
                onChangeText={setCustName}
                placeholder="Enter customer name"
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
                autoCapitalize="none"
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
                onPress={handleUpdateCustomer}
            >
                <Text style={styles.buttonText}>Update Customer</Text>
            </Pressable>

            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
                <Text>Back to Customer Information</Text>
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
    successMessage: {
        backgroundColor: '#D1FAE5',
        color: '#065F46',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        fontWeight: 'bold',
    },
    errorMessage: {
        backgroundColor: '#d4cdcd',
        color: '#610f0f',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        fontWeight: 'bold',
    },
});