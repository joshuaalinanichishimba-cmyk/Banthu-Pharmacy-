import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Seo } from './components/Seo';
import Home from './pages/Home';
import Products from './pages/Products';
import Branches from './pages/Branches';
import Contact from './pages/Contact';
import Institutional from './pages/Institutional';
import Faq from './pages/Faq';
import { About, Services, Community, Privacy, Terms, Supplier, NotFound } from './pages/Information';
export default function App(){return <Layout><Seo/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/products" element={<Products/>}/><Route path="/services" element={<Services/>}/><Route path="/institutional-supply" element={<Institutional/>}/><Route path="/supplier-enquiries" element={<Supplier/>}/><Route path="/branches" element={<Branches/>}/><Route path="/community" element={<Community/>}/><Route path="/faq" element={<Faq/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="/terms" element={<Terms/>}/><Route path="*" element={<NotFound/>}/></Routes></Layout>}
