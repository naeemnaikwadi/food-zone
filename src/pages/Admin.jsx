import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { Bell } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Admin = () => {
  const [orders, setOrders] = useState([]);
  const [query, setQuery] = useState({ startDate: "", endDate: "", name: "", phone: "", status: "" });
  const [selected, setSelected] = useState(null);
  const [showNotif, setShowNotif] = useState(null);
  const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:7000";
  const [actionDone, setActionDone] = useState(false);
  const [deleteOrderId, setDeleteOrderId] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(`${baseURL}/api/orders`, { params: query });
      setOrders(data.orders);
      if (selected) {
        const updated = data.orders.find(o => o._id === selected._id);
        if (updated) setSelected(updated);
      }
    } catch (err) {
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchOrders();
    const socket = io(baseURL);
  
    socket.on("new-order", (payload) => {
      // 🔊 Play sound
      const audio = new Audio("/notification.mp3");
      audio.play().catch(err => console.log("Autoplay blocked:", err));
  
      // Show toast
      toast.success(`New order from ${payload.customer.name} - ₹${payload.totalPrice}`);
      
      // Add to notifications list
      const newNotification = {
        id: Date.now(),
        order: payload,
        timestamp: new Date(),
        read: false
      };
      setNotifications(prev => [newNotification, ...prev]);
      setShowNotif(payload);
      fetchOrders();
    });
  
    return () => socket.disconnect();
  }, []);
  

  const onExport = async () => {
    try {
      const params = new URLSearchParams(query).toString();
      const url = `${baseURL}/api/orders/export?${params}`;
      window.location.href = url;
    } catch (err) {
      toast.error("Export failed");
    }
  };

  const completeOrder = async (id, paymentMethod) => {
    try {
      await axios.patch(`${baseURL}/api/orders/${id}/status`, { action: "complete", paymentMethod });
      toast.success("Order completed");
      setActionDone(true);   // hide buttons
      fetchOrders();
    } catch (e) { toast.error(e?.response?.data?.error || "Failed"); }
  };
  
  const cancelOrder = async (id) => {
    const reason = prompt("Reason for cancellation?");
    if (!reason) return;
    try {
      await axios.patch(`${baseURL}/api/orders/${id}/status`, { action: "cancel", reason });
      toast.success("Order cancelled");
      setActionDone(true);   // hide buttons
      fetchOrders();
    } catch (e) { toast.error(e?.response?.data?.error || "Failed"); }
  };

  const deleteOrderById = async () => {
    if (!deleteOrderId.trim()) {
      toast.error("Please enter an order ID");
      return;
    }
    try {
      await axios.delete(`${baseURL}/api/orders/orderId/${deleteOrderId}`);
      toast.success("Order deleted successfully");
      setDeleteOrderId("");
      setShowDeleteModal(false);
      fetchOrders();
    } catch (e) { 
      toast.error(e?.response?.data?.error || "Failed to delete order"); 
    }
  };

  const deleteAllOrders = async () => {
    if (!window.confirm("Are you sure you want to delete ALL orders? This action cannot be undone.")) {
      return;
    }
    try {
      await axios.delete(`${baseURL}/api/orders`);
      toast.success("All orders deleted successfully");
      fetchOrders();
    } catch (e) { 
      toast.error(e?.response?.data?.error || "Failed to delete orders"); 
    }
  };

  const toggleNotificationPanel = () => {
    setShowNotificationPanel(!showNotificationPanel);
    // Mark all notifications as read when opening panel
    if (!showNotificationPanel) {
      setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
    }
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };
  

  return (
    <>
      <Navbar />
      <Toaster position="top-center" />
      {showNotif && (
        <div className="fixed top-24 right-4 bg-white border shadow-lg rounded-lg p-3 z-40">
          <div className="text-sm font-semibold">New order</div>
          <div className="text-xs text-gray-600">{showNotif.customer.name} • ₹{showNotif.totalPrice}</div>
         { /* <button
             className="px-3 py-1 border rounded bg-white hover:bg-gray-50"
             onClick={() => { setSelected(showNotif); setShowNotif(null); }}
           >
             View
           </button>*/}
        </div>
      )}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Delete Order</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Order ID to delete:
              </label>
              <input
                type="text"
                value={deleteOrderId}
                onChange={(e) => setDeleteOrderId(e.target.value)}
                placeholder="e.g., JD20241201143000"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteOrderId("");
                }}
                className="px-4 py-2 border border-gray-300 text-black rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={deleteOrderById}
                className="px-4 py-2 bg-red-600 text-black rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      {showNotificationPanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-96 max-h-96 overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-lg font-semibold">Notifications</h3>
              <div className="flex gap-2">
                <button
                  onClick={clearAllNotifications}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowNotificationPanel(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  No notifications
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => {
                      setSelected(notification.order);
                      setActionDone(false);
                      markNotificationAsRead(notification.id);
                      setShowNotificationPanel(false);
                    }}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="font-semibold text-sm">
                          New Order from {notification.order.customer.name}
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          ₹{notification.order.totalPrice} • {notification.timestamp.toLocaleTimeString()}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Order ID: {notification.order.orderId || notification.order.id}
                        </div>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
      <main className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Orders</h1>
         
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input value={query.startDate} onChange={(e)=>setQuery({ ...query, startDate: e.target.value })} type="date" className="border rounded px-3 py-2" />
          <input value={query.endDate} onChange={(e)=>setQuery({ ...query, endDate: e.target.value })} type="date" className="border rounded px-3 py-2" />
          <input value={query.name} onChange={(e)=>setQuery({ ...query, name: e.target.value })} placeholder="Filter by name" className="border rounded px-3 py-2" />
          <input value={query.phone} onChange={(e)=>setQuery({ ...query, phone: e.target.value })} placeholder="Filter by phone" className="border rounded px-3 py-2" />
          <select value={query.status} onChange={(e)=>setQuery({ ...query, status: e.target.value })} className="border rounded px-3 py-2">
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button onClick={fetchOrders} className="px-4 py-2 border rounded bg-blue text-black rounded">Apply Filters</button>
          <button onClick={onExport} className="px-4 py-2 border rounded">Download Excel</button>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2 border rounded bg-red-600 text-black hover:bg-red-700"
          >
            Delete Order
          </button>
          <button
            onClick={deleteAllOrders}
            className="px-4 py-2 border rounded bg-red-800 text-black hover:bg-red-900"
          >
            Delete All
          </button>
          <button
            aria-label="Notifications"
            onClick={toggleNotificationPanel}
            className="relative p-2 border rounded hover:bg-gray-50"
          >
            <Bell size={18} />
            {notifications.some(n => !n.read) && <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl shadow border">
            <div className="max-h-96 overflow-y-auto">
              <table className="w-full text-sm table-fixed">
                <thead className="bg-gray border border-gray-300 rounded sticky top-0">
                  <tr>
                    <th className="p-3 text-left w-40">Date</th>
                    <th className="p-3 text-left w-36">Customer</th>
                    <th className="p-3 text-left w-32">Phone</th>
                    <th className="p-3 text-left w-24">Total</th>
                    <th className="p-3 text-left w-24">Status</th>
                    <th className="p-3 text-left w-28">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id} className="border-t">
                      <td className="p-3 whitespace-nowrap">{new Date(o.createdAt).toLocaleString()}</td>
                      <td className="p-3 truncate">{o.customer?.name}</td>
                      <td className="p-3 truncate">{o.customer?.phone}</td>
                      <td className="p-3 whitespace-nowrap">₹{Number(o.totalPrice).toFixed(2)}</td>
                      <td className="p-3 capitalize">
                        {o.status === 'completed' && (
                          <button className="px-3 py-1 border rounded text-white hover:bg-gray"
                          style={{ background: "#59AC77" }}>Completed</button>
                        )}
                        {o.status === 'cancelled' && (
                          <button className="px-3 py-1 border rounded text-white hover:bg-gray"
                          style={{ background: "#F72C5B" }}>Cancelled</button>
                        )}
                        {o.status === 'new' && (
                          <button className="px-3 py-1 border rounded text-black hover:bg-gray"
                          style={{ background: "#FFB823" }}>New</button>
                        )}
                      </td>
                      <td className="p-3">
                        <button
                          className="px-3 py-1 border rounded bg-white hover:bg-gray-50"
                          onClick={() => { setSelected(o); setActionDone(false); }}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td className="p-4 text-center text-gray-500" colSpan="6">No orders</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {orders.length > 6 && (
              <div className="p-3 text-center text-sm text-gray-500 border-t">
                Showing {orders.length} orders. Scroll to see all.
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow border p-4 min-h-[200px] max-h-[80vh] overflow-y-auto">
          <h3 className="text-lg font-semibold mb-3">Order Details</h3>
            {!selected && <p className="text-sm text-gray-500">Select an order to view details</p>}
            {selected && (
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-500">Order ID</div>
                  <div className="font-mono text-xs break-all">{selected.orderId || selected._id}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Customer</div>
                  <div className="font-semibold">{selected.customer?.name}</div>
                  <div className="text-sm">{selected.customer?.phone} {selected.customer?.altPhone ? ` / ${selected.customer?.altPhone}` : ''}</div>
                  <div className="text-sm text-gray-700">{selected.customer?.address}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Items</div>
                  <ul className="list-disc pl-5 text-sm">
                    {selected.items.map(i => (
                      <li key={i.id}>{i.name} x{i.qty} — ₹{i.price}</li>
                    ))}
                  </ul>
                  <div className="mt-2 font-semibold">Total: ₹{Number(selected.totalPrice).toFixed(2)}</div>
                </div>
                <div className="text-sm">Status: <span className="capitalize font-semibold">{selected.status}</span></div>
                {selected.status === 'completed' && selected.paymentMethod && (
                  <div className="text-xs text-green-700">Paid via {selected.paymentMethod.toUpperCase()}</div>
                )}
                {selected.status === 'cancelled' && selected.cancelReason && (
                  <div className="text-xs text-red-700">Reason: {selected.cancelReason}</div>
                )}
           {(selected.status === 'pending' || selected.status === 'new') && !actionDone && (
  <div className="flex gap-2 pt-2 border-t">
    <div className="flex items-center gap-2">
      <button
      style={{ background: "#78C841" }}
        onClick={() => completeOrder(selected._id, 'upi')}
        className="px-3 py-1  border text-black rounded text-sm"
      >
        Complete (UPI)
      </button>
      <button
      style={{ background: "#78C841" }}
        onClick={() => completeOrder(selected._id, 'cash')}
        className="px-3 py-1 bg-green border text-black rounded text-sm"
      >
        Complete (Cash)
      </button>
    </div>
    <button
      onClick={() => cancelOrder(selected._id)}
      className="px-3 py-1 border bg-red  text-white rounded text-sm ml-auto"
    >
      Cancel Order
    </button>
  </div>
)}



              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Admin;


