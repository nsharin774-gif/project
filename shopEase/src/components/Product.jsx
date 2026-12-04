
function Product(){
    return(
        <div className="product-list">
            <div className="product-cart1">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKB6Z5gdYYql99OlusfuCko8T0TPVKlHdWil4Iqg6p_g&s=10" alt="headphone"></img>
                <h3>Wireless Headphones</h3>
                <p className="price"><b>₹1000</b></p>
                <button>Add to cart</button>
            </div>

            <div className="product-cart2">
                <img src="https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw45f1f0f1/images/Titan/Catalog/1797KL02F_1.jpg?sw=600&sh=600" alt="headphone"></img>
                <h3>Branded Watches </h3>
                <p className="price"><b>₹ 7000</b></p>
                <button>Add to cart</button>
            </div>

            <div className="product-cart3">
                <img src="https://www.walkaroo.in/cdn/shop/files/SGE24001-White-tan_f13bbfa4-938d-45d7-89f9-cf9748dde12a.jpg?v=1786511603&width=1600" alt="headphone"></img>
                <h3>Branded Shoes</h3>
                <p className="price"><b>₹ 5000</b></p>
                <button>Add to cart</button>
            </div>

            <div className="product-cart4">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKCpcIkm857W8oJ4TwvM0_A2q4gAP19mzCEd4t17v6Iw&s=10" alt="headphone"></img>
                <h3>Traveling Bags</h3>
                <p className="price"><b>₹ 6000</b></p>
                <button>Add to cart</button>
            </div>
        </div>
    );
}
export default Product;