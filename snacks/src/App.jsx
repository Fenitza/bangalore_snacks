import './App.css'
import { Layout } from './Layout'
import { Header } from './Header'
import { ProductCard } from './ProductCard'

function App() {
  const product = {
    price: 50,
    discount: 15,
    stock_qty: 10,
    weight: "1 kg",
    badge: "BestSeller",
};
  return (
    <>
    <div className="layout">
      <Layout>
        <Header />
        <div className="productGrid">
          <ProductCard name="Mixture" price={50}  stock_qty={100} weight="1 kg" img_url="/snack1.webp" />
          <ProductCard name="Murukku"  stock_qty={80} weight="0.5 kg" img_url="/snack2.jpg" />
          <ProductCard name="Boondi" price={50} discount={20} stock_qty={100} weight="1 kg" img_url="/snack3.jpg"  />
          <ProductCard name="Kara Sev" img_url="/snack4.jpg" {...product} />
          <ProductCard name="Murukku" price={50} discount={30} stock_qty={100} weight="1 kg" img_url="/snack5.jpg"  />
          <ProductCard  price={50} discount={0} stock_qty={10} weight="1 kg"  badge="BestSeller"/>
        </div>
      </Layout>
    </div>
    
    </>
  )
}

export default App
