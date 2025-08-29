import { useSelector } from "react-redux";
import WishlistItem from "../Components/WishlistItem";

const Wishlist = () => {
  const wishlist = useSelector((state) => state.wishlist);
  const items = useSelector((state) => state.items);

  const finalItems = items.filter((item) => wishlist.includes(item.id));

  return (
    <main>
      <div className="mywishlist">
        <h2>My Wishlist</h2>
      </div>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItems.length === 0 ? (
            <h2>Wishlist is Empty</h2>
          ) : (
            finalItems.map((item) => <WishlistItem key={item.id} item={item} />)
          )}
        </div>
      </div>
    </main>
  );
};

export default Wishlist;