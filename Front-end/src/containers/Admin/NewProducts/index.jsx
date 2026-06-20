import { Container, ContainerForm, InputGrup } from "./styles";
import { Button } from "../../../components/Buttons/ButtonRgistrar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { toast } from "react-toastify";
import api from "../../../services";
import { useNavigate } from "react-router";

const productSchema = yup
  .object({
    name: yup.string().required("Nome da categoria é obrigatório"),
    price: yup.string().required("Informe o preço"),
    path: yup
      .mixed()
      .required("Insira uma imagem")
      .test(
        "fileType",
        "Apenas arquivos de imagem são permitidos",
        (value) => value && value[0]?.type.startsWith("image/")
      ),
    ofert: yup.string(),
    category_id: yup.string().required("Informe o ID da categoria")
  })
  .required();

export function ProductRegister() {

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
    if (!data.path || data.path.length === 0) {
      toast.error("Por favor, selecione uma imagem.");
      return;
    }
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("price", data.price);
    formData.append("path", data.path[0]);
    formData.append("ofert", data.ofert);
    formData.append("category_id", data.category_id);

    await toast.promise(
      api.post("/productRegister", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
      {
        pending: "Está verificando seus dados...",
        success: "Produto cadastrado com sucesso!",
        error: "Erro ao cadastrar produto. Verifique os dados.",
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
          <input type="text" placeholder="Nome do produto" {...register("name")} />
          <span>{errors?.name?.message}</span>

          <label>Preço</label>
          <input type="number" placeholder="Preço do produto" {...register("price")} />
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
                {...register("ofert")}
              />
              <label>Produto em oferta?</label>
            </div>
          </InputGrup>

          <label>Categoria</label>
          <input type="number" placeholder="Qual é a categoria" {...register("category_id")} />
          <span>{errors?.category_id?.message}</span>

          <Button type="submit">Cadastrar Produto</Button>
        </form>
      </ContainerForm>
    </Container>
  );
}