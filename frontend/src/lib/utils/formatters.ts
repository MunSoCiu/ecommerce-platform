export const formatPrice = (value: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    value
  );
export const formatNumber = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value);
