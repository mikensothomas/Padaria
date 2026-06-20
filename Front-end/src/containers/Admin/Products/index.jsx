import { useEffect, useState } from "react"
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import api from "../../../services";
import { Container, EditButton, ImagemProducts, ReomveButton, Button } from "./styles";
import { formatNumber } from "../../../utils/formatMoney";
import { CheckCircle, Pencil, Trash, XCircle } from "@phosphor-icons/react";
import { useNavigate } from "react-router";

export function Products() {
    const [products, setProducts] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        async function loadProducts() {
            const { data } = await api.get('/getProducts')

            setProducts(data)
            console.log("Todos os produtos", data)
        }
        loadProducts()
    }, []);

    function isOfert(ofert) {
        if (ofert) {
            return <CheckCircle color="green" size={25} />
        }
        return <XCircle color="red" size={25} />
    }

    function editProduct(product) {
        navigate('/Admin/EditProducts', { state: { product } })
    }
    return (
        <Container>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Nome</TableCell>
                            <TableCell align="center">Preço</TableCell>
                            <TableCell align="center">Produtos em ofertas</TableCell>
                            <TableCell align="center">Imagem do produto</TableCell>
                            <TableCell align="center">Editar e remover produto</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow
                                key={product.name}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {product.name}
                                </TableCell>
                                <TableCell align="center">{formatNumber(product.price)}</TableCell>
                                <TableCell align="center">{isOfert(product.ofert)}</TableCell>
                                <TableCell align="center"><ImagemProducts src={product.path} /></TableCell>
                                <TableCell align="center">
                                    <Button>
                                        <EditButton onClick={() => editProduct(product)}>
                                            <Pencil className="edit" />
                                        </EditButton>
                                        <ReomveButton>
                                            <Trash className="remove" />
                                        </ReomveButton>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    )
}