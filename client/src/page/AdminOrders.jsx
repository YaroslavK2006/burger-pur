import React, { useEffect, useState } from 'react';
import useCrud from '../hooks/useCrud';
import useModal from '../hooks/useModal';
import Modal from '../components/modal/Modal';

const AdminOrders = () => {
  const {
    items: orders,
    fetchAll,
    updateItem,
    loading,
    error,
    clearError,
  } = useCrud('orders');

  const { isOpen, open, close } = useModal();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const openOrder = (order) => {
    setSelectedOrder(order);
    open();
  };

  const handleStatusChange = async (order, newStatus) => {
    const result = await updateItem(order.id_orders, { id_status: newStatus });
    if (result.success) fetchAll();
  };

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const renderClientInfo = (order) => {
    if (order.User) {
      return (
        <>
          {order.User.name} <br />
          {order.User.phone} <br />
          {order.User.email}
        </>
      );
    }

    const c = order.OrderCustomer;
    return (
      <>
        {c?.name || 'Гость'} <br />
        {c?.phone} <br />
        {c?.email || '—'} <br />
        {c?.address ? `Адрес: ${c.address}` : ''}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-6">Заказы</h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 flex justify-between items-center">
            <span>{error}</span>
            <button onClick={clearError} className="text-red-500 hover:text-red-700">×</button>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-16">Нет заказов</div>
          ) : (
            <table className="w-full table-fixed">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-left w-[120px]">ID</th>
                  <th className="px-6 py-4 text-left w-[200px]">Клиент</th>
                  <th className="px-6 py-4 text-left w-[200px]">Состав заказа</th>
                  <th className="px-6 py-4 text-left w-[130px]">Статус</th>
                  <th className="px-6 py-4 text-right w-[100px]">Действия</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order.id_orders}>
                    <td className="px-6 py-4 font-semibold">{order.id_orders}</td>

                    <td className="px-6 py-4 text-sm text-gray-700 leading-5">
                      {renderClientInfo(order)}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {Array.isArray(order.orders)
                        ? order.orders.map((o) => `${o.name} ×${o.quantity}`).join(', ')
                        : '-'}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      <select
                        className="border rounded-lg px-2 py-1"
                        value={order.id_status}
                        onChange={(e) => handleStatusChange(order, e.target.value)}
                      >
                        <option value="1">Новый</option>
                        <option value="2">Готовится</option>
                        <option value="3">В пути</option>
                        <option value="4">Завершён</option>
                        <option value="5">Отменён</option>
                      </select>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => openOrder(order)}
                        className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50"
                      >
                        ➤
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <Modal isOpen={isOpen} onClose={close}>
          {selectedOrder && (
            <div className="p-6 max-w-md w-full">
              <h2 className="text-xl font-bold mb-4">
                Заказ #{selectedOrder.id_orders}
              </h2>

              <div className="space-y-3 text-gray-800">

                <p><b>Комментарий:</b> {selectedOrder.comment || 'Нет'}</p>

                <p><b>Статус:</b> {selectedOrder.Status?.name}</p>

                <div>
                  <p className="font-semibold mb-1">Состав заказа:</p>
                  <ul className="list-disc pl-5">
                    {selectedOrder.orders?.map((item, idx) => (
                      <li key={idx}>
                        {item.name} — {item.quantity} шт.
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t mt-3">
                  <p className="font-semibold mb-1">Клиент:</p>

                  {selectedOrder.User ? (
                    <>
                      <p><b>Имя:</b> {selectedOrder.User.name}</p>
                      <p><b>Телефон:</b> {selectedOrder.User.phone}</p>
                      <p><b>Email:</b> {selectedOrder.User.email}</p>
                    </>
                  ) : (
                    <>
                      <p><b>Имя:</b> {selectedOrder.OrderCustomer?.name}</p>
                      <p><b>Телефон:</b> {selectedOrder.OrderCustomer?.phone}</p>
                      <p><b>Email:</b> {selectedOrder.OrderCustomer?.email || '—'}</p>
                      <p><b>Адрес:</b> {selectedOrder.OrderCustomer?.address || '—'}</p>
                    </>
                  )}
                </div>

              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={close}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl"
                >
                  Закрыть
                </button>
              </div>
            </div>
          )}
        </Modal>

      </div>
    </div>
  );
};

export default AdminOrders;
