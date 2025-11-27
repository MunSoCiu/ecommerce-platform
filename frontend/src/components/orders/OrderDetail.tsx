export default function OrderDetail({ order }: { order: any }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <p className="font-semibold mb-2">
        Địa chỉ: <span className="font-normal">{order.shippingAddress}</span>
      </p>
      <p className="mb-3">
        Phương thức thanh toán:{" "}
        <span className="font-medium">{order.paymentMethod}</span>
      </p>

      <div className="border-t pt-3">
        <h3 className="font-semibold mb-2">Sản phẩm</h3>
        <ul className="divide-y divide-gray-200">
          {order.items.map((item: any) => (
            <li key={item.id} className="flex justify-between py-2">
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <span>{item.price.toLocaleString()}₫</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-right mt-4 font-semibold text-lg">
        Tổng cộng: {order.totalAmount.toLocaleString()}₫
      </div>
    </div>
  );
}
