export const dummyData = {
  stats: [
    { title: 'Total Users', value: '12,345', icon: '👥', change: '+12%' },
    { title: 'Revenue', value: '$45,678', icon: '💰', change: '+8%' },
    { title: 'Orders', value: '1,234', icon: '📦', change: '+15%' },
    { title: 'Growth %', value: '23%', icon: '📈', change: '+5%' },
  ],
  revenueTrend: [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 3000 },
    { month: 'Mar', value: 5000 },
    { month: 'Apr', value: 4500 },
    { month: 'May', value: 6000 },
    { month: 'Jun', value: 5500 },
  ],
  monthlyOrders: [
    { month: 'Jan', value: 120 },
    { month: 'Feb', value: 150 },
    { month: 'Mar', value: 180 },
    { month: 'Apr', value: 200 },
    { month: 'May', value: 220 },
    { month: 'Jun', value: 250 },
  ],
  userDistribution: [
    { name: 'Desktop', value: 60, fill: '#8884d8' },
    { name: 'Mobile', value: 30, fill: '#82ca9d' },
    { name: 'Tablet', value: 10, fill: '#ffc658' },
  ],
  transactions: [
    { id: 'ORD001', customer: 'John Doe', amount: '$120', status: 'Completed' },
    { id: 'ORD002', customer: 'Jane Smith', amount: '$250', status: 'Pending' },
    { id: 'ORD003', customer: 'Bob Johnson', amount: '$80', status: 'Failed' },
    { id: 'ORD004', customer: 'Alice Brown', amount: '$300', status: 'Completed' },
  ],
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Inactive' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Active' },
  ],
  orders: [
    { id: 'ORD001', customer: 'John Doe', product: 'Laptop', amount: '$1200', status: 'Completed' },
    { id: 'ORD002', customer: 'Jane Smith', product: 'Phone', amount: '$800', status: 'Pending' },
  ],
  products: [
    { id: 1, name: 'Laptop', price: '$1200', stock: 50, category: 'Electronics' },
    { id: 2, name: 'Phone', price: '$800', stock: 30, category: 'Electronics' },
  ],
};