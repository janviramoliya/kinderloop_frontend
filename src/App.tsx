import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetMeQuery } from "@/features/auth/authApi";
import { useGetWishlistQuery } from "@/features/wishlist/wishlistApi";
import { loginSuccess, logout } from "@/features/auth/authSlice";
import {
  setWishlistItems,
  clearWishlist,
} from "@/features/wishlist/wishlistSlice";
import type { RootState } from "@/store";

const App = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(
    (state: RootState) => !!state.auth.userId
  );

  const { data, error } = useGetMeQuery();
  const { data: wishlistData } = useGetWishlistQuery(undefined, {
    skip: !isAuthenticated, // Only fetch wishlist if user is authenticated
  });

  useEffect(() => {
    if (data && data.user) {
      dispatch(
        loginSuccess({
          role: data.user.role, // Backend JWT uses 'role', not 'userType'
          userId: data.user.userId,
          email: data.user.email,
        })
      );
    } else if (error) {
      dispatch(logout());
      dispatch(clearWishlist()); // Clear wishlist when user logs out
    }
  }, [data, error, dispatch]);

  // Update wishlist in Redux when data is fetched
  useEffect(() => {
    if (wishlistData && isAuthenticated) {
      console.log("Updating wishlist in Redux:", wishlistData);
      dispatch(setWishlistItems(wishlistData));
    }
  }, [wishlistData, dispatch, isAuthenticated]);

  // Clear wishlist when user logs out
  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(clearWishlist());
    }
  }, [isAuthenticated, dispatch]);

  return (
    <div>
      <Navbar />
      <AppRoutes />
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastClassName={() =>
          "bg-white text-gray-800 border-l-4 border-emerald-500 shadow-lg px-4 py-3 rounded-md inline-block max-w-xs sm:max-w-sm md:max-w-md"
        }
      />
    </div>
  );
};

export default App;
