// Simulated data sources (in production: database, external APIs, etc.)

const users = {
  // Simulate a user database
  default: { name: 'Guest User', role: 'Visitor' }
};

// Get or create user
function getCurrentUser(userId) {
  if (!users[userId]) {
    // Create new user
    const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank'];
    const roles = ['Developer', 'Designer', 'Manager', 'Analyst'];

    users[userId] = {
      name: names[Math.floor(Math.random() * names.length)],
      role: roles[Math.floor(Math.random() * roles.length)]
    };
  }

  return users[userId];
}

// Simulate async database query for user stats
async function getUserStats(userId) {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 100));

  // Return random stats (in production: actual database query)
  return {
    views: Math.floor(Math.random() * 10000),
    posts: Math.floor(Math.random() * 100),
    lastLogin: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()
  };
}

// Simulate async external API call
async function fetchProductData() {
  // Simulate API latency
  await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200));

  const products = [
    { product: 'Laptop Pro', price: 1299.99 },
    { product: 'Wireless Mouse', price: 49.99 },
    { product: 'Mechanical Keyboard', price: 149.99 },
    { product: '4K Monitor', price: 599.99 },
    { product: 'USB-C Hub', price: 79.99 }
  ];

  const selected = products[Math.floor(Math.random() * products.length)];

  return {
    ...selected,
    stock: Math.floor(Math.random() * 100),
    fetchedAt: new Date().toLocaleTimeString()
  };
}

module.exports = {
  getCurrentUser,
  getUserStats,
  fetchProductData
};
