export const Badge =({badge})=>{
    return(
        <>
            <span className="badge">
                {badge == "BestSeller" ? "Best Seller" : "New"}
            </span>
        </>
    )
}