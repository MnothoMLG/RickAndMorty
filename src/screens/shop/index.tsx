import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ChevronDown, MapPin } from "lucide-react-native";
import {
  Text as AppText,
  AppButton,
  Center,
  ItemCard,
  ItemCardPlaceholder,
  Input,
} from "@components";
import { useLoading, useTranslation } from "@hooks";
import { useDispatch, useSelector } from "react-redux";
import {
  addProductToCart,
  decrementProductInCart,
  fetchProductsRequest,
  GET_PRODUCTS_LOADING_KEY,
} from "@store/actions";
import { getAllProducts } from "@store/shop/selectors";
import { EButtonVariants, EToastTypes } from "@constants/types";
import { colors } from "@theme";
import { showToast } from "@util";

const Home = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const loading = useLoading(GET_PRODUCTS_LOADING_KEY);
  const products = useSelector(getAllProducts);
  const [search, setSearchQuery] = useState<string>("");

  useEffect(() => {
    dispatch(fetchProductsRequest());
  }, []);

  const filteredProducts = useMemo(() => {
    if (!search) {
      return products;
    }
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  const renderAddressCard = () => (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={t("accessibility.selectDeliveryAddress")}
      activeOpacity={0.78}
      onPress={() =>
        showToast({
          title: "Coming soon",
          message: "use this one for now :]",
          type: EToastTypes.SUCCESS,
        })
      }
      style={styles.addressButton}
    >
      <View style={styles.addressIcon}>
        <MapPin width={18} height={18} color={colors.primary} />
      </View>
      <View style={styles.addressCopy}>
        <Text style={styles.addressLabel}>{t("cart.deliveryTitle")}</Text>
        <Text style={styles.addressText} numberOfLines={1}>
          {t("cart.deliveryLine")}
        </Text>
      </View>
      <ChevronDown width={18} height={18} color={colors.primary} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.headerKicker}>{t("shop.deliverTo")}</Text>
          {renderAddressCard()}
        </View>
      </View>

      <View style={styles.searchWrap}>
        <Input
          search
          testID="search-input"
          value={search}
          placeholder={t("shop.search")}
          style={styles.searchInput}
          onClear={() => {
            setSearchQuery("");
          }}
          onChangeText={(text) => {
            setSearchQuery(text);
          }}
        />
      </View>

      <FlatList
        data={loading ? new Array(10) : filteredProducts}
        style={styles.list}
        numColumns={2}
        keyExtractor={(item, index) =>
          loading ? String(index) : String(item.id)
        }
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.items}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) =>
          loading ? (
            <ItemCardPlaceholder style={styles.productCard} />
          ) : (
            <ItemCard
              index={index}
              product={item}
              style={styles.productCard}
              onAddToCart={() => {
                dispatch(addProductToCart({ product: item }));
              }}
              onIncrement={() => {
                dispatch(addProductToCart({ product: item }));
              }}
              onDecrement={() => {
                dispatch(decrementProductInCart({ productId: item.id }));
              }}
            />
          )
        }
        ListEmptyComponent={
          !loading ? (
            <Center>
              <AppText mt={56} mb={22}>
                {t("common.noResults")}
              </AppText>
              <AppButton
                variant={EButtonVariants.SECONDARY}
                label={` ${t("common.refresh")} `}
                br={5}
                style={styles.rfrsh}
                onPress={() => dispatch(fetchProductsRequest())}
                loading={loading}
              />
            </Center>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFEFA",
    paddingTop: 14,
  },
  header: {
    paddingHorizontal: 20,
  },
  headerText: {
    width: "100%",
  },
  headerKicker: {
    color: colors.grey70,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "800",
    marginBottom: 7,
  },
  addressButton: {
    minHeight: 62,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E9ECE4",
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  addressIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightBrownish,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  addressCopy: {
    flex: 1,
  },
  addressLabel: {
    color: "#315A54",
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "900",
  },
  addressText: {
    color: colors.grey70,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
    fontWeight: "600",
  },
  searchWrap: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },
  searchInput: {
    height: 52,
    borderRadius: 14,
    borderColor: "#E9ECE4",
    backgroundColor: colors.white,
  },
  items: {
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 116,
  },
  productRow: {
    justifyContent: "space-between",
  },
  productCard: {
    flex: 0,
    width: "48%",
    marginBottom: 16,
  },
  rfrsh: { width: 90 },
  list: { flex: 1, width: "100%" },
});
