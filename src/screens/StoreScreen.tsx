import { DetailFrame } from '../ui/PageShell';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { STORE_CATEGORIES, STORE_CATEGORY_DEFS, STORE_PRODUCTS } from '../data/store';
import type { StoreProduct } from '../data/types';
import {
  CONTENT_WIDTH,
  COLORS,
  FONT_SIZE,
  SPACING,
  TYPE,
  blackAlpha,
  RADIUS,
  TOUCH,
  cyanAlpha,
  useResponsive,
} from '../theme';
import { contentAreaWidth } from '../components/shellLayout';
import { useStore } from '../state/StoreContext';
import PremiumCard from '../commerce/PremiumCard';
import CpdCard from '../commerce/CpdCard';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import * as R from '../community/remoteComplete';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
type Nav = NavigationProp<RootStackParamList & TabParamList>;
type Tab = 'shop' | 'cart' | 'wishlist' | 'sell' | 'orders';
type Sort = 'new' | 'price-low' | 'price-high' | 'name';
interface Listing {
  id: string;
  seller_id?: string;
  title: string;
  about?: string;
  price: number;
  currency?: string;
  image_url?: string;
  status?: string;
  created_at?: string;
}
interface Order {
  id: string;
  items: { id: string; title: string; price: number; currency: string; qty: number }[];
  total: number;
  currency: string;
  status: string;
  dateISO: string;
}

const ICONS: Record<string, IconName> = {
  'Medical Supplies': 'medkit-outline',
  Scrubs: 'shirt-outline',
  'Lab Coats': 'flask-outline',
  'Nursing Accessories': 'bag-handle-outline',
  'Health & Wellness': 'fitness-outline',
  'Books & Study Tools': 'book-outline',
  'Personal Care': 'sparkles-outline',
  'Clinic Essentials': 'bandage-outline',
  Courses: 'school-outline',
};
const ALL_CATS = ['All', ...STORE_CATEGORIES, 'Courses'];
const parseCat = (about = '') =>
  about.match(/^\[Category: ([^\]]+)\]\s*/)?.[1] || 'Medical Supplies';
const cleanAbout = (about = '') => about.replace(/^\[Category: [^\]]+\]\s*/, '');
const money = (n: number, c = 'EGP') =>
  `${Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })} ${c}`;

export function StoreManage({
  navigation,
  initialCategory = 'All',
}: {
  navigation?: Nav;
  initialCategory?: string;
}) {
  const store = useStore();
  const { width: winW, isDesktopUp } = useResponsive();
  const cols = !isDesktopUp ? (winW >= 620 ? 2 : 1) : contentAreaWidth(winW) >= 900 ? 3 : 2;
  const gridItem =
    cols === 1
      ? undefined
      : {
          flexGrow: 1,
          flexBasis: cols === 3 ? ('31%' as const) : ('47%' as const),
          minWidth: 0,
          marginBottom: 0,
        };
  const [tab, setTab] = useState<Tab>('shop');
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('new');
  const [listings, setListings] = useState<Listing[]>([]);
  const [msg, setMsg] = useState('Loading real member listings…');
  const [detail, setDetail] = useState<Listing | StoreProduct | null>(null);
  const [realCart, setRealCart] = useState<Record<string, number>>({});
  const [realWish, setRealWish] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [form, setForm] = useState({
    title: '',
    about: '',
    price: '',
    currency: 'EGP',
    category: 'Medical Supplies',
    image: '',
  });

  const load = async (isCancelled?: () => boolean) => {
    const r = await R.listRows('marketplace_listings');
    if (isCancelled?.()) return;
    if (r.ok) {
      setListings((r.data as Listing[]).filter((x) => x.status !== 'hidden'));
      setMsg('');
    } else setMsg(r.message);
  };
  useEffect(() => {
    let cancelled = false;
    void load(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [c, w, o] = await Promise.all([
          AsyncStorage.getItem('@nurseverse/store-real-cart/v1'),
          AsyncStorage.getItem('@nurseverse/store-real-wishlist/v1'),
          AsyncStorage.getItem('@nurseverse/store-orders/v1'),
        ]);
        if (cancelled) return;
        if (c) setRealCart(JSON.parse(c));
        if (w) setRealWish(JSON.parse(w));
        if (o) setOrders(JSON.parse(o));
      } catch {
        /* corrupted local store cache: start empty */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    void AsyncStorage.setItem('@nurseverse/store-real-cart/v1', JSON.stringify(realCart));
  }, [realCart]);
  useEffect(() => {
    void AsyncStorage.setItem('@nurseverse/store-real-wishlist/v1', JSON.stringify(realWish));
  }, [realWish]);
  useEffect(() => {
    void AsyncStorage.setItem('@nurseverse/store-orders/v1', JSON.stringify(orders));
  }, [orders]);

  const q = query.trim().toLowerCase();
  const visibleListings = useMemo(() => {
    let rows = listings.filter(
      (x) =>
        (category === 'All' || parseCat(x.about) === category) &&
        (!q || `${x.title} ${cleanAbout(x.about)} ${parseCat(x.about)}`.toLowerCase().includes(q)),
    );
    rows = [...rows].sort((a, b) =>
      sort === 'price-low'
        ? a.price - b.price
        : sort === 'price-high'
          ? b.price - a.price
          : sort === 'name'
            ? a.title.localeCompare(b.title)
            : String(b.created_at || '').localeCompare(String(a.created_at || '')),
    );
    return rows;
  }, [listings, category, q, sort]);
  const visibleRef = useMemo(() => {
    let rows = STORE_PRODUCTS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || `${p.name} ${p.nameAr} ${p.description} ${p.category}`.toLowerCase().includes(q)),
    );
    rows = [...rows].sort((a, b) =>
      sort === 'price-low'
        ? a.referencePrice - b.referencePrice
        : sort === 'price-high'
          ? b.referencePrice - a.referencePrice
          : sort === 'name'
            ? a.name.localeCompare(b.name)
            : 0,
    );
    return rows;
  }, [category, q, sort]);

  const realCartItems = listings.filter((x) => (realCart[x.id] || 0) > 0);
  const realCartCount = Object.values(realCart).reduce((a, b) => a + b, 0);
  const cartCount = realCartCount + store.cartCount;
  const wishCount = realWish.length + store.wishlist.length;
  const setRealQty = (id: string, qty: number) =>
    setRealCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(99, qty);
      return next;
    });
  const toggleRealWish = (id: string) =>
    setRealWish((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const createListing = async () => {
    if (!R.validateListing(form.title, form.price)) {
      setMsg('اكتب عنواناً وسعراً صحيحاً.');
      return;
    }
    const r = await R.insertRow('marketplace_listings', {
      title: form.title.trim(),
      about: `[Category: ${form.category}] ${form.about.trim()}`,
      price: Number(form.price),
      currency: form.currency.trim().toUpperCase() || 'EGP',
      image_url: form.image.trim() || null,
    });
    if (r.ok) {
      setForm({
        title: '',
        about: '',
        price: '',
        currency: 'EGP',
        category: 'Medical Supplies',
        image: '',
      });
      setMsg('تم نشر إعلانك الحقيقي في المتجر.');
      setTab('shop');
      await load();
    } else setMsg(r.message);
  };

  const placeOrder = async () => {
    if (!realCartItems.length) return;
    const currency = realCartItems[0].currency || 'EGP';
    const order: Order = {
      id: `NV-${Date.now().toString(36).toUpperCase()}`,
      items: realCartItems.map((x) => ({
        id: x.id,
        title: x.title,
        price: Number(x.price),
        currency: x.currency || 'EGP',
        qty: realCart[x.id],
      })),
      total: realCartItems.reduce((s, x) => s + Number(x.price) * realCart[x.id], 0),
      currency,
      status: 'Awaiting seller confirmation — payment not taken',
      dateISO: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    // Notify each seller through real Messenger where signed in.
    for (const x of realCartItems) {
      if (x.seller_id) {
        const c = await R.startConversation(x.seller_id);
        if (c.ok)
          await R.sendMessage(
            c.data.id,
            `طلب شراء ${order.id}: ${x.title} × ${realCart[x.id]} — ${money(Number(x.price) * realCart[x.id], x.currency)}. الدفع لم يتم بعد، بانتظار تأكيد البائع.`,
          );
      }
    }
    setRealCart({});
    setTab('orders');
    setMsg('تم إنشاء طلبك وإرساله للبائع. لم يتم أي دفع.');
  };

  const heart = (active: boolean, onPress: () => void, label: string) => (
    <TouchableOpacity
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="button"
      style={styles.iconBtn}
    >
      <Ionicons
        name={active ? 'heart' : 'heart-outline'}
        size={21}
        color={active ? COLORS.cyan : COLORS.muted}
      />
    </TouchableOpacity>
  );

  const listingCard = (x: Listing) => (
    <Card
      key={x.id}
      style={[styles.card, gridItem]}
      onPress={() => setDetail(x)}
      accessibilityLabel={`Open ${x.title}`}
    >
      {x.image_url ? (
        <Image source={{ uri: x.image_url }} style={styles.media} />
      ) : (
        <View style={styles.mediaFallback}>
          <Ionicons
            name={ICONS[parseCat(x.about)] || 'storefront-outline'}
            size={54}
            color={COLORS.cyan}
          />
        </View>
      )}
      <View style={styles.cardBody}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>{parseCat(x.about)}</Text>
          {heart(realWish.includes(x.id), () => toggleRealWish(x.id), 'Toggle wishlist')}
        </View>
        <Text style={styles.name} numberOfLines={2}>
          {x.title}
        </Text>
        <Text style={styles.sub} numberOfLines={2}>
          {cleanAbout(x.about) || 'Real member listing'}
        </Text>
        <View style={styles.rowBetween}>
          <Text style={styles.price}>{money(Number(x.price), x.currency)}</Text>
          <TouchableOpacity
            style={styles.add}
            onPress={() => setRealQty(x.id, (realCart[x.id] || 0) + 1)}
            accessibilityRole="button"
          >
            <Text style={styles.addText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );

  const refCard = (p: StoreProduct) => (
    <Card
      key={p.id}
      style={[styles.card, gridItem]}
      onPress={() => setDetail(p)}
      accessibilityLabel={`Open ${p.name}`}
    >
      <View style={styles.mediaFallback}>
        <Ionicons name={ICONS[p.category] || 'medkit-outline'} size={54} color={COLORS.cyan} />
        <Text style={styles.refTag}>REFERENCE</Text>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>{p.category}</Text>
          {heart(
            store.isWishlisted(p.id),
            () => store.toggleWishlist(p.id),
            store.isWishlisted(p.id) ? 'Remove from wishlist' : 'Add to wishlist',
          )}
        </View>
        <Text style={styles.name}>{p.name}</Text>
        <Text style={styles.ar}>{p.nameAr}</Text>
        <Text style={styles.sub} numberOfLines={2}>
          {p.description}
        </Text>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.price}>${p.referencePrice.toFixed(2)}</Text>
            <Text style={styles.note}>Reference — not for sale</Text>
          </View>
          <TouchableOpacity
            style={styles.outline}
            onPress={() => store.addToCart(p.id)}
            accessibilityRole="button"
          >
            <Text style={styles.outlineText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );

  const tabs: [Tab, string, IconName, number][] = [
    ['shop', 'Shop', 'storefront-outline', listings.length],
    ['cart', 'Cart', 'cart-outline', cartCount],
    ['wishlist', 'Wishlist', 'heart-outline', wishCount],
    ['sell', 'Sell', 'add-circle-outline', 0],
    ['orders', 'Orders', 'receipt-outline', orders.length],
  ];

  return (
    <ScreenShell
      title="Store"
      titleAr="المتجر"
      subtitle="Nursing supplies, courses and real member listings — بهوية NurseVerse."
      showBack
      onBack={() => navigation?.goBack()}
      maxContentWidth={CONTENT_WIDTH.wide}
    >
      <View style={styles.column}>
        <ImageBackground
          source={require('../../assets/hero-store.png')}
          style={styles.hero}
          imageStyle={styles.heroImg}
        >
          <View style={styles.heroOverlay}>
            <View style={styles.brandRow}>
              <Image source={require('../../assets/brand/logo.png')} style={styles.logo} />
              <View>
                <Text style={styles.eyebrow}>NURSEVERSE MARKETPLACE</Text>
                <Text style={styles.heroTitle}>
                  Everything for your{'\n'}
                  <Text style={{ color: COLORS.cyan }}>Nursing Journey</Text>
                </Text>
              </View>
            </View>
            <Text style={styles.heroSub}>
              مستلزمات تمريض · سكراب · كتب وكورسات · إعلانات حقيقية من الأعضاء
            </Text>
            <View style={styles.searchBox}>
              <Ionicons name="search" size={20} color={COLORS.cyan} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search supplies, courses, sellers…"
                placeholderTextColor={COLORS.muted}
                style={styles.searchInput}
                accessibilityLabel="Search store"
              />
              {query ? (
                <TouchableOpacity onPress={() => setQuery('')} accessibilityLabel="Clear search">
                  <Ionicons name="close-circle" size={20} color={COLORS.muted} />
                </TouchableOpacity>
              ) : null}
            </View>
            <View style={styles.stats}>
              <Text style={styles.stat}>{listings.length} real listings</Text>
              <Text style={styles.stat}>{STORE_PRODUCTS.length} reference types</Text>
              <Text style={styles.stat}>{cartCount} in cart</Text>
            </View>
          </View>
        </ImageBackground>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabRow}
        >
          {tabs.map(([id, label, icon, count]) => (
            <TouchableOpacity
              key={id}
              onPress={() => setTab(id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === id }}
              style={[styles.tab, tab === id && styles.tabActive]}
            >
              <Ionicons
                name={icon}
                size={19}
                color={tab === id ? COLORS.background : COLORS.cyan}
              />
              <Text style={[styles.tabText, tab === id && styles.tabTextActive]}>
                {id === 'wishlist' ? `Wishlist (${count})` : label + (count ? ` · ${count}` : '')}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {msg ? <Text style={styles.msg}>{msg}</Text> : null}

        {tab === 'shop' && (
          <>
            <SectionHeader
              title="Shop by Category"
              actionLabel={category === 'All' ? undefined : 'View All'}
              onAction={() => setCategory('All')}
            />
            <View style={styles.catGrid}>
              {ALL_CATS.slice(1).map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setCategory(category === c ? 'All' : c)}
                  accessibilityRole="button"
                  accessibilityLabel={`${c} category`}
                  style={[styles.cat, category === c && styles.catActive]}
                >
                  <View style={styles.catIcon}>
                    <Ionicons name={ICONS[c] || 'grid-outline'} size={23} color={COLORS.cyan} />
                  </View>
                  <Text style={styles.catName}>{c}</Text>
                  <Text style={styles.note}>
                    {listings.filter((x) => parseCat(x.about) === c).length} listings ·{' '}
                    {STORE_PRODUCTS.filter((p) => p.category === c).length} types
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.sortRow}>
              <Text style={styles.sortLabel}>Sort</Text>
              {(
                [
                  ['new', 'Newest'],
                  ['price-low', 'Price ↑'],
                  ['price-high', 'Price ↓'],
                  ['name', 'Name'],
                ] as [Sort, string][]
              ).map(([id, label]) => (
                <TouchableOpacity
                  key={id}
                  onPress={() => setSort(id)}
                  style={[styles.chip, sort === id && styles.chipActive]}
                  accessibilityRole="button"
                >
                  <Text style={[styles.chipText, sort === id && styles.chipTextActive]}>
                    {label}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                onPress={() => void load()}
                style={styles.chip}
                accessibilityRole="button"
              >
                <Text style={styles.chipText}>Refresh</Text>
              </TouchableOpacity>
            </View>

            <SectionHeader title={`Real Member Listings (${visibleListings.length})`} />
            {visibleListings.length === 0 ? (
              <EmptyState
                title="No real listings yet"
                message="No member has listed an item in this category yet. Tap Sell to publish the first real listing — nothing here is invented."
              />
            ) : (
              <View style={styles.grid}>{visibleListings.map(listingCard)}</View>
            )}

            <SectionHeader title={`Reference Catalog (${visibleRef.length})`} />
            <Text style={styles.noteBlock}>
              Generic nursing product types with planning reference prices. These are not offers,
              brands, ratings or stock — real buying happens only through member listings above and
              seller confirmation.
            </Text>
            <View style={styles.grid}>{visibleRef.map(refCard)}</View>

            <View style={isDesktopUp ? styles.grid : undefined}>
              <View style={gridItem}>
                <SectionHeader title="Premium" />
                <PremiumCard />
              </View>
              <View style={gridItem}>
                <SectionHeader title="CPD Hours" />
                <CpdCard />
              </View>
            </View>
          </>
        )}

        {tab === 'cart' && (
          <>
            <SectionHeader title={`Cart (${cartCount})`} />
            {cartCount === 0 ? (
              <EmptyState
                title="Your cart is empty"
                message="Add a real member listing from Shop."
              />
            ) : (
              <Card>
                {realCartItems.map((x) => (
                  <View key={x.id} style={styles.line}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.name}>{x.title}</Text>
                      <Text style={styles.sub}>
                        {money(Number(x.price), x.currency)} × {realCart[x.id]}
                      </Text>
                    </View>
                    <View style={styles.stepper}>
                      <TouchableOpacity
                        style={styles.step}
                        onPress={() => setRealQty(x.id, realCart[x.id] - 1)}
                        accessibilityLabel="Decrease"
                      >
                        <Text style={styles.stepText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.qty}>{realCart[x.id]}</Text>
                      <TouchableOpacity
                        style={styles.step}
                        onPress={() => setRealQty(x.id, realCart[x.id] + 1)}
                        accessibilityLabel="Increase"
                      >
                        <Text style={styles.stepText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
                {STORE_PRODUCTS.filter((p) => (store.cart[p.id] || 0) > 0).map((p) => (
                  <View key={p.id} style={styles.line}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.name}>{p.name}</Text>
                      <Text style={styles.sub}>Reference only · saved × {store.cart[p.id]}</Text>
                    </View>
                    <TouchableOpacity onPress={() => store.removeFromCart(p.id)}>
                      <Text style={styles.remove}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
                <View style={styles.checkoutBox}>
                  <Text style={styles.name}>Checkout</Text>
                  <Text style={styles.sub}>
                    Payment gateway is not connected yet, so no card is charged here. Placing an
                    order sends a real purchase request to the seller in Messenger and waits for
                    seller confirmation.
                  </Text>
                  <Text style={styles.ar}>
                    بوابة الدفع غير مفعلة بعد، ولن يتم خصم أي مبلغ. الطلب يصل للبائع للتأكيد أولاً.
                  </Text>
                  <TouchableOpacity
                    style={[styles.primary, !realCartItems.length && styles.disabled]}
                    disabled={!realCartItems.length}
                    onPress={() => void placeOrder()}
                    accessibilityRole="button"
                  >
                    <Text style={styles.primaryText}>Place order request — no payment taken</Text>
                  </TouchableOpacity>
                  {store.cartCount ? (
                    <TouchableOpacity
                      style={styles.outlineWide}
                      onPress={() => {
                        store.checkoutLocal();
                        setMsg('Reference items saved to your library. No payment.');
                      }}
                    >
                      <Text style={styles.outlineText}>Save reference items to library</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </Card>
            )}
          </>
        )}

        {tab === 'wishlist' && (
          <>
            <SectionHeader title={`Wishlist (${wishCount})`} />
            {wishCount === 0 ? (
              <EmptyState
                title="Wishlist is empty"
                message="Tap the heart on any listing or reference item."
              />
            ) : (
              <View style={styles.grid}>
                {listings.filter((x) => realWish.includes(x.id)).map(listingCard)}
                {STORE_PRODUCTS.filter((p) => store.wishlist.includes(p.id)).map(refCard)}
              </View>
            )}
          </>
        )}

        {tab === 'sell' && (
          <>
            <SectionHeader title="Sell on NurseVerse" />
            <Card>
              <Text style={styles.name}>Publish a real listing</Text>
              <Text style={styles.sub}>
                Your listing is saved to Supabase and appears to signed-in members. Use your real
                price and photo. No fake stock, ratings or discounts.
              </Text>
              <TextInput
                style={styles.input}
                value={form.title}
                onChangeText={(v) => setForm({ ...form, title: v })}
                placeholder="Title — e.g. Scrub set, size M"
                placeholderTextColor={COLORS.muted}
              />
              <TextInput
                style={[styles.input, styles.multiline]}
                multiline
                value={form.about}
                onChangeText={(v) => setForm({ ...form, about: v })}
                placeholder="Description, condition, location, delivery…"
                placeholderTextColor={COLORS.muted}
              />
              <View style={styles.formRow}>
                <TextInput
                  style={[styles.input, { flex: 2 }]}
                  keyboardType="numeric"
                  value={form.price}
                  onChangeText={(v) => setForm({ ...form, price: v })}
                  placeholder="Price"
                  placeholderTextColor={COLORS.muted}
                />
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  value={form.currency}
                  onChangeText={(v) => setForm({ ...form, currency: v })}
                  placeholder="EGP"
                  placeholderTextColor={COLORS.muted}
                />
              </View>
              <TextInput
                style={styles.input}
                value={form.image}
                onChangeText={(v) => setForm({ ...form, image: v })}
                placeholder="Photo URL (optional, https)"
                placeholderTextColor={COLORS.muted}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.sortRow}
              >
                {ALL_CATS.slice(1).map((c) => (
                  <TouchableOpacity
                    key={c}
                    onPress={() => setForm({ ...form, category: c })}
                    style={[styles.chip, form.category === c && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, form.category === c && styles.chipTextActive]}>
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <TouchableOpacity
                style={styles.primary}
                onPress={() => void createListing()}
                accessibilityRole="button"
              >
                <Text style={styles.primaryText}>Publish listing</Text>
              </TouchableOpacity>
            </Card>
          </>
        )}

        {tab === 'orders' && (
          <>
            <SectionHeader title={`Orders (${orders.length})`} />
            {orders.length === 0 ? (
              <EmptyState
                title="No orders yet"
                message="Order requests you place will appear here with their real status."
              />
            ) : (
              orders.map((o) => (
                <Card key={o.id} style={{ marginBottom: SPACING.md }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.name}>{o.id}</Text>
                    <Text style={styles.badge}>{o.status}</Text>
                  </View>
                  {o.items.map((i) => (
                    <Text key={i.id} style={styles.sub}>
                      {i.title} × {i.qty} — {money(i.price * i.qty, i.currency)}
                    </Text>
                  ))}
                  <Text style={styles.price}>{money(o.total, o.currency)}</Text>
                  <Text style={styles.note}>
                    {new Date(o.dateISO).toLocaleString()} · Payment not taken
                  </Text>
                </Card>
              ))
            )}
          </>
        )}
      </View>

      <Modal
        visible={!!detail}
        transparent
        animationType="slide"
        onRequestClose={() => setDetail(null)}
      >
        <View style={styles.modalWrap}>
          <View style={styles.modal}>
            <ScrollView>
              <View style={styles.rowBetween}>
                <Text style={styles.modalTitle}>
                  {detail && 'title' in detail ? detail.title : detail?.name}
                </Text>
                <TouchableOpacity
                  onPress={() => setDetail(null)}
                  accessibilityLabel="Close"
                  style={styles.iconBtn}
                >
                  <Ionicons name="close" size={26} color={COLORS.cyan} />
                </TouchableOpacity>
              </View>
              {detail && 'title' in detail ? (
                <>
                  {detail.image_url ? (
                    <Image source={{ uri: detail.image_url }} style={styles.detailMedia} />
                  ) : null}
                  <Text style={styles.badge}>{parseCat(detail.about)}</Text>
                  <Text style={styles.sub}>{cleanAbout(detail.about)}</Text>
                  <Text style={styles.price}>{money(Number(detail.price), detail.currency)}</Text>
                  <Text style={styles.note}>
                    Real member listing · confirm condition, delivery and payment directly with the
                    seller. NurseVerse does not charge you here.
                  </Text>
                  <TouchableOpacity
                    style={styles.primary}
                    onPress={() => {
                      setRealQty(detail.id, (realCart[detail.id] || 0) + 1);
                      setDetail(null);
                      setTab('cart');
                    }}
                  >
                    <Text style={styles.primaryText}>Add to Cart</Text>
                  </TouchableOpacity>
                  {detail.seller_id ? (
                    <TouchableOpacity
                      style={styles.outlineWide}
                      onPress={async () => {
                        const c = await R.startConversation(detail.seller_id!);
                        setMsg(c.ok ? 'تم فتح محادثة مع البائع في Messenger.' : c.message);
                        setDetail(null);
                      }}
                    >
                      <Text style={styles.outlineText}>Message seller</Text>
                    </TouchableOpacity>
                  ) : null}
                </>
              ) : detail ? (
                <>
                  <Text style={styles.badge}>{detail.category}</Text>
                  <Text style={styles.ar}>{detail.nameAr}</Text>
                  <Text style={styles.sub}>{detail.description}</Text>
                  <Text style={styles.ar}>{detail.descriptionAr}</Text>
                  <Text style={styles.price}>${detail.referencePrice.toFixed(2)}</Text>
                  <Text style={styles.note}>
                    Reference planning price — not for sale, no stock or brand claimed. Unit:{' '}
                    {detail.unit}
                  </Text>
                  <TouchableOpacity
                    style={styles.primary}
                    onPress={() => {
                      store.addToCart(detail.id);
                      setDetail(null);
                      setTab('cart');
                    }}
                  >
                    <Text style={styles.primaryText}>Save to cart</Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: CONTENT_WIDTH.wide, alignSelf: 'center' },
  hero: { borderRadius: RADIUS.hero, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.cyan },
  heroImg: { resizeMode: 'cover' },
  heroOverlay: { padding: SPACING.xl, backgroundColor: blackAlpha(0.48), gap: SPACING.md },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  logo: { width: 64, height: 64, resizeMode: 'contain' },
  eyebrow: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 2 },
  heroTitle: { ...TYPE.heroTitle, color: COLORS.text },
  heroSub: { color: COLORS.textSoft, fontSize: FONT_SIZE.md },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    minHeight: 52,
  },
  searchInput: { flex: 1, color: COLORS.text, fontSize: FONT_SIZE.md },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  stat: {
    color: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    fontWeight: '700',
    overflow: 'hidden',
  },
  tabRow: { gap: SPACING.sm, paddingVertical: SPACING.md },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: TOUCH.min,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  tabActive: { backgroundColor: COLORS.cyan, borderColor: COLORS.cyan },
  tabText: { color: COLORS.text, fontWeight: '800' },
  tabTextActive: { color: COLORS.background },
  msg: { color: COLORS.cyan, marginBottom: SPACING.sm },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  cat: {
    flexGrow: 1,
    flexBasis: 150,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    gap: 6,
  },
  catActive: { borderColor: COLORS.cyan, backgroundColor: COLORS.surface2 },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catName: { color: COLORS.text, fontWeight: '800', fontSize: FONT_SIZE.sm },
  sortRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.sm,
    marginVertical: SPACING.sm,
  },
  sortLabel: { color: COLORS.muted, fontWeight: '700' },
  chip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  chipActive: { backgroundColor: COLORS.cyan },
  chipText: { color: COLORS.text, fontWeight: '700' },
  chipTextActive: { color: COLORS.background },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md, marginBottom: SPACING.lg },
  card: { marginBottom: SPACING.md, padding: 0, overflow: 'hidden' },
  media: { height: 170, width: '100%', resizeMode: 'cover' },
  mediaFallback: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface2,
    gap: SPACING.sm,
  },
  refTag: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 2 },
  cardBody: { padding: SPACING.lg, gap: SPACING.sm },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  badge: {
    color: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    overflow: 'hidden',
  },
  name: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  sub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  ar: { color: COLORS.muted, fontSize: FONT_SIZE.sm, textAlign: 'right', writingDirection: 'rtl' },
  price: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '900' },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs },
  noteBlock: { color: COLORS.muted, marginBottom: SPACING.md, lineHeight: 20 },
  add: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
  },
  addText: { color: COLORS.background, fontWeight: '900' },
  outline: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
  },
  outlineText: { color: COLORS.cyan, fontWeight: '800' },
  outlineWide: {
    minHeight: TOUCH.min,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    marginTop: SPACING.sm,
  },
  iconBtn: { width: TOUCH.min, height: TOUCH.min, alignItems: 'center', justifyContent: 'center' },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  step: {
    width: TOUCH.min,
    height: TOUCH.min,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '900' },
  qty: { color: COLORS.text, fontWeight: '900', minWidth: 20, textAlign: 'center' },
  remove: { color: COLORS.dangerText, fontWeight: '700' },
  checkoutBox: {
    marginTop: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: RADIUS.lg,
    backgroundColor: cyanAlpha(0.07),
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  primary: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  primaryText: { color: COLORS.background, fontWeight: '900', textAlign: 'center' },
  disabled: { opacity: 0.45 },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    minHeight: 50,
  },
  multiline: { minHeight: 92, textAlignVertical: 'top' },
  formRow: { flexDirection: 'row', gap: SPACING.sm },
  modalWrap: { flex: 1, backgroundColor: blackAlpha(0.72), justifyContent: 'flex-end' },
  modal: {
    maxHeight: '92%',
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderColor: COLORS.cyan,
    borderTopLeftRadius: RADIUS.hero,
    borderTopRightRadius: RADIUS.hero,
    padding: SPACING.xl,
  },
  modalTitle: { color: COLORS.text, fontSize: FONT_SIZE.xl, fontWeight: '900', flex: 1 },
  detailMedia: {
    height: 260,
    width: '100%',
    borderRadius: RADIUS.lg,
    resizeMode: 'cover',
    marginVertical: SPACING.md,
  },
});

export default function StoreScreen({ navigation }: { navigation?: Nav }) {
  return (
    <DetailFrame wide title="Store" navigation={navigation} current="Store">
      <StoreManage navigation={navigation} initialCategory="All" />
    </DetailFrame>
  );
}
