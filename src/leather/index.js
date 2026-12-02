// Everything one catalogue needs: its chrome, its pages and its stylesheet.
import './styles.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import QuoteToast from './components/QuoteToast.jsx';
import Home from './pages/Home.jsx';
import Collections from './pages/Collections.jsx';
import Collection from './pages/Collection.jsx';
import Product from './pages/Product.jsx';
import Quote from './pages/Quote.jsx';
import Custom from './pages/Custom.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { PRODUCTS, CONTACT } from './data/catalogue.js';

export default {
  Header,
  Footer,
  QuoteToast,
  pages: { Home, Collections, Collection, Product, Quote, Custom, Contact, NotFound },
  PRODUCTS,
  CONTACT,
};
