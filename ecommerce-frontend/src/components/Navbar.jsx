function Navbar() {
  return (
    <div className="flex justify-between items-center p-5 shadow">
      <h1 className="text-2xl font-bold">E-Shop</h1>

      <div className="flex gap-6">
        <button>Home</button>
        <button>Cart</button>
        <button>Login</button>
      </div>
    </div>
  );
}

export default Navbar;
