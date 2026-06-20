import { Container, ContainerForm, InputGrup } from "./styles";
import { Button } from "../../../components/Buttons/ButtonRgistrar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { toast } from "react-toastify";
import api from "../../../services";
import { useLocation, useNavigate } from "react-router";

const productSchema = yup
    .object({
        name: yup.string().required("Nome da categoria é obrigatório"),
        price: yup.string().required("Informe o preço"),
        path: yup
            .mixed()
            .test(
                "fileType",
                "Apenas arquivos de imagem são permitidos",
                (value) => {
                    if (!value || value.length === 0) return true;
                    return value[0]?.type.startsWith("image/");
                }
            ),
        ofert: yup.bool(),
        category_id: yup.string().required("Informe o ID da categoria"),
    })
    .required();

export function EditProducts() {
    const { state: { product } } = useLocation();
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm({
        resolver: yupResolver(productSchema),
    });

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("price", data.price);
        formData.append("category_id", data.category_id);
        formData.append("ofert", data.ofert);

        if (data.path && data.path.length > 0) {
            formData.append("path", data.path[0]);
        }

        await toast.promise(
            api.put(`/updateProducts/${product.id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            }),
            {
                pending: "Está verificando seus dados...",
                success: "Produto alterado com sucesso!",
                error: "Erro ao alterar o produto. Verifique os dados.",
            });

        setTimeout(() => {
            navigate('/Admin/Products')
        }, 1000);
    };

    return (
        <Container>
            <ContainerForm>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <label>Nome</label>
                    <input
                        type="text"
                        placeholder="Nome do produto"
                        {...register("name")}
                        defaultValue={product.name}
                    />
                    <span>{errors?.name?.message}</span>

                    <label>Preço</label>
                    <input
                        type="number"
                        placeholder="Preço do produto"
                        {...register("price")}
                        defaultValue={product.price}
                    />
                    <span>{errors?.price?.message}</span>

                    <label htmlFor="path">Imagem da Categoria</label>

                    <input
                        id="path"
                        type="file"
                        onChange={(e) => setValue("path", e.target.files)}
                        {...register("path")}
                    />
                    <span>{errors?.path?.message}</span>

                    <InputGrup>
                        <div>
                            <input
                                type="checkbox"
                                defaultChecked={product.ofert}
                                {...register("ofert")}
                            />
                            <label>Produto em oferta?</label>
                        </div>
                    </InputGrup>

                    <label>Categoria</label>
                    <input
                        type="number"
                        placeholder="Qual é a categoria"
                        {...register("category_id")}
                        defaultValue={product.category_id}
                    />
                    <span>{errors?.category_id?.message}</span>

                    <Button type="submit">Editar Produto</Button>
                </form>
            </ContainerForm>
        </Container>
    );
}