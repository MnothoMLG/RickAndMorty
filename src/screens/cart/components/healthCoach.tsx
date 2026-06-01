import React, { FC, useMemo, useState } from "react";
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { Leaf, RefreshCw, Sparkles } from "lucide-react-native";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import { LinearGradient } from "expo-linear-gradient";
import { AppButton, Text } from "@components";
import { ICartItem } from "@constants/types";
import { useBasketHealthCoach, useTranslation } from "@hooks";
import { colors } from "@theme";

interface HealthCoachProps {
  cartItems: Array<ICartItem>;
  style?: StyleProp<ViewStyle>;
}

export const HealthCoach: FC<HealthCoachProps> = ({ cartItems, style }) => {
  const { t } = useTranslation();
  const [hasRequestedTips, setHasRequestedTips] = useState(false);
  const basket = useMemo(() => {
    return cartItems.flatMap((item) =>
      Array.from({ length: item.quantity }, () => item.product),
    );
  }, [cartItems]);
  const { data, isLoading, isFetching, isError, refetch } =
    useBasketHealthCoach(basket, false);
  const loading = hasRequestedTips && (isLoading || isFetching);
  const suggestions = useMemo(() => {
    if (!data) {
      return [];
    }

    const recommendations = data.recommendations ?? [];
    const highlights = data.highlights ?? [];

    if (recommendations.length) {
      return recommendations;
    }

    if (highlights.length) {
      return highlights;
    }

    return data.summary ? [data.summary] : [];
  }, [data]);
  const showTips = hasRequestedTips && !loading && suggestions.length > 0;
  const showEmptyState =
    hasRequestedTips &&
    !loading &&
    !showTips &&
    (isError || !suggestions.length);

  const getTips = () => {
    setHasRequestedTips(true);
    refetch();
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <View style={styles.iconBubble}>
          <Leaf
            width={25}
            height={25}
            strokeWidth={2.4}
            color={colors.success}
          />
        </View>
        <View style={styles.copy}>
          <Text style={styles.title}>{t("cart.healthCoachTitle")}</Text>
          <Text style={styles.subtitle}>{t("cart.healthCoachSubtitle")}</Text>
        </View>

        {showTips || loading || showEmptyState ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t("cart.healthCoachRefresh")}
            activeOpacity={0.72}
            disabled={loading}
            onPress={getTips}
            style={styles.refreshButton}
          >
            <RefreshCw
              width={24}
              height={24}
              strokeWidth={2.4}
              color={loading ? colors.borderGreyDark : colors.grey70}
            />
          </TouchableOpacity>
        ) : (
          <AppButton
            label={t("cart.healthCoachCta")}
            iconLeft={Sparkles}
            activeOpacity={0.82}
            disabled={!basket.length || loading}
            onPress={getTips}
            br={24}
            bold
            textSize={15}
            style={styles.cta}
          />
        )}
      </View>

      {loading ? (
        <View style={styles.loadingContent}>
          <ShimmerLine style={styles.shimmerWide} />
          <ShimmerLine style={styles.shimmerMedium} />
          <ShimmerLine style={styles.shimmerShort} />
        </View>
      ) : null}

      {showTips ? (
        <View style={styles.tips}>
          {suggestions.slice(0, 3).map((suggestion) => (
            <View key={suggestion} style={styles.tipRow}>
              <Text style={styles.bullet}>{"\u2022"}</Text>
              <Text style={styles.tipText}>{suggestion}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {showEmptyState ? (
        <Text style={styles.emptyText}>{t("cart.healthCoachEmpty")}</Text>
      ) : null}
    </View>
  );
};

const ShimmerLine = ({ style }: { style: StyleProp<ViewStyle> }) => {
  return (
    <ShimmerPlaceholder
      LinearGradient={LinearGradient}
      style={[styles.shimmer, style]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#DADFD1",
    backgroundColor: "#FFF9E9",
    padding: 18,
    marginTop: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBubble: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#DDF2D9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  copy: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    color: "#0A2113",
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "900",
  },
  subtitle: {
    color: "#5C6B5F",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    marginTop: 2,
  },
  cta: {
    height: 48,
    minWidth: 128,
    paddingHorizontal: 18,
    backgroundColor: "#008B24",
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContent: {
    marginTop: 26,
  },
  shimmer: {
    height: 18,
    borderRadius: 8,
    backgroundColor: "#F7F0D0",
    marginBottom: 14,
  },
  shimmerWide: {
    width: "94%",
  },
  shimmerMedium: {
    width: "84%",
  },
  shimmerShort: {
    width: "74%",
    marginBottom: 0,
  },
  tips: {
    marginTop: 22,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10,
  },
  bullet: {
    color: "#008B24",
    fontSize: 22,
    lineHeight: 25,
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    color: "#0A2113",
    fontSize: 17,
    lineHeight: 25,
    fontWeight: "500",
  },
  emptyText: {
    color: colors.grey70,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    marginTop: 18,
  },
});
