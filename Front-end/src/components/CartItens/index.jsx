import { useCart } from "../../hooks/CartContext";
import { Table } from "../index";
import { formatNumber } from "../../utils/formatMoney.js";
import { ButtonGroup, ProductImage, TrashIcon } from "./styles.js";
import Trash from "../../assets/trash.svg";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";

export function CartItens() {
  const { cartProducts, increaseProduct, decreaseProduct, deleteProduct } = useCart();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (cartProducts.length > 0) {
      setCart(cartProducts);
    } else {
      console.warn("⚠️ Carrinho está vazio. Tentando recuperar do localStorage...");
      const storedCart = localStorage.getItem("hamburguer:cartInfo");
      if (storedCart && storedCart !== "[]") {
        setCart(JSON.parse(storedCart));
        console.log("📦 Carrinho recuperado do localStorage:", JSON.parse(storedCart));
      }
    }
  }, [cartProducts]);

  return (
    <Table.Root>
      <Table.Header>
        <Table.Tr>
          <Table.Th></Table.Th>
          <Table.Th>Itens</Table.Th>
          <Table.Th>Preço</Table.Th>
          <Table.Th>Quantidade</Table.Th>
          <Table.Th>Total</Table.Th>
          <Table.Th></Table.Th>
        </Table.Tr>
      </Table.Header>
      <Table.Body>
        {cart.length > 0 ? (
          cart.map((product) => (
            <Table.Tr key={product.id}>
              <Table.Td>
                <ProductImage src={product.path} alt="Imagem" />
              </Table.Td>
              <Table.Td>{product.name}</Table.Td>
              <Table.Td className="price">{formatNumber(product.price)}</Table.Td>
              <Table.Td className="quantity">
                <ButtonGroup>
                  <button onClick={() => decreaseProduct(product.id)}>-</button>
                  {product.quantity}
                  <button onClick={() => increaseProduct(product.id)}>+</button>
                </ButtonGroup>
              </Table.Td>
              <Table.Td className="total">{formatNumber(product.quantity * product.price)}</Table.Td>
              <Table.Td>
                <TrashIcon src={Trash} alt="Image" onClick={() => deleteProduct(product.id)}></TrashIcon>
              </Table.Td>
            </Table.Tr>
          ))
        ) : (
          <Table.Tr>
            <Table.Td className="carrinho">O carrinho está vazio</Table.Td>
            <Table.Td className="productCartAdd" onClick={() => navigate("/home")}>
              Adicionar produtos no carrinho
            </Table.Td>
          </Table.Tr>
        )}
      </Table.Body>
    </Table.Root>
  );
}

export default CartItens;