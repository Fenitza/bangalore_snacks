export const PriceTag = ({ price, discount }) => {
    const discountedPrice = price - (price * discount / 100);
    return (
        <>
            <span className="priceTag">
                {discount > 0 ? (
                    <>
                        <span className="originalPrice">₹{price.toFixed(2)}</span>
                        <span className="discountedPrice">₹{discountedPrice.toFixed(2)}</span>
                    </>
                ) : (
                    <span className="regularPrice">₹{price.toFixed(2)}</span>
                )}
            </span>
        </>
    )
}
