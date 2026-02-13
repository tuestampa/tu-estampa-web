import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Home from "@/modules/home/pages/home";
import AppLayout from "@/modules/shared/components/layout/app-layouts";
import AuthLayout from "@/modules/auth/components/layout/auth-layout";
import Register from "@/modules/auth/pages/register";
import Login from "../auth/pages/login";
import { GuestAccess } from "../auth/pages/GuestAccess";
import GuestOnlyRoute from "./components/guest-only-route";
import ShippingInfo from "../shipping-info/pages/shipping-info";
import Products from "../products/pages/products";
import DesignIdeas from "../design-ideas/pages/designideas";
import ProductsOffers from "../products/pages/products-offers";
import Profile from "../my-account/pages/profile/profile";
import MyAccountLayout from "../my-account/components/layout/my-account-layout";
import ProtectedRoute from "./components/protected-route";
import Addresses from "../my-account/pages/addresses/addresses";
import AddressesCreate from "../my-account/pages/addresses/addresses-create";
import Help from "../helps/pages/help";
import Conversations from "../my-account/pages/conversations/conversations";
import Favorites from "../my-account/pages/favorites/favorites";
import Shipping from "../my-account/pages/shipping/shipping";
import ProductDetails from "../products/pages/product-details";
import CheckoutV2 from "../checkout/pages/checkout-v2";
import CheckoutV3 from "../checkout/pages/checkout-v3";
import Orders from "../my-account/pages/orders/orders";
import StoreProducts from "../products/pages/store-products";
import PostPayment from "../checkout/pages/post-payment";
import VerifyEmail from "../auth/pages/verify-email";
import EmailNotVerified from "../auth/pages/email-not-verified";
import { GoogleLogin } from "@/modules/auth/pages/google-login";
import NotFound from "@/modules/shared/pages/not-found";
import ForgotPassword from "@/modules/auth/pages/forgot-password";
import ResetPassword from "@/modules/auth/pages/reset-password";
import EmptyShoppingCart from "@/modules/shopping-cart/pages/empty-shopping-cart";
import ProductsDetails from "@/modules/listings/pages/products-details";
import ListingProducts from "@/modules/listings/pages/products";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<AppLayout />}>
        <Route path="" element={<Home />} />
        <Route path="/acceder" element={<GuestAccess />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/email-no-verificado" element={<EmailNotVerified />} />
        <Route path="/envios" element={<ShippingInfo />} />
        <Route path="/ofertas" element={<ProductsOffers />} />
        <Route path="/comprar" element={<Products />} />
        <Route path="/comprar/:name" element={<Products />} />
        <Route path="/producto/:id" element={<ProductDetails />} />
        <Route path="/listings/productos" element={<ListingProducts />} />
        <Route path="/listings/productos/:id" element={<ProductsDetails />} />
        <Route
          path=":orderNumber/checkout"
          element={<ProtectedRoute element={<CheckoutV2 />} />}
        />
        <Route
          path="/carritos-de-compra/:shoppingCartId/checkout"
          element={<ProtectedRoute element={<CheckoutV3 />} />}
        />
        <Route
          path="/carrito-vacio"
          element={<ProtectedRoute element={<EmptyShoppingCart />} />}
        />
        <Route
          path="/checkout/:orderId"
          element={
            <ProtectedRoute
              element={<div className="text-center">El post checkout</div>}
            />
          }
        />
        <Route
          path="/checkout/pago"
          element={<ProtectedRoute element={<PostPayment />} />}
        />
        <Route path="/ideas-de-diseno" element={<DesignIdeas />} />
        <Route path="/ayuda" element={<Help />} />
        <Route path="/tiendas/:name/:id" element={<StoreProducts />} />

        <Route
          path="/mi-cuenta"
          element={<ProtectedRoute element={<MyAccountLayout />} />}
        >
          <Route path="perfil" element={<Profile />} />
          <Route path="direcciones" element={<Addresses />} />
          <Route
            path="direcciones/crear-direccion"
            element={<AddressesCreate />}
          />
          <Route path="pedidos" element={<Orders />} />
          <Route path="preguntas" element={<Conversations />} />
          <Route path="mis-envios" element={<Shipping />} />
          <Route path="favoritos" element={<Favorites />} />
        </Route>

        <Route path="" element={<GuestOnlyRoute element={<AuthLayout />} />}>
          <Route path="registro" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route path="/google" element={<GoogleLogin />} />
          <Route path="olvide-mi-contrasena" element={<ForgotPassword />} />
          <Route path="restablecer-contrasena" element={<ResetPassword />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </>,
  ),
);
