import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { colors } from "@theme";
import {
  Text,
  AppButton,
  Margin,
  Padding,
  Image,
  BackButton,
  Row,
} from "@components";
import { useRoute } from "@react-navigation/native";
import { routes } from "@navigation/routes";
import { GenericMainStackRouteProps } from "@navigation/types";
import { EButtonVariants } from "@constants/types";
import { LinearGradient } from "expo-linear-gradient";
import { useDispatch } from "react-redux";
import { addProductToCart } from "@store/actions";
import { useTranslation } from "@hooks";
import { formatPrice } from "@util";

const ProductDetails = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { params } = useRoute<GenericMainStackRouteProps<routes.PDP>>();
  const product = params?.product;
  const productSubtitle =
    product?.description || product?.category || product?.unit || t("common.freshGroceries");
  const availableQuantity = product?.quantity_available;
  const availability =
    availableQuantity === undefined
      ? t("common.available")
      : availableQuantity > 0
        ? t("product.availableCount", { count: availableQuantity })
        : t("common.outOfStock");
  const productName = product?.name || t("product.thisProduct");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Margin style={styles.back}>
          <BackButton />
        </Margin>
        <View style={styles.image}>
          <Image style={styles.image} source={{ uri: product?.image }} />

          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.5)", "#000"]}
            style={styles.gradient}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          >
            <Text mt={12} bold size={24} color={colors.white}>
              {product?.name}
            </Text>

            <Text size={14} color={colors.white}>
              {productSubtitle}
            </Text>
          </LinearGradient>
        </View>

        <Padding pl={24} pr={24} pt={16}>
          <Row justify="space-between">
            <Margin style={styles.block}>
              <Text size={14} bold>
                {t("product.price")}
              </Text>
              <Text>
                {product ? formatPrice(product.price, t("common.currencySymbol")) : ""}
              </Text>
            </Margin>

            <Margin style={styles.block}>
              <Text size={14} bold>
                {t("product.unit")}
              </Text>
              <Text>{product?.unit || t("common.oneItem")}</Text>
            </Margin>

            <Margin style={styles.block}>
              <Text size={14} bold>
                {t("product.stock")}
              </Text>
              <Text>{availability}</Text>
            </Margin>
          </Row>
          <Margin mt={16} mb={24} style={styles.bio}>
            <Text align="center">
              {product?.description ||
                t("product.descriptionFallback", { productName })}
            </Text>
          </Margin>

          <AppButton
            variant={EButtonVariants.SECONDARY}
            label={t("product.addToCart")}
            disabled={!product || availableQuantity === 0}
            onPress={() => {
              if (product) {
                dispatch(addProductToCart({ product }));
              }
            }}
          />
        </Padding>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 24,
  },
  block: { maxWidth: "30%" },
  bio: {
    backgroundColor: colors.borderGrey,
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
  },
  gradient: {
    position: "absolute",
    height: 100,
    width: "100%",
    bottom: 0,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: "flex-end",
    padding: 16,
  },
  back: {
    position: "absolute",
    left: 0,
    top: 24,
    zIndex: 1,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  image: {
    width: "100%",
    height: 400,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    borderTopRightRadius: 8,
  },
  list: { padding: 16, width: "100%" },
});
