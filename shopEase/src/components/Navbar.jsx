function Navbar(){
    return(
    <nav className="navbar">
        <h2 className="logo">ShopEase</h2>
        <input type="text" placeholder="search for prodect"></input>
        <div className="navlink">
            <a>Home</a>
            <a>Login</a>
            <a>Cart</a>
        </div>
    </nav>
    )
}
export default Navbar;