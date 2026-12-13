/*
CUSTOMER MANAGEMENT SCREEN
*ALLOW System Administrator to view, manage, update and delete 
*Customer records in the Inventory Management System
*/
import {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, StyleSheet, Text, View, Pressable} from 'react-native';

import {getCustomers,deleteCustomer} from '../services/customerService';
import {Customer} from '../types/customer';

/*
    COMPONENT PROPS
    Defines the ionformation and functions that the 
    parent screen can pass to CustomerManagementScreen
*/
interface CustomerManagementScreenProps {
    onGoBack: () => void;
    onEditCustomer?: (customer: Customer) => void;
    editMode?: boolean;
    deleteMode?:boolean;
}

/*
    CUSTOMER MANAGEMENT COMPONENT
    Receives navigation and management permissions from its parent screen
*/
export default function CustomerManagementScreen({
    onGoBack,
    onEditCustomer,
    editMode = false,
    deleteMode = false
}: CustomerManagementScreenProps) {
    /*State Management: Maintains Customer records and interface while the screen is being used*/
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
    const [deleteMessage, setDeleteMessage] = useState('');

    /*Customer Data Retrieval: Fetches customer records from the 
    Flask backend when the component first loads*/
    useEffect(() => {
        async function loadCustomers() {
            try {
                const data = await getCustomers();

                setCustomers(data);
            }
            catch(err) {
                console.error('Customer loading error:', err);
                setError('Unable to load customers');
            }
            finally {
                setLoading(false);
            }
        }

        loadCustomers();

    }, []);

    /*CUSTOMER DELETION: Send a deletion request to the backend using customer's ID
    if successfull, the customer is removed from the displayed list
    */
    async function handleDeleteCustomer(customerId: string) {
        try {
            await deleteCustomer(customerId);
            //Update the customer without fetching the entire customer list again
            setCustomers(customers.filter(
                customer => customer.customer_id !== customerId
            ));

            setDeleteMessage('Customer deleted successfully');
        }
        catch(error) {
            console.error('Delete customer error:', error);
            setDeleteMessage('Unable to delete customer.');
        }
    }

    /*Loading and Error Handling
    Prevent the main customer Interface from 
    displaying before the customer retrieval process has completed
    */
    if (loading) {
        return <ActivityIndicator size="large" />;
    }

    if (error) {
        return <Text>{error}</Text>;
    }

    /*CUSTOMER MANAGEMENT USER INTERFACE:
        *Displays te customer list, customer details, and available managment
        actions based on the permissions received from the parent
    */
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Customers</Text>
            {/*Display deletion message after deletion attempt*/}
            {deleteMessage!== '' && (
                <Text style={{fontSize:17, fontWeight:'bold', marginBottom:10, color:'#ab9f9f' }}>
                    {deleteMessage}
                </Text>
            )}
            {/*Navigation back to the administration screen*/}
            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
                <Text style={styles.backButtonText}>
                    Back to Administration
                </Text>
            </Pressable>
            {/*Disply total number of customers currently loaded*/}
            <Text style={styles.totalCustomers}>
                Total Customers: {customers.length}
            </Text>
            {/*Display all retrieved customer records in a scrollable list.*/}
            <FlatList
                data={customers}
                keyExtractor={(item) => item.customer_id}

                renderItem={({item}) => (
                    //Basic Customer information
                    <View style={styles.customer}>

                        <Text style={styles.customerName}>
                            {item.cust_name}
                        </Text>

                        <Text>Email: {item.email}</Text>
                        {/*Expand or collapses the selected customer's additional information*/}
                        <Pressable
                            onPress={() => setSelectedCustomer(
                                selectedCustomer === item.customer_id
                                    ? null
                                    : item.customer_id
                            )}
                        >
                            <Text style={styles.detailsButton}>
                                {selectedCustomer === item.customer_id
                                    ? 'Hide Details'
                                    : 'View Details'}
                            </Text>
                        </Pressable>
                        {/*Additional Customer Information*/}
                        {selectedCustomer === item.customer_id && (
                            <View>
                                <Text>Customer ID: {item.customer_id}</Text>
                                <Text>Phone: {item.phone || 'Not provided'}</Text>
                                <Text>Address: {item.address}</Text>
                            </View>
                        )}
                        {/*Opens the customer editing workflow when edit mode is enabled*/}
                        {editMode && onEditCustomer && (
                            <Pressable
                                onPress={() => onEditCustomer(item)}
                            >
                                <Text style={styles.detailsButton}>
                                    Update Customer
                                </Text>
                            </Pressable>
                        )}
                        {/*Allow the Customer deletion when delete mode is enabled*/}
                        {deleteMode&&(
                            <Pressable
                                onPress={()=> handleDeleteCustomer(item.customer_id)}
                            >
                                <Text style={styles.deleteButton}>Delete Customer</Text>
                            </Pressable>
                        )}

                    </View>
                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#176B45'
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#FFFFFF'
    },

    customer: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: 14,
        marginBottom: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#DDDDDD'
    },

    customerName: {
        fontSize: 17,
        fontWeight: 'bold'
    },

    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        marginTop: 10,
        marginBottom: 20,
        borderRadius: 6,
        alignSelf: 'flex-start'
    },

    backButtonText: {
        color: '#202820',
        fontSize: 15,
        fontWeight: '600'
    },

    totalCustomers: {
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#FFFFFF'
    },

    detailsButton: {
        color: '#176B45',
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 8
    },
    deleteButton:{
        color:'#9f0e0e',
        fontWeight:'bold',
        marginTop:10,
        marginBottom:8,
    },

});