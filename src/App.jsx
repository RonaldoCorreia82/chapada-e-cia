import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/ui/ScrollToTop'
import HomePage from './pages/HomePage'
import QuemSomosPage from './pages/QuemSomosPage'
import ChapadaPage from './pages/ChapadaPage'
import RoteirosPage from './pages/RoteirosPage'
import RoteiroDetailPage from './pages/RoteiroDetailPage'
import PacotesPage from './pages/PacotesPage'
import TransferPage from './pages/TransferPage'
import FAQPage from './pages/FAQPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ContatoPage from './pages/ContatoPage'

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="quem-somos" element={<QuemSomosPage />} />
            <Route path="a-chapada-diamantina" element={<ChapadaPage />} />
            <Route path="roteiros" element={<RoteirosPage />} />
            <Route path="roteiros/:slug" element={<RoteiroDetailPage />} />
            <Route path="pacotes" element={<PacotesPage />} />
            <Route path="transfer" element={<TransferPage />} />
            <Route path="faq" element={<FAQPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogPostPage />} />
            <Route path="contato" element={<ContatoPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}
