import {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, StyleSheet, Text, View, Pressable} from 'react-native';

import {getSuppliers,deleteSupplier} from '../services/supplierService';
import {Supplier} from '../types/supplier';

//Supplier
interface SupplierManagementScreenProps {
    onGoBack: () => void;
    onEditSupplier?: (Supplier: Supplier) => void;
    editMode?: boolean;
    deleteMode?:boolean;
}

export default function SupplierManagementScreen({
    onGoBack,
    onEditSupplier,
    editMode = false,
    deleteMode = false
}: SupplierManagementScreenProps) {

    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
    const [deleteMessage, setDeleteMessage] = useState('');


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

    async function handleDeleteSupplier(supplierId: string) {

        try {
            await deleteSupplier(supplierId);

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



    if (loading) {
        return <ActivityIndicator size="large" />;
    }

    if (error) {
        return <Text>{error}</Text>;
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Suppliers</Text>

            {deleteMessage!== '' && (
                <Text style={{fontSize:17, fontWeight:'bold', marginBottom:10, color:'#ab9f9f' }}>
                    {deleteMessage}
                </Text>
            )}

            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
                <Text style={styles.backButtonText}>
                    Back to Administration
                </Text>
            </Pressable>

            <Text style={styles.totalSuppliers}>
                Total Suppliers: {suppliers.length}
            </Text>

            <FlatList
                data={suppliers}
                keyExtractor={(item) => item.supplier_id}

                renderItem={({item}) => (
                    <View style={styles.Supplier}>

                        <Text style={styles.SupplierName}>
                            {item.supp_name}
                        </Text>

                        <Text>Email: {item.email}</Text>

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

                        {selectedSupplier === item.supplier_id && (
                            <View>
                                <Text>Supplier ID: {item.supplier_id}</Text>
                                <Text>Phone: {item.phone || 'Not provided'}</Text>
                                <Text>Address: {item.address}</Text>
                            </View>
                        )}

                        {editMode && onEditSupplier && (
                            <Pressable
                                onPress={() => onEditSupplier(item)}
                            >
                                <Text style={styles.detailsButton}>
                                    Update Supplier
                                </Text>
                            </Pressable>
                        )}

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