// import { Route, Routes } from "react-router-dom";
// import { Cart, CategoryRegister, Home, Login, Menu, ProductRegister, Register } from "../containers";
// // import PrivateRoute from "./PrivateRoute";
// import { CompletePayment } from "../containers/payment";
// import { Checkout } from "../containers/checkout";
// import { UserLayout } from "../layout/UserLayout";
// import { AdminLayout } from "../layout/adminLaout";
// import { Admin } from "../containers/Admin";

// export function Router() {
//   return (
//     <Routes>
//       <Route path="/Home" element={<UserLayout />}>
//         <Route index element={<Home />} />
//         {/* <Route path="cardapio" element={<Menu />} /> */}
//       </Route>

//       <Router path="/admin" element={<AdminLayout/>}>
//         <Route path="admin/home" element={<Admin />} />
//       </Router>
//       <Route path="/" element={<Register />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/productRegister" element={<ProductRegister />} />
//       <Route path="/categoryRegister" element={<CategoryRegister />} />
//       <Route path="/carinho" element={<Cart />} />
//       <Route path="/payment" element={<CompletePayment />} />
//       <Route path="/checkout" element={<Checkout />} />
//       <Route path="cardapio" element={<Menu />} />
//     </Routes>
//   );
// }

import { Route, Routes } from "react-router-dom";
import { Cart, Home, Login, Menu, Register } from "../containers";
// import PrivateRoute from "./PrivateRoute";
import { ProductRegister } from '../containers/Admin/NewProducts'
import { CategoryRegister } from '../containers/Admin/categoryRegister'
import { CompletePayment } from "../containers/payment";
import { Checkout } from "../containers/checkout";
import { UserLayout } from "../layout/UserLayout";
import { AdminLayout } from "../layout/adminLaout";
import { EditProducts } from "../containers/Admin/EditProducts";
import { Orders } from "../containers/Admin/Orders";
import { Products } from "../containers/Admin/Products";

export function Router() {
  return (
    <Routes>
      <Route path="/Home" element={<UserLayout />}>
        <Route index element={<Home />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="Orders" element={<Orders />} />
        <Route path="ProductRegister" element={<ProductRegister />} />
        <Route path="CategoryRegister" element={<CategoryRegister />} />
        <Route path="EditProducts" element={<EditProducts />} />
        <Route path="Products" element={<Products />} />
      </Route>

      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/carinho" element={<Cart />} />
      <Route path="/payment" element={<CompletePayment />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/cardapio" element={<Menu />} />
    </Routes>
  );
}