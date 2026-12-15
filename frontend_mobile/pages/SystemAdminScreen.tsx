import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
//PRODUCT IMPORTS
import ProductScreen from './ProductScreen';
import AddProductScreen from './AddProductScreen';
import EditProductScreen from './EditProductScreen';
import {Product} from '../types/product';
//CUSTOMER IMPORTS
import CustomerManagementScreen from './CustomerManagementScreen';
import AddCustomerScreen from './AddCustomerScreen';
import EditCustomerScreen from './EditCustomerScreen';
import {Customer} from '../types/customer';

//SUPPLIER IMPORTS
import SupplierManagementScreen from './SupplierManagementScreen';
import AddSupplierScreen from './AddSupplierScreen';
import EditSupplierScreen from './EditSupplierScreen';
import {Supplier} from '../types/supplier';

//SALE IMPORTS
import SalesScreen from './SalesScreen';
import PurchaseScreen from './PurchaseScreen';

//RECEIVING IMPORTS
import ProductReceivingScreen from './ProductReceivingScreen';
import ReceivedGoodsScreen from './ReceivedGoodsScreen';
interface SystemAdminScreenProps {
    onGoHome: () => void;
}

type SystemAdminSection =
    | 'home'
    | 'products'
    | 'customers'
    | 'suppliers'
    | 'inventory'
    | 'sales'
    | 'receivings'
    | 'viewProducts';

export default function SystemAdminScreen({ onGoHome }: SystemAdminScreenProps) {

    const [activeSection, setActiveSection] = useState<SystemAdminSection>('home');
    const [message, setMessage] = useState('');

    // Product CRUD State Variables
    const [showProducts, setShowProducts] = useState(false);
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [editMode, setEditMode] = useState(false);
    const [deleteMode, setDeleteMode] = useState(false);
      // Customer CRUD State Variables
    const [showCustomers, setShowCustomers] = useState(false);
    const [showAddCustomer, setShowAddCustomer] = useState(false);
    const [selectedCustomer, setSelectedCustomer]=useState<Customer | null>(null);

    // Supplier CRUD State variables
    const [showSuppliers, setShowSuppliers] = useState(false);
    const [showAddSupplier, setShowAddSupplier] = useState(false);
    const [selectedSupplier, setSelectedSupplier]=useState<Supplier | null>(null);

     // Sales CRUD State Variables
    const [showSales, setShowSales] = useState(false);

    //Purchase State Variables
    const [showPurchase, setShowPurchase] = useState(false);
    const [purchaseProduct, setPurchaseProduct] = useState<Product | null>(null);

    //Receiving State variables
    const [showProductReceiving, setShowProductReceiving] = useState(false);
    const [showReceivedGoods, setShowReceivedGoods] = useState(false);



    // Edit Product Navigation
    if (selectedProduct) {
        return (
            <EditProductScreen
                product={selectedProduct}
                onGoBack={() => setSelectedProduct(null)}
            />
        );
    }

    // View, Update and Delete Product Navigation
    if (showProducts) {
        return (
            <ProductScreen
                onGoBack={() => {
                    setShowProducts(false);
                    setEditMode(false);
                    setDeleteMode(false);
                }}
                viewMode="SystemAdmin"
                editMode={editMode}
                deleteMode={deleteMode}
                onEditProduct={(product) => {
                    setSelectedProduct(product);
                    setShowProducts(false);
                }}
                onBuyProduct={(product)=>{
                    setPurchaseProduct(product);
                    setShowProducts(false);
                    setShowPurchase(true);
                }}
            />
        );
    }

    // Add Product Navigation
    if (showAddProduct) {
        return (
            <AddProductScreen
                onGoBack={() => setShowAddProduct(false)}
            />
        );
    }

    // Customer Management Navigation
    if (showCustomers) {
        return (
            <CustomerManagementScreen
                onGoBack={() => setShowCustomers(false)}
                editMode={editMode}
                deleteMode={deleteMode}
                onEditCustomer={(customer) => {
                    setSelectedCustomer(customer);
                    setShowCustomers(false);
                }}
            />
        );
    }

    //Add Customer Navigation
    if(showAddCustomer)
        {
            return (
                <AddCustomerScreen
                    onGoBack={()=>setShowAddCustomer(false)}
                />
            )
        }

    // Edit Customer Navigation
    if (selectedCustomer) {
        return (
            <EditCustomerScreen
                customer={selectedCustomer}
                onGoBack={() => setSelectedCustomer(null)}
            />
        );
    }

     // Supplier Management Navigation
    if (showSuppliers) {
        return (
            <SupplierManagementScreen
                onGoBack={() => setShowSuppliers(false)}
                editMode={editMode}
                deleteMode={deleteMode}
                onEditSupplier={(supplier) => {
                    setSelectedSupplier(supplier);
                    setShowSuppliers(false);
                }}
            />
        );
    }

    //Add Supplier Navigation
    if(showAddSupplier)
        {
            return (
                <AddSupplierScreen
                    onGoBack={()=>setShowAddSupplier(false)}
                />
            )
        }

    // Edit Supplier Navigation
    if (selectedSupplier) {
        return (
            <EditSupplierScreen
                supplier={selectedSupplier}
                onGoBack={() => setSelectedSupplier(null)}
            />
        );
    }

    //Sales Management Navigation
    if(showSales){
        return(
            <SalesScreen
                onGoBack={()=>setShowSales(false)}
            />

        );
    }

    //Purchase Product Navigation
    if(showPurchase&&purchaseProduct)
        {
            return(
                <PurchaseScreen
                    product={purchaseProduct}
                    onGoBack={()=>{
                        setShowPurchase(false);
                        setPurchaseProduct(null);
                        setShowProducts(true);
                    }}
                />
            )
        }

        //Receiving Management Navigation
        if(showProductReceiving&&selectedProduct){
            return(
                <ProductReceivingScreen
                    product={selectedProduct}
                    onGoBack={()=>setShowProductReceiving(false)}
                />
            );
        }

        //ReceivedGoods Management Navigation
        if(showReceivedGoods){
            return(
                <ReceivedGoodsScreen
                    onGoBack={()=>{
                        setShowReceivedGoods(false);
                    }}

                />
            );
        }

    const showComingSoon = (feature: string) => {
        setMessage(`${feature} functionality is coming soon.`);
    };

    const renderButton = (label: string, onPress: () => void) => (
        <Pressable
            style={styles.button}
            onPress={() => {
                setMessage('');
                onPress();
            }}
        >
            <Text style={styles.textButton}>{label}</Text>
        </Pressable>
    );

    // Display actual product listing and allow adminstrators to purchase products
    if (activeSection === 'viewProducts') {
        return (
            <ProductScreen
                onGoBack={() => setActiveSection('products')}
                onBuyProduct={(product)=>{
                    setPurchaseProduct(product);
                    setActiveSection('products');
                    setShowPurchase(true);
                }}
            />
        );
    }

    // Management submenu
    if (activeSection !== 'home') {

        const sectionTitles: Record<string, string> = {
            products: 'Manage Products',
            customers: 'Manage Customers',
            suppliers: 'Manage Suppliers',
            inventory: 'Manage Inventory',
            sales: 'Manage Sales',
            receivings: 'Manage Receivings'
        };

        return (
            <View style={styles.container}>

                <Text style={styles.title}>
                    {sectionTitles[activeSection]}
                </Text>

                <Pressable
                    style={styles.backButton}
                    onPress={() => {
                        setMessage('');
                        setActiveSection('home');
                    }}
                >
                    <Text style={styles.backText}>
                        Back to Administration
                    </Text>
                </Pressable>
                {activeSection === 'products' && (
                    <>
                        {/* View Products */}
                        {renderButton('View Products', () => {
                            setEditMode(false);
                            setDeleteMode(false);
                            setShowProducts(true);
                        })}

                        {/* Add Product */}
                        {renderButton('Add Product', () => {
                            setShowAddProduct(true);
                        })}

                        {/* Update Product */}
                        {renderButton('Update Product', () => {
                            setEditMode(true);
                            setDeleteMode(false);
                            setShowProducts(true);
                        })}

                        {/* Delete Product */}
                        {renderButton('Delete Product', () => {
                            setEditMode(false);
                            setDeleteMode(true);
                            setShowProducts(true);
                        })}
                    </>
                )}

                {activeSection === 'customers' && (
                    <>
                        {renderButton('View Customers', () =>{
                            setEditMode(false);
                            setDeleteMode(false);
                            setShowCustomers(true);
                        })}

                        {renderButton('Register Customer', () => {
                            setEditMode(true);
                            setDeleteMode(false);
                            setShowAddCustomer(true)
                        })}

                        {renderButton('Update Customer', () => {
                            setEditMode(true);
                            setDeleteMode(false);
                            setShowCustomers(true);
                        })}

                        {renderButton('Delete Customer', () => {
                            setEditMode(false);
                            setDeleteMode(true);
                            setShowCustomers(true);
                        })}
                    </>
                )}

                {activeSection === 'suppliers' && (
                    <>
                        {renderButton('View Suppliers', () =>{
                            setEditMode(false);
                            setDeleteMode(false);
                            setShowSuppliers(true);
                        })}

                        {renderButton('Register Supplier', () => {
                            setEditMode(true);
                            setDeleteMode(false);
                            setShowAddSupplier(true)
                        })}

                        {renderButton('Update Supplier', () => {
                            setEditMode(true);
                            setDeleteMode(false);
                            setShowSuppliers(true);
                        })}

                        {renderButton('Delete Supplier', () => {
                            setEditMode(false);
                            setDeleteMode(true);
                            setShowSuppliers(true);
                        })}
                    </>
                )}

                {activeSection === 'inventory' && (
                    <>
                        {renderButton('View Inventory', () =>
                            showComingSoon('View Inventory')
                        )}

                        {renderButton('Update Stock', () =>
                            showComingSoon('Update Stock')
                        )}

                        {renderButton('Stock Movements', () =>
                            showComingSoon('Stock Movements')
                        )}
                    </>
                )}

                {/*Sale Management Options*/}

                {activeSection === 'sales' && (
                    <>
                        {renderButton('View Sales', ()=>{
                            setShowSales(true);
                        })}
                    </>
                )}

                {/*Receiving Management Options*/}

                {activeSection === 'receivings' && (
                    <>
                        {renderButton('View Products Received', ()=>{
                            setShowReceivedGoods(true);
                        })}
                    </>
                )}



                {/* Inline feedback message */}
                {message !== '' && (
                    <View style={styles.messageContainer}>
                        <Text style={styles.messageText}>
                            {message}
                        </Text>
                    </View>
                )}

            </View>
        );
    }

    {/*Main System Administration screen*/} 
    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                System Administration
            </Text>

            <Pressable
                style={styles.backButton}
                onPress={onGoHome}
            >
                <Text style={styles.backText}>
                    Back to IMS Dashboard
                </Text>
            </Pressable>

            <Text style={styles.subtitle}>
                Administration Modules
            </Text>

            {renderButton('Manage Products', () =>
                setActiveSection('products')
            )}

            {renderButton('Manage Customers', () =>
                setActiveSection('customers')
            )}

            {renderButton('Manage Suppliers', () =>
                setActiveSection('suppliers')
            )}

            {renderButton('Manage Inventory', () =>
                setActiveSection('inventory')
            )}

            {/*Navigate to Sales Management*/}
            {renderButton('Manage Sales', ()=>

                setActiveSection('sales')
            )}
            {/*Navigate to Receiving Management*/}
            {renderButton('Manage Receivings', ()=>

                setActiveSection('receivings')
            )}
        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#F0F5F1'
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#176B45',
        marginBottom: 15
    },

    subtitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12,
        color: '#333333'
    },

    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        marginBottom: 20,
        alignSelf: 'flex-start',
        borderRadius: 6
    },

    backText: {
        color: '#222222',
        fontWeight: '600'
    },

    button: {
        backgroundColor: '#176B45',
        padding: 16,
        marginBottom: 12,
        borderRadius: 8
    },

    textButton: {
        color: '#FFFFFF',
        fontWeight: '600',
        textAlign: 'center',
        fontSize: 15
    },

    messageContainer: {
        backgroundColor: '#E3F2E8',
        borderLeftWidth: 4,
        borderLeftColor: '#176B45',
        padding: 14,
        marginTop: 10,
        borderRadius: 6
    },

    messageText: {
        color: '#176B45',
        fontWeight: '600',
        fontSize: 14
    }

});