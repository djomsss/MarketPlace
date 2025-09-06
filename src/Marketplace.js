import React, { createContext, useContext, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Drawer,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';

// simple product dataset
const PRODUCTS = [
  { id: 'p1', name: 'Wireless Headphones', price: 49.99, image: 'https://i.pinimg.com/1200x/39/7c/46/397c46d4e588bc909742bb53229ae6eb.jpg' },
  { id: 'p2', name: 'Smart Watch', price: 89.99, image: 'https://i.pinimg.com/736x/d8/45/93/d84593f11394d5f4b0b6c6513f393a40.jpg' },
  { id: 'p3', name: 'Portable Speaker', price: 39.99, image: 'https://i.pinimg.com/736x/26/2e/8e/262e8e3573daeb4a523fa9f4a134124f.jpg' },
  { id: 'p4', name: 'Gaming Mouse', price: 29.99, image: 'https://i.pinimg.com/736x/7e/d3/60/7ed3600aff4d7786fee4283813542948.jpg' },
  { id: 'p5', name: 'Mechanical Keyboard', price: 69.99, image: 'https://i.pinimg.com/736x/77/92/a8/7792a8203df47dc4046e7989650bdfaa.jpg' },
];

// ---------------- CART CONTEXT ----------------
const CartContext = createContext();
export function useCart() { return useContext(CartContext); }

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // {productId, product, qty}

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        return [...prev, { productId: product.id, product, qty: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const totalCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalCount }}>
      {children}
    </CartContext.Provider>
  );
}

// ---------------- PRODUCT CARD ----------------
function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <Card>
      <CardMedia component="img" height="140" image={product.image} alt={product.name} />
      <CardContent>
        <Typography variant="subtitle1">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => addToCart(product)}>
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}

// ---------------- CART DRAWER ----------------
function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((s, it) => s + it.qty * it.product.price, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 2 }}>
        <Typography variant="h6">Cart</Typography>
        <List>
          {cart.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              Cart is empty
            </Typography>
          )}
          {cart.map(item => (
            <React.Fragment key={item.productId}>
              <ListItem
                secondaryAction={
                  <IconButton edge="end" onClick={() => removeFromCart(item.productId)} aria-label="remove">
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={`${item.product.name} x ${item.qty}`}
                  secondary={`$${(item.product.price * item.qty).toFixed(2)}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>

        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1">Total: ${total.toFixed(2)}</Typography>
        </Box>
      </Box>
    </Drawer>
  );
}

// ---------------- MAIN MARKETPLACE UI ----------------
export default function Marketplace({ openCart, setOpenCart }) {
  const { totalCount } = useCart();

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Simple Marketplace</Typography>
          <IconButton color="inherit" onClick={() => setOpenCart(true)} aria-label="cart">
            <Badge badgeContent={totalCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Grid container spacing={2}>
          {PRODUCTS.map(p => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </Box>
  );
}
