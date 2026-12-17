# About
This is a small project to display the products of the Bangalore snacks store using the concepts of React components with props and children, defining sensible default in destructuring signatures and usage of conditional rendering.

# Technologies Used

- React 19
- Vite
- JavaScript
- HTML and CSS

# Early return for out of stock

- Determining the out of stock using early return and shows only products having stock.

    if (stock_qty > 0) {
        return(
            //return body here
        )
    }

# Usage of children
- Layout.jsx uses { children } to display the main section of the page.

# Ternary operator & && operator
- badge is choosed based on the ternary operator in Badge.jsx
  # {badge == "BestSeller" ? "Best Seller" : "New"}

- && operator is used in PriceTag.jsx to check whether discount is there or not and then the operation begins
  # {discount > 0 ? (
  #                  <>
  #                      <span className="originalPrice">₹{price.toFixed(2)}</span>
  #                      <span className="discountedPrice">₹{discountedPrice.toFixed(2)}</span>
  #                  </>
  #             ) : (
  #                  <span className="regularPrice">₹{price.toFixed(2)}</span>
  #             )} 

# Product Card examples 
Default props in ProductCard.jsx:
## { name= "Snack name", price=50, discount=0, weight, img_url= "/snack6.jpg", badge, stock_qty=100 }

1. <ProductCard name="Mixture" price={50}  stock_qty={100} weight="1 kg" img_url="/snack1.webp">        
    Defaulted props: discount, badge, stock_qty

2. <ProductCard name="Murukku"  stock_qty={80} weight="0.5 kg" img_url="/snack2.jpg" />
    Defaulted props: price, discount, badge

3.  <ProductCard name="Boondi" price={50} discount={20} stock_qty={100} weight="1 kg" img_url="/snack3.jpg"  />
    Defaulted props: price, discount, badge

4.  <ProductCard name="Kara Sev" img_url="/snack4.jpg" {...product} />
    Spread operator is used

5.  <ProductCard name="Murukku" price={50} discount={30} stock_qty={100} weight="1 kg" img_url="/snack5.jpg"  />
    Defaulted props: badge is choosed based on the ternary operator in Badge.jsx
  # {badge == "BestSeller" ? "Best Seller" : "New"}


6.  <ProductCard  price={50} discount={0} stock_qty={10} weight="1 kg"  badge="BestSeller" />
=> Defaulted props: img_url, name

