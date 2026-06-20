import { useEffect, useState } from "react";
import { ButtonVectore, CategoriesButtom, CategoriesMenu, Container, MenuProduct, Products } from "./styles";
import api from '../../services/index.js'
import { formatNumber } from '../../utils/formatMoney.js'
import Vector from "../../assets/Vector.svg"
import { useNavigate } from "react-router";
import { useLocation } from "react-router";
import { Footer } from "../../components/footer"
import { HeaderBurguer } from "../../components/header/index.jsx";
export function Menu() {
    const [categories, setCategories] = useState([])
    const [products, setProducts] = useState([])
    const [filtreredProducts, setFiltreredProducts] = useState([])
    const navigate = useNavigate()

    const { search } = useLocation()
    const queryParams = new URLSearchParams(search)

    const [activeCategory, setActiveCategory] = useState(() => {
        const categoryId = +queryParams.get('categoria')
        if (categoryId) {
            return categoryId
        }

        return 0
    })

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get('/getCategory')
            const newCategories = [{ id: 0, name: "Todas" }, ...data]

            setCategories(newCategories)
        }

        async function loadProduct() {
            const { data } = await api.get('getProducts')

            const newProduct = data.map((product) => ({
                currencyValue: formatNumber(product.price),
                ...product,
            }))

            setProducts(newProduct)
        }

        loadCategories()
        loadProduct()
    }, [])

    useEffect(() => {
        if (activeCategory == 0) {
            setFiltreredProducts(products)
        } else {
            const newFiltreredProducts = products.filter(
                (product) => product.category_id === activeCategory,
            )
            setFiltreredProducts(newFiltreredProducts)
        }
    }, [products, activeCategory])
    return (
        <>
            <HeaderBurguer />
            <Container>
                <h1>
                    O MELHOR
                    <br />
                    HAMBÚRGUER
                    <br />
                    ESTÁ AQUI!
                    <p>
                        Esse cardápio está irresistível!
                    </p>
                </h1>
            </Container>
            <MenuProduct>
                <CategoriesMenu>
                    {
                        categories.map((category) => (
                            <CategoriesButtom key={category.id}
                                $isCategoryActive={category.id === activeCategory}
                                onClick={() => {
                                    navigate(
                                        {
                                            pathname: '/cardapio',
                                            search: `?categoria=${category.id}`,
                                        },
                                        {
                                            replace: true,
                                        }
                                    )
                                    setActiveCategory(category.id)
                                }}
                            >
                                {category.name}
                            </CategoriesButtom>
                        ))
                    }
                </CategoriesMenu>

                <Products>
                    {filtreredProducts.map(product => (
                        <div key={product.id} style={{ backgroundImage: `url(${product.path})` }}>
                            <span>{product.name}</span>
                            <p>{formatNumber(product.price)}</p>
                            <ButtonVectore>
                                <img src={Vector} alt="Button Vector" />
                            </ButtonVectore>
                        </div>
                    ))}
                </Products>

            </MenuProduct>
            <Footer />
        </>
    )
}