import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { selectOrdersList } from '../../features/orders/selectors';
import { selectAllProducts } from '../../features/products/selectors';
import { updateOrderStatus } from '../../features/orders/ordersSlice';
import type { Order } from '../../types/order';

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export default function OrderList(): React.JSX.Element {
  const orders = useAppSelector(selectOrdersList);
  const products = useAppSelector(selectAllProducts);
  const dispatch = useAppDispatch();

  const getProductNames = (productIds: string[]): string => {
    const names = productIds
      .map((id) => products.find((p) => p.id === id)?.name)
      .filter(Boolean);
    return names.length > 0 ? names.join(', ') : `${productIds.length} item(s)`;
  };

  return (
    <div className="page order-list-page">
      <header className="order-list-header">
        <h1 className="order-list-title">Order List</h1>
        <p className="order-list-subtitle">View and manage your orders.</p>
      </header>

      <div className="order-list-table-scroll">
        {orders.length === 0 ? (
          <p className="order-list-empty">No orders yet. Send items from the Send Item page to create orders.</p>
        ) : (
          <table className="order-list-table">
            <thead>
              <tr>
                <th className="order-list-th">Order ID</th>
                <th className="order-list-th">Date</th>
                <th className="order-list-th">Recipient</th>
                <th className="order-list-th">Email</th>
                <th className="order-list-th">Items</th>
                <th className="order-list-th">Status</th>
                <th className="order-list-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...orders].reverse().map((order) => (
                <tr key={order.id} className="order-list-row">
                  <td className="order-list-td order-list-td--id">{order.id.slice(0, 8)}</td>
                  <td className="order-list-td">{formatDate(order.createdAt)}</td>
                  <td className="order-list-td">{order.recipient?.name ?? '—'}</td>
                  <td className="order-list-td">{order.recipient?.email ?? '—'}</td>
                  <td className="order-list-td order-list-td--items">{getProductNames(order.productIds)}</td>
                  <td className="order-list-td">
                    <span className={`order-list-badge order-list-badge--${order.status}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="order-list-td">
                    <select
                      className="order-list-status-select"
                      value={order.status}
                      onChange={(e) =>
                        dispatch(
                          updateOrderStatus({
                            id: order.id,
                            status: e.target.value as Order['status'],
                          })
                        )
                      }
                      aria-label="Update status"
                    >
                      <option value="pending">Pending</option>
                      <option value="sent">Sent</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
