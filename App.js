import { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Platform,
  FlatList,
} from 'react-native';

const LAPTOPS = [
  {
    id: '1',
    name: 'MacBook Air M3',
    category: 'Ultrabook',
    price: 1199,
    rating: 4.8,
    specs: '13.6" | 16GB RAM | 512GB SSD',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-midnight-select-202402?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1708367688034',
  },
  {
    id: '2',
    name: 'Dell XPS 15',
    category: 'Premium',
    price: 1699,
    rating: 4.7,
    specs: '15.6" | 16GB RAM | 1TB SSD',
    image: 'http://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/pdp/pdp-images/notebook-xps-15-9530-pdp-mod-hero-image.psd?qlt=95&fit=constrain,1&hei=400&wid=570&fmt=jpg',
  },
  {
    id: '3',
    name: 'ASUS ROG Zephyrus G14',
    category: 'Gaming',
    price: 1499,
    rating: 4.6,
    specs: '14" | 32GB RAM | RTX 4060',
    image: 'data:image/jpeg;base64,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BsD0dYQbB3R1hBtpecdYQNMbR1hA0vOOsIGl0dYQal3R1hBqT0dYQau9HWEGD8ZhBoWn4IQa6B+CEGQw/BCDpYbIGkEkDpcEHqYMWhAF5Yx/ragm44h52P8Afag9jwO4QtltTudpmx7i8G4IAzZfzBB6xAQEHk+HHBB+IBroqhtNIGGN3dITMx7L6QFg8Fpvy569SD85f8kWK3Np8PI5CXVLSR0aBt1oMd6PFuew7eVXZoHekxbnsO3lV2aB3pMW57Dt5Vdmgd6XFuew7eVXZoM96XFuew7eVXZoHemxfnsO3lV2aB3psX57Dt5Vdmgz3psW57Dt5Vdmgd6fF+ew7eVXZoHenxfncO3lV2aB3p8X53Dt5Vdmgd6fF+dw7eVXZoHenxfncO3lV2aB3p8X53Dd5Vdmgd6fF+ew7eVXZoHenxfnsO3lV2aB3p8X57Dd5Vdmgd6fF+dw3eVXZoHenxfnsN3lV2aB3p8X57Dd5Vdmgx3psX57Dd5Vdmgd6bF+ew3eVXZoNm/JPi/PYd+/VH/1oPd8CeBU1C5slRUxzljXCOOGB0TWudk4lznkuy8zfSg9qgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIP/9k=',
  },
  {
    id: '4',
    name: 'HP Pavilion 14',
    category: 'Budget',
    price: 699,
    rating: 4.3,
    specs: '14" | 8GB RAM | 512GB SSD',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZYoCAnWbKZYD135RQfVJEYgdXjXGjMWV3FQ&s',
  },
  {
    id: '5',
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'Business',
    price: 1399,
    rating: 4.7,
    specs: '14" | 16GB RAM | 512GB SSD',
    image: 'data:image/jpeg;base64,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',
  },
  {
    id: '6',
    name: 'Acer Nitro 5',
    category: 'Gaming',
    price: 999,
    rating: 4.4,
    specs: '15.6" | 16GB RAM | RTX 3050',
    image: 'https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/22227494/nitro52021.jpg?quality=90&strip=all&crop=0%2C0%2C100%2C100&w=2400',
  },
];

  const PHONES = [
  {
    id: 'p1',
    name: 'iPhone 15 Pro',
    category: 'Flagship Phone',
    price: 1099,
    rating: 4.8,
    specs: '6.1" | A17 Pro | 256GB',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS767J2fssf2E4mTpgFZPxNd9IALKn8hK7HAg&s',
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24',
    category: 'Flagship Phone',
    price: 999,
    rating: 4.7,
    specs: '6.2" | 12GB RAM | 256GB',
    image: 'https://www.gta.net/hubfs/consumer/products/samsung-galaxy-24-ultra-color/samsung-galaxy-24-ultra-Titanium%20Gray.png',
  },
  {
    id: 'p3',
    name: 'Google Pixel 8a',
    category: 'Midrange Phone',
    price: 549,
    rating: 4.5,
    specs: '6.1" | Tensor G3 | 128GB',
    image: 'https://m.media-amazon.com/images/I/71n1Bn04lJL._AC_UF894,1000_QL80_.jpg',
  },
];
const EARBUDS = [
  {
    id: 'e1',
    name: 'AirPods Pro (2nd Gen)',
    category: 'Earbuds',
    price: 249,
    rating: 4.7,
    specs: 'ANC | USB-C | MagSafe Case',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=1660803972361',
  },
  {
    id: 'e2',
    name: 'Samsung Galaxy Buds2 Pro',
    category: 'Earbuds',
    price: 189,
    rating: 4.6,
    specs: '24-bit Audio | ANC | Bluetooth 5.3',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ1zRy8xlm_mku7-UqvSFcVF8J7l3ShMnnSw&s',
  },
  {
    id: 'e3',
    name: 'Sony WF-1000XM5',
    category: 'Earbuds',
    price: 299,
    rating: 4.8,
    specs: 'Hi-Res Audio | ANC | Multipoint',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXMYugSOcwVcN2rKcPgYIPD-3SX_vjYO1l0A&s',
  },
];

const ALL_PRODUCTS = [...LAPTOPS, ...PHONES, ...EARBUDS];

const getCategories = (items) => ['All', ...new Set(items.map((item) => item.category))];
const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $900', min: 0, max: 899 },
  { label: '$900 - $1300', min: 900, max: 1300 },
  { label: '$1301 - $1600', min: 1301, max: 1600 },
  { label: '$1600+', min: 1601, max: Infinity },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePriceRange, setActivePriceRange] = useState(PRICE_RANGES[0]);
  const [cart, setCart] = useState({});
  const [expandedProductId, setExpandedProductId] = useState(null);
  const [checkoutProductId, setCheckoutProductId] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    surname: '',
    creditCard: '',
  });
  const [orderMessage, setOrderMessage] = useState('');
  const [activePage, setActivePage] = useState('home');
  const [authMode, setAuthMode] = useState(null);
  const [authInfo, setAuthInfo] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
  });
  const [authMessage, setAuthMessage] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const catalogItems = useMemo(() => {
    if (activePage === 'all') return LAPTOPS;
    if (activePage === 'phones') return PHONES;
    if (activePage === 'earbuds') return EARBUDS;
    if (activePage === 'shop') return ALL_PRODUCTS;
    return [];
  }, [activePage]);

  const activeCategories = useMemo(() => getCategories(catalogItems), [catalogItems]);

  useEffect(() => {
    if (!activeCategories.includes(activeCategory)) {
      setActiveCategory('All');
    }
  }, [activeCategories, activeCategory]);

  const filteredProducts = useMemo(() => {
    return catalogItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(search.trim().toLowerCase());
      const matchesPrice = item.price >= activePriceRange.min && item.price <= activePriceRange.max;

      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [catalogItems, activeCategory, activePriceRange, search]);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((total, qty) => total + qty, 0),
    [cart]
  );

  const cartTotal = useMemo(() => {
    return ALL_PRODUCTS.reduce((sum, item) => {
      const qty = cart[item.id] || 0;
      return sum + qty * item.price;
    }, 0);
  }, [cart]);

  const cartItems = useMemo(() => {
    return ALL_PRODUCTS.filter((item) => cart[item.id]).map((item) => ({
      ...item,
      qty: cart[item.id],
      lineTotal: cart[item.id] * item.price,
    }));
  }, [cart]);

  const addToCart = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const toggleProductDetails = (id) => {
    setExpandedProductId((prev) => (prev === id ? null : id));
  };

  const openCheckout = (id) => {
    setCheckoutProductId(id);
    setOrderMessage('');
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthMessage('');
  };

  const submitAuth = () => {
    const { name, surname, email, password } = authInfo;
    if (!email.trim() || !password.trim()) {
      setAuthMessage('Please enter your email and password.');
      return;
    }

    if (authMode === 'signup' && (!name.trim() || !surname.trim())) {
      setAuthMessage('Please enter your name and surname for sign up.');
      return;
    }

    const actionText = authMode === 'signup' ? 'account created' : 'logged in';
    const displayName = authMode === 'signup' ? ` ${name.trim()} ${surname.trim()}` : '';
    setAuthMessage(`Success!${displayName} you are now ${actionText}.`);
    setAuthInfo({ name: '', surname: '', email: '', password: '' });
    setAuthMode(null);
  };

  const proceedCartCheckout = () => {
    if (cartItems.length === 0) {
      setOrderMessage('Your cart is empty. Add items before checkout.');
      return;
    }

    const firstItem = cartItems[0];
    if (LAPTOPS.some((item) => item.id === firstItem.id)) {
      setActivePage('all');
    } else if (PHONES.some((item) => item.id === firstItem.id)) {
      setActivePage('phones');
    } else if (EARBUDS.some((item) => item.id === firstItem.id)) {
      setActivePage('earbuds');
    }
    setExpandedProductId(firstItem.id);
    setCheckoutProductId(firstItem.id);
    setOrderMessage('Complete checkout details for your cart item.');
    setIsCartOpen(false);
  };

  const submitCheckout = () => {
    const { name, surname, creditCard } = customerInfo;
    if (!name.trim() || !surname.trim() || !creditCard.trim()) {
      setOrderMessage('Please fill in name, surname, and credit card.');
      return;
    }

    const product = ALL_PRODUCTS.find((item) => item.id === checkoutProductId);
    setOrderMessage(
      `Thanks ${name.trim()} ${surname.trim()}! Your order for ${product?.name ?? 'this product'} was received.`
    );
    setCustomerInfo({ name: '', surname: '', creditCard: '' });
    setCheckoutProductId(null);
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      key={item.id}
      style={styles.gridCard}
      activeOpacity={0.92}
      onPress={() => toggleProductDetails(item.id)}
    >
      <View style={styles.gridCardImageWrap}>
        <Image 
          source={{ uri: item.image }} 
          style={styles.gridCardImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.gridCardContent}>
        <View style={styles.gridCardTop}>
          <Text style={styles.gridCardTitle} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.gridRating}>⭐ {item.rating}</Text>
        </View>

        <Text style={styles.gridCardCategory}>{item.category}</Text>
        <Text style={styles.gridPrice}>${item.price}</Text>

        <View style={styles.gridCardActions}>
          <TouchableOpacity
            onPress={(event) => {
              event.stopPropagation();
              addToCart(item.id);
            }}
            style={styles.gridBuyButton}
          >
            <Text style={styles.gridBuyButtonText}>Add to Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={(event) => {
              event.stopPropagation();
              openCheckout(item.id);
            }}
            style={styles.gridQuickBuyButton}
          >
            <Text style={styles.gridQuickBuyButtonText}>Buy</Text>
          </TouchableOpacity>
        </View>

        {expandedProductId === item.id && (
          <View style={styles.gridSpecsPanel}>
            <Text style={styles.gridSpecs}>{item.specs}</Text>
          </View>
        )}

        {checkoutProductId === item.id && (
          <View style={styles.gridCheckoutForm}>
            <Text style={styles.gridCheckoutTitle}>Complete Purchase</Text>

            <TextInput
              value={customerInfo.name}
              onChangeText={(value) =>
                setCustomerInfo((prev) => ({ ...prev, name: value }))
              }
              placeholder="Name"
              placeholderTextColor="#6b7280"
              style={styles.gridCheckoutInput}
            />

            <TextInput
              value={customerInfo.surname}
              onChangeText={(value) =>
                setCustomerInfo((prev) => ({ ...prev, surname: value }))
              }
              placeholder="Surname"
              placeholderTextColor="#6b7280"
              style={styles.gridCheckoutInput}
            />

            <TextInput
              value={customerInfo.creditCard}
              onChangeText={(value) =>
                setCustomerInfo((prev) => ({ ...prev, creditCard: value }))
              }
              placeholder="Credit Card"
              placeholderTextColor="#6b7280"
              keyboardType="number-pad"
              style={styles.gridCheckoutInput}
            />

            <View style={styles.gridCheckoutActions}>
              <TouchableOpacity
                onPress={(event) => {
                  event.stopPropagation();
                  submitCheckout();
                }}
                style={styles.gridCheckoutButton}
              >
                <Text style={styles.gridCheckoutButtonText}>Submit Order</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={(event) => {
                  event.stopPropagation();
                  setCheckoutProductId(null);
                }}
                style={styles.gridCancelButton}
              >
                <Text style={styles.gridCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderPageContent = () => {
    let title = '';
    let subtitle = '';
    let backgroundImage = '';

    switch(activePage) {
      case 'shop':
        title = 'All Products';
        subtitle = 'Browse everything in our store';
        backgroundImage = 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200';
        break;
      case 'all':
        title = 'Laptops';
        subtitle = 'Find your perfect laptop';
        backgroundImage = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200';
        break;
      case 'phones':
        title = 'Phones';
        subtitle = 'Latest smartphones';
        backgroundImage = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200';
        break;
      case 'earbuds':
        title = 'Earbuds';
        subtitle = 'Wireless audio devices';
        backgroundImage = 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1200';
        break;
      default:
        return null;
    }

    return (
      <View style={styles.pageContainer}>
        <View style={styles.pageHeader}>
          <Image source={{ uri: backgroundImage }} style={styles.pageHeaderImage} />
          <View style={styles.pageHeaderOverlay}>
            <Text style={styles.pageTitle}>{title}</Text>
            <Text style={styles.pageSubtitle}>{subtitle}</Text>
            <Text style={styles.pageCount}>{filteredProducts.length} items</Text>
          </View>
        </View>

        <View style={styles.filterSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {activeCategories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => setActiveCategory(category)}
                  style={[styles.chip, isActive && styles.chipActive]}
                >
                  <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.filterSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {PRICE_RANGES.map((range) => {
              const isActive = activePriceRange.label === range.label;
              return (
                <TouchableOpacity
                  key={range.label}
                  onPress={() => setActivePriceRange(range)}
                  style={[styles.chip, isActive && styles.chipActive]}
                >
                  <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                    {range.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.searchWrap}>
          <TextInput
            placeholder={`Search ${title.toLowerCase()}...`}
            placeholderTextColor="#6b7280"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No products found for this filter.</Text>
          }
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.headerWrap}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>LoniK</Text>
            <Text style={styles.subtitle}>Tech Store</Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.cartBadge} onPress={() => setIsCartOpen((prev) => !prev)}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </TouchableOpacity>

            <View style={styles.authRow}>
              <TouchableOpacity style={styles.authButton} onPress={() => openAuth('login')}>
                <Text style={styles.authButtonText}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.authButton, styles.authButtonPrimary]}
                onPress={() => openAuth('signup')}
              >
                <Text style={[styles.authButtonText, styles.authButtonPrimaryText]}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Cart Panel */}
      {isCartOpen && (
        <View style={styles.cartPanelWrap}>
          <View style={styles.cartPanel}>
            <Text style={styles.cartPanelTitle}>Your Cart</Text>

            {cartItems.length === 0 ? (
              <Text style={styles.cartEmptyText}>No products in cart yet.</Text>
            ) : (
              cartItems.map((item) => (
                <View key={item.id} style={styles.cartItemRow}>
                  <View style={styles.cartItemInfo}>
                    <Text style={styles.cartItemName}>{item.name}</Text>
                    <Text style={styles.cartItemMeta}>Qty: {item.qty}</Text>
                  </View>
                  <Text style={styles.cartItemPrice}>${item.lineTotal}</Text>
                </View>
              ))
            )}

            <View style={styles.cartPanelFooter}>
              <Text style={styles.cartPanelTotal}>Total: ${cartTotal}</Text>
              <TouchableOpacity style={styles.proceedButton} onPress={proceedCartCheckout}>
                <Text style={styles.proceedButtonText}>Proceed to Checkout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Auth Panel */}
      {authMode && (
        <View style={styles.authPanelWrap}>
          <View style={styles.authPanel}>
            <Text style={styles.authPanelTitle}>
              {authMode === 'signup' ? 'Create Account' : 'Log In'}
            </Text>

            {authMode === 'signup' && (
              <>
                <TextInput
                  value={authInfo.name}
                  onChangeText={(value) => setAuthInfo((prev) => ({ ...prev, name: value }))}
                  placeholder="Name"
                  placeholderTextColor="#6b7280"
                  style={styles.authInput}
                />

                <TextInput
                  value={authInfo.surname}
                  onChangeText={(value) => setAuthInfo((prev) => ({ ...prev, surname: value }))}
                  placeholder="Surname"
                  placeholderTextColor="#6b7280"
                  style={styles.authInput}
                />
              </>
            )}

            <TextInput
              value={authInfo.email}
              onChangeText={(value) => setAuthInfo((prev) => ({ ...prev, email: value }))}
              placeholder="Email"
              placeholderTextColor="#6b7280"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.authInput}
            />

            <TextInput
              value={authInfo.password}
              onChangeText={(value) => setAuthInfo((prev) => ({ ...prev, password: value }))}
              placeholder="Password"
              placeholderTextColor="#6b7280"
              secureTextEntry
              style={styles.authInput}
            />

            <View style={styles.authPanelActions}>
              <TouchableOpacity onPress={submitAuth} style={styles.authSubmitButton}>
                <Text style={styles.authSubmitButtonText}>
                  {authMode === 'signup' ? 'Sign Up' : 'Log In'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setAuthMode(null)} style={styles.authCancelButton}>
                <Text style={styles.authCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Page Tabs */}
      <View style={styles.pageTabsWrap}>
        <View style={styles.pageTabs}>
          <TouchableOpacity
            onPress={() => setActivePage('home')}
            style={[styles.pageTabButton, activePage === 'home' && styles.pageTabButtonActive]}
          >
            <Text style={[styles.pageTabText, activePage === 'home' && styles.pageTabTextActive]}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActivePage('shop')}
            style={[styles.pageTabButton, activePage === 'shop' && styles.pageTabButtonActive]}
          >
            <Text style={[styles.pageTabText, activePage === 'shop' && styles.pageTabTextActive]}>Shop All</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActivePage('all')}
            style={[styles.pageTabButton, activePage === 'all' && styles.pageTabButtonActive]}
          >
            <Text style={[styles.pageTabText, activePage === 'all' && styles.pageTabTextActive]}>Laptops</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActivePage('phones')}
            style={[styles.pageTabButton, activePage === 'phones' && styles.pageTabButtonActive]}
          >
            <Text style={[styles.pageTabText, activePage === 'phones' && styles.pageTabTextActive]}>Phones</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActivePage('earbuds')}
            style={[styles.pageTabButton, activePage === 'earbuds' && styles.pageTabButtonActive]}
          >
            <Text style={[styles.pageTabText, activePage === 'earbuds' && styles.pageTabTextActive]}>Earbuds</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Home Page */}
      {activePage === 'home' && (
        <ScrollView
          style={styles.landingScroll}
          contentContainerStyle={styles.landingScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.landingWrap}>
            <View style={styles.landingCard}>
              <View style={styles.landingTextWrap}>
                <Text style={styles.landingEyebrow}>WELCOME TO</Text>
                <Text style={styles.landingTitle}>LoniK Tech Store</Text>
                <Text style={styles.landingSubtitle}>
                  Discover the latest laptops, smartphones, and earbuds from top brands. 
                  Fast shipping, secure checkout, and best prices guaranteed.
                </Text>

                <View style={styles.landingStatsRow}>
                  <View style={styles.statPill}>
                    <Text style={styles.statValue}>{ALL_PRODUCTS.length}+</Text>
                    <Text style={styles.statLabel}>Products</Text>
                  </View>
                  <View style={styles.statPill}>
                    <Text style={styles.statValue}>24h</Text>
                    <Text style={styles.statLabel}>Shipping</Text>
                  </View>
                  <View style={[styles.statPill, styles.statPillLast]}>
                    <Text style={styles.statValue}>4.7★</Text>
                    <Text style={styles.statLabel}>Avg Rating</Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => setActivePage('shop')}
                  style={styles.landingCtaButton}
                >
                  <Text style={styles.landingCtaText}>Start Shopping</Text>
                </TouchableOpacity>
              </View>

              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200' }}
                style={styles.landingImage}
              />
            </View>
          </View>
        </ScrollView>
      )}

      {/* Product Pages */}
      {(activePage === 'shop' || activePage === 'all' || activePage === 'phones' || activePage === 'earbuds') && renderPageContent()}

      {/* Messages */}
      {authMessage ? <Text style={styles.authMessage}>{authMessage}</Text> : null}
      {orderMessage ? <Text style={styles.orderMessage}>{orderMessage}</Text> : null}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Items: {cartCount}</Text>
        <Text style={styles.footerText}>Total: ${cartTotal}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  // Header
  headerWrap: {
    marginTop: 4,
    marginBottom: 4,
    paddingHorizontal: 12,
    width: '100%',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: 980,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minHeight: 36,
    borderRadius: 8,
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#1e293b',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Platform.select({
      web: {
        boxShadow: '0 4px 12px rgba(2, 6, 23, 0.35)',
      },
      default: {
        elevation: 1,
      },
    }),
  },
  title: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '800',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 8,
    marginTop: 0,
  },
  cartBadge: {
    backgroundColor: '#1d4ed8',
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 24,
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#dbeafe',
    fontWeight: '700',
    fontSize: 10,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authRow: {
    flexDirection: 'row',
    marginLeft: 4,
  },
  authButton: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 4,
    backgroundColor: '#0b1220',
  },
  authButtonPrimary: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  authButtonText: {
    color: '#cbd5e1',
    fontWeight: '700',
    fontSize: 9,
  },
  authButtonPrimaryText: {
    color: '#eff6ff',
  },

  // Page Tabs
  pageTabsWrap: {
    paddingHorizontal: 12,
    marginBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  pageTabs: {
    width: '100%',
    maxWidth: 980,
    flexDirection: 'row',
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 8,
    padding: 2,
  },
  pageTabButton: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  pageTabButtonActive: {
    backgroundColor: '#1d4ed8',
  },
  pageTabText: {
    color: '#cbd5e1',
    fontWeight: '700',
    fontSize: 10,
  },
  pageTabTextActive: {
    color: '#eff6ff',
  },

  // Page Container
  pageContainer: {
    flex: 1,
    paddingHorizontal: 12,
  },
  pageHeader: {
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    position: 'relative',
  },
  pageHeaderImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  pageHeaderOverlay: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.7)',
    padding: 16,
    justifyContent: 'flex-end',
  },
  pageTitle: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '800',
  },
  pageSubtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 2,
  },
  pageCount: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },

  // Filter Section
  filterSection: {
    marginVertical: 4,
  },
  categoryRow: {
    paddingHorizontal: 4,
    paddingVertical: 4,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#334155',
    marginRight: 6,
    backgroundColor: '#111827',
  },
  chipActive: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  chipText: {
    color: '#cbd5e1',
    fontWeight: '600',
    fontSize: 10,
  },
  chipTextActive: {
    color: '#052e16',
  },

  // Search
  searchWrap: {
    paddingVertical: 8,
  },
  searchInput: {
    backgroundColor: '#111827',
    color: '#e2e8f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#334155',
    fontSize: 13,
  },

  // Grid Layout
  gridContainer: {
    paddingBottom: 70,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  gridCard: {
    width: '48%',
    backgroundColor: '#0f172a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
    overflow: 'hidden',
  },
  gridCardImageWrap: {
    width: '100%',
    height: 120,
    backgroundColor: '#ffffff',
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridCardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  gridCardContent: {
    padding: 10,
    backgroundColor: '#0f172a',
  },
  gridCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  gridCardTitle: {
    color: '#f8fafc',
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
    marginRight: 4,
  },
  gridRating: {
    color: '#fbbf24',
    fontSize: 10,
    fontWeight: '700',
  },
  gridCardCategory: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  gridPrice: {
    color: '#22c55e',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  gridCardActions: {
    flexDirection: 'row',
  },
  gridBuyButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 4,
  },
  gridBuyButtonText: {
    color: '#eff6ff',
    fontWeight: '700',
    fontSize: 11,
  },
  gridQuickBuyButton: {
    width: 45,
    backgroundColor: '#0ea5e9',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  gridQuickBuyButtonText: {
    color: '#f0f9ff',
    fontWeight: '700',
    fontSize: 11,
  },
  gridSpecsPanel: {
    marginTop: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  gridSpecs: {
    color: '#cbd5e1',
    fontSize: 10,
  },
  gridCheckoutForm: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#0b1220',
  },
  gridCheckoutTitle: {
    color: '#f8fafc',
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 8,
  },
  gridCheckoutInput: {
    backgroundColor: '#111827',
    color: '#e2e8f0',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 6,
    fontSize: 11,
  },
  gridCheckoutActions: {
    flexDirection: 'row',
    marginTop: 4,
  },
  gridCheckoutButton: {
    flex: 1,
    backgroundColor: '#0ea5e9',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 4,
  },
  gridCheckoutButtonText: {
    color: '#f0f9ff',
    fontWeight: '700',
    fontSize: 11,
  },
  gridCancelButton: {
    flex: 1,
    backgroundColor: '#374151',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  gridCancelButtonText: {
    color: '#e5e7eb',
    fontWeight: '700',
    fontSize: 11,
  },

  // Cart Panel
  cartPanelWrap: {
    paddingHorizontal: 12,
    marginBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  cartPanel: {
    width: '100%',
    maxWidth: 980,
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
  },
  cartPanelTitle: {
    color: '#f8fafc',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 8,
  },
  cartEmptyText: {
    color: '#94a3b8',
    fontSize: 12,
    marginBottom: 10,
  },
  cartItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#1f2937',
  },
  cartItemInfo: {
    flex: 1,
    paddingRight: 8,
  },
  cartItemName: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 12,
  },
  cartItemMeta: {
    color: '#94a3b8',
    fontSize: 10,
    marginTop: 2,
  },
  cartItemPrice: {
    color: '#86efac',
    fontWeight: '700',
    fontSize: 12,
  },
  cartPanelFooter: {
    marginTop: 12,
  },
  cartPanelTotal: {
    color: '#f8fafc',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 8,
  },
  proceedButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  proceedButtonText: {
    color: '#eff6ff',
    fontWeight: '700',
    fontSize: 13,
  },

  // Auth Panel
  authPanelWrap: {
    paddingHorizontal: 12,
    marginBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  authPanel: {
    width: '100%',
    maxWidth: 980,
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
  },
  authPanelTitle: {
    color: '#f8fafc',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 8,
  },
  authInput: {
    backgroundColor: '#111827',
    color: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    fontSize: 13,
  },
  authPanelActions: {
    flexDirection: 'row',
    marginTop: 4,
  },
  authSubmitButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 4,
  },
  authSubmitButtonText: {
    color: '#eff6ff',
    fontWeight: '700',
    fontSize: 13,
  },
  authCancelButton: {
    flex: 1,
    backgroundColor: '#374151',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  authCancelButtonText: {
    color: '#e5e7eb',
    fontWeight: '700',
    fontSize: 13,
  },
  authMessage: {
    color: '#93c5fd',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 12,
    fontSize: 13,
  },

  // Landing Page
  landingScroll: {
    flex: 1,
  },
  landingScrollContent: {
    paddingBottom: 70,
  },
  landingWrap: {
    paddingHorizontal: 12,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  landingCard: {
    width: '100%',
    maxWidth: 980,
    backgroundColor: '#0b1220',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    overflow: 'hidden',
  },
  landingTextWrap: {
    padding: 20,
  },
  landingEyebrow: {
    color: '#93c5fd',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  landingTitle: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 4,
  },
  landingSubtitle: {
    color: '#94a3b8',
    fontSize: 15,
    marginTop: 8,
    lineHeight: 22,
  },
  landingStatsRow: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 16,
  },
  statPill: {
    flex: 1,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  statPillLast: {
    marginRight: 0,
  },
  statValue: {
    color: '#e2e8f0',
    fontWeight: '800',
    fontSize: 16,
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 2,
  },
  landingCtaButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  landingCtaText: {
    color: '#eff6ff',
    fontWeight: '700',
    fontSize: 14,
  },
  landingImage: {
    width: '100%',
    height: 200,
  },

  // Messages
  orderMessage: {
    color: '#86efac',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 50,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  emptyText: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 14,
  },

  // Footer
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#1f2937',
    backgroundColor: '#020617',
  },
  footerText: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 14,
  },
});