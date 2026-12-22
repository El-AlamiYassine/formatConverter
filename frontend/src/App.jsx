import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Converter from './components/Converter';
import Features from './components/Features';
import Footer, { About } from './components/Footer';

export default function App() {
  return (<><Navbar /><main><Hero /><Converter /><Features /><About /></main><Footer /></>);
}
