import { PriceTag } from "./PriceTag";
import { Badge } from "./Badge";


export const ProductCard = ( { name= "Snack name", price, discount=0, weight, img_url, badge, stock_qty=100 }) =>{

    if (stock_qty > 0) {
        return(
        <>
        <div className="productCard">
            <img src={img_url} alt={name} />
            <h3>
                {name} {discount > 0 && <span className="discountBadge">{discount}% Off</span>}
            </h3>
            <p>Price: <PriceTag price = {price} discount={discount}/></p>
            <p>Weight: {weight}</p>
            <div className="badge">
                <Badge badge={badge}/>
            </div>
        </div>
        </>

    )
    }
    
}