/*
SUPPLIER MANAGEMENT SCREEN
*ALLOW System Administrator to view, manage, update and delete 
*Supplier records in the Inventory Management System
*/

import {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, StyleSheet, Text, View, Pressable} from 'react-native';

import {getSuppliers,deleteSupplier} from '../services/supplierService';
import {Supplier} from '../types/supplier';

/*
    COMPONENT PROPS
    Defines the ionformation and functions that the 
    parent screen can pass to SupplierManagementScreen
*/
interface SupplierManagementScreenProps {
    onGoBack: () => void;
    onEditSupplier?: (Supplier: Supplier) => void;
    editMode?: boolean;
    deleteMode?:boolean;
}

/*
    SUPPLIER MANAGEMENT COMPONENT
    Receives navigation and management permissions from its parent screen
*/
export default function SupplierManagementScreen({
    onGoBack,
    onEditSupplier,
    editMode = false,
    deleteMode = false
}: SupplierManagementScreenProps) {
    /*State Management: Maintains Customer records and interface while the screen is being used*/
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
    const [deleteMessage, setDeleteMessage] = useState('');

    /*Supplier Data Retrieval: Fetches supplier records from the 
    Flask backend when the component first loads*/
    useEffect(() => {
        async function loadSuppliers() {
            try {
                const data = await getSuppliers();

                setSuppliers(data);
            }
            catch(err) {
                console.error('Supplier loading error:', err);
                setError('Unable to load Suppliers');
            }
            finally {
                setLoading(false);
            }
        }

        loadSuppliers();

    }, []);

    /*Supplier DELETION: Send a deletion request to the backend using supplier's ID
    if successfull, the supplier is removed from the displayed list
    */
    async function handleDeleteSupplier(supplierId: string) {

        try {
            await deleteSupplier(supplierId);
            //Update the supplier without fetching the entire supplier list again
            setSuppliers(suppliers.filter(
                supplier => supplier.supplier_id !== supplierId
            ));

            setDeleteMessage('Supplier deleted successfully');
        }
        catch(error) {
            console.error('Delete Supplier error:', error);
            setDeleteMessage('Unable to delete Supplier.');
        }
    }

    /*Loading and Error Handling
    Prevent the main supplier Interface from 
    displaying before the supplier retrieval process has completed
    */

    if (loading) {
        return <ActivityIndicator size="large" />;
    }

    if (error) {
        return <Text>{error}</Text>;
    }
    /*SUPPLIER MANAGEMENT USER INTERFACE:
        *Displays the supplier list, supplier details, and available managment
        actions based on the permissions received from the parent
    */
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Suppliers</Text>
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
            {/*Disply total number of suppliers currently loaded*/}
            <Text style={styles.totalSuppliers}>
                Total Suppliers: {suppliers.length}
            </Text>

            {/*Display all retrieved supplier records in a scrollable list.*/}
            <FlatList
                data={suppliers}
                keyExtractor={(item) => item.supplier_id}
                //BASIC SUPPLIER INFORMATION
                renderItem={({item}) => (
                    <View style={styles.Supplier}>
                        <Text style={styles.SupplierName}>
                            {item.supp_name}
                        </Text>

                        <Text>Email: {item.email}</Text>

                        {/*Expand or collapses the selected customer's additional information*/}
                        <Pressable
                            onPress={() => setSelectedSupplier(
                                selectedSupplier === item.supplier_id
                                    ? null
                                    : item.supplier_id
                            )}
                        >
                            <Text style={styles.detailsButton}>
                                {selectedSupplier === item.supplier_id
                                    ? 'Hide Details'
                                    : 'View Details'}
                            </Text>
                        </Pressable>

                        {/*Additional Supplier Information*/}
                        {selectedSupplier === item.supplier_id && (
                            <View>
                                <Text>Supplier ID: {item.supplier_id}</Text>
                                <Text>Phone: {item.phone || 'Not provided'}</Text>
                                <Text>Address: {item.address}</Text>
                            </View>
                        )}

                        {/*Opens the supplier editing workflow when edit mode is enabled*/}
                        {editMode && onEditSupplier && (
                            <Pressable
                                onPress={() => onEditSupplier(item)}
                            >
                                <Text style={styles.detailsButton}>
                                    Update Supplier
                                </Text>
                            </Pressable>
                        )}

                        {/*Allow the Supplier deletion when delete mode is enabled*/}
                        {deleteMode&&(
                            <Pressable
                                onPress={()=> handleDeleteSupplier(item.supplier_id)}
                            >
                                <Text style={styles.deleteButton}>Delete Supplier</Text>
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

    Supplier: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: 14,
        marginBottom: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#DDDDDD'
    },

    SupplierName: {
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

    totalSuppliers: {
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