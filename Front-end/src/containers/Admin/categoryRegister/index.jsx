import { Container, ContainerForm } from "./styles";
import { Button } from "../../../components/Buttons/ButtonRgistrar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { toast } from "react-toastify";
import api from "../../../services";

const categorySchema = yup
  .object({
    name: yup.string().required("Nome da categoria é obrigatório"),
    path: yup
      .mixed()
      .required("Insira uma imagem")
      .test(
        "fileType",
        "Apenas arquivos de imagem são permitidos",
        (value) => value && value[0]?.type.startsWith("image/")
      ),
  })
  .required();

export function CategoryRegister() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(categorySchema),
  });

  const onSubmit = async (data) => {
    if (!data.path || data.path.length === 0) {
      toast.error("Por favor, selecione uma imagem.");
      return;
    }
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("path", data.path[0]);
  
    await toast.promise(
      api.post("/createCategory", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
      {
        pending: "Está verificando seus dados...",
        success: "Categoria cadastrada com sucesso!",
        error: "Erro ao cadastrar categoria. Verifique os dados.",
      }
    );
  };  

  return (
    <Container>
      <ContainerForm>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="name">Nome da Categoria</label>
          <input
            {...register("name")}
            id="name"
            type="text"
            placeholder="Digite o nome da categoria"
          />
          <span>{errors?.name?.message}</span>

          <label htmlFor="path">Imagem da Categoria</label>
          <input
            id="path"
            type="file"
            onChange={(e) => setValue("path", e.target.files)}
            {...register("path")}
          />
          <span>{errors?.path?.message}</span>

          <Button type="submit">Cadastrar Categoria</Button>
        </form>
      </ContainerForm>
    </Container>
  );
}