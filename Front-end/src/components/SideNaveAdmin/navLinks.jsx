import { List, ListPlus, Receipt } from "@phosphor-icons/react";

export const navLink = [
    {
        id: 1,
        label: 'Pedidos',
        path: '/admin/Orders',
        icon: <Receipt />,
    },
    {
        id: 2,
        label: 'Listar produtos',
        path: '/admin/Products',
        icon: <List />,
    },
    {
        id: 3,
        label: 'Adicionar Produto',
        path: '/admin/ProductRegister',
        icon: <ListPlus />,
    },
    {
        id: 4,
        label: 'Adicionar Categoria',
        path: '/admin/CategoryRegister',
        icon: <ListPlus />,
    },
]